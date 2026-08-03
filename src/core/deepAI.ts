/**
 * TriNetra — Deep AI Engine (Top-Class Layer)
 * -------------------------------------------
 * Lazy-loads a CLIP zero-shot model (Transformers.js) and matches the photo
 * against fine-grained candidate labels — the difference between a MacBook
 * Pro and a gaming laptop, a Pug and a German Shepherd.
 *
 * Design (per Mamoru audit):
 *  - Dynamic import ONLY — never in the main bundle.
 *  - Graceful degradation — any failure falls back to COCO-only results.
 *  - Model weights are NOT precached in the service worker.
 *  - Inference is 100% local (WASM/WebGPU). Photos never leave the device.
 */
import { candidatesFor, GENERIC_CANDIDATES } from './deepKnowledge'
import type { FineGrainedEntry } from './deepKnowledge'

export interface DeepResult {
  /** Fine-grained match (e.g. "MacBook Pro") */
  label: string
  /** CLIP softmax confidence 0..1 */
  score: number
  /** Top-3 alternatives */
  alternatives: { label: string; score: number }[]
  /** Candidate list used (curated or generic) */
  curated: boolean
  /** Human-readable status for UI */
  status: 'ok' | 'loading' | 'unavailable' | 'error'
  error?: string
}

type Pipeline = (img: unknown, labels: string[], opts?: Record<string, unknown>) => Promise<{ label: string; score: number }[]>

let pipelinePromise: Promise<Pipeline> | null = null
let modelId = 'Xenova/clip-vit-base-patch32'

/** Sets the CLIP model id (testing / tuning). */
export function setDeepModel(id: string): void {
  modelId = id
  pipelinePromise = null
}

/** Loads the pipeline once (lazy). Returns null on any failure. */
async function getPipeline(): Promise<Pipeline | null> {
  if (!pipelinePromise) {
    pipelinePromise = (async () => {
      const { pipeline, env } = await import('@huggingface/transformers')
      // Keep remote model downloads working (CDN), but never allow remote
      // code execution of any kind.
      env.allowLocalModels = false
      const classifier = await pipeline('zero-shot-image-classification', modelId)
      return classifier as Pipeline
    })().catch((err) => {
      pipelinePromise = null // allow retry on next call
      throw err
    })
  }
  return pipelinePromise
}

/**
 * Runs fine-grained zero-shot classification on an image URL/dataURL.
 * Always resolves (never throws) — returns status 'error'/'unavailable' on failure.
 */
export async function deepIdentify(
  photoUrl: string,
  className: string,
  signal?: AbortSignal,
): Promise<DeepResult> {
  const candidates = candidatesFor(className)
  const curated = candidates !== GENERIC_CANDIDATES

  try {
    const classifier = await Promise.race([
      getPipeline(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), 300_000),
      ),
    ])
    if (!classifier) {
      return { label: '', score: 0, alternatives: [], curated, status: 'unavailable' }
    }
    if (signal?.aborted) {
      return { label: '', score: 0, alternatives: [], curated, status: 'unavailable' }
    }

    const prompts = candidates.map((c) => c.prompt)
    const out = await classifier(photoUrl, prompts, { multi_label: false })
    if (!out || out.length === 0) {
      return { label: '', score: 0, alternatives: [], curated, status: 'unavailable' }
    }

    const byId = new Map(candidates.map((c, i) => [out[i]?.label ?? c.id, c]))
    const ranked = out
      .map((o) => ({ entry: byId.get(o.label) ?? { id: o.label, label: o.label, prompt: o.label } as FineGrainedEntry, score: o.score }))
      .sort((a, b) => b.score - a.score)

    const top = ranked[0]
    if (!top || top.score < 0.12) {
      return { label: '', score: 0, alternatives: [], curated, status: 'unavailable' }
    }
    return {
      label: top.entry.label,
      score: top.score,
      alternatives: ranked.slice(1, 4).map((r) => ({ label: r.entry.label, score: r.score })),
      curated,
      status: 'ok',
    }
  } catch (err) {
    return {
      label: '',
      score: 0,
      alternatives: [],
      curated,
      status: 'error',
      error: err instanceof Error ? err.message : String(err),
    }
  }
}
