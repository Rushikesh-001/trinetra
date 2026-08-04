/**
 * TriNetra — Deep AI Panel
 * ------------------------
 * The "Top-Class" layer: a button that runs fine-grained CLIP zero-shot
 * classification on the detected object and shows WHAT it specifically is
 * (e.g. "MacBook Pro" instead of just "laptop"). Fully local, lazy-loaded.
 */
import { useState } from 'react'
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react'
import { deepIdentify } from '../core/deepAI'
import type { DeepResult } from '../core/deepAI'
import type { LanguageCode } from '../types'

interface Props {
  photoUrl: string
  className: string
  language: LanguageCode
}

function L(lang: LanguageCode, en: string, hi: string, mr: string): string {
  return lang === 'mr' ? mr : lang === 'hi' ? hi : en
}

export default function DeepAIPanel({ photoUrl, className, language }: Props) {
  const [result, setResult] = useState<DeepResult | null>(null)
  const [running, setRunning] = useState(false)

  const run = async () => {
    if (running) return
    setRunning(true)
    setResult({ label: '', score: 0, alternatives: [], curated: false, status: 'loading' })
    try {
      const res = await deepIdentify(photoUrl, className)
      setResult(res)
    } catch {
      setResult({ label: '', score: 0, alternatives: [], curated: false, status: 'error', error: 'failed' })
    } finally {
      setRunning(false)
    }
  }

  const title = L(language, 'Deep AI — What exactly is it?', 'डीप AI — यह वास्तव में क्या है?', 'डीप AI — हे नेमकी काय आहे?')

  return (
    <div className="deep-ai-panel">
      <div className="deep-ai-head">
        <div className="deep-ai-icon">
          <BrainCircuit size={20} />
        </div>
        <div className="deep-ai-title-wrap">
          <p className="deep-ai-title">{title}</p>
          <p className="deep-ai-sub">
            {L(language, 'Fine-grained recognition — brands, breeds, models & more', 'सटीक पहचान — ब्रांड, नस्लें, मॉडल और बहुत कुछ', 'बारीक ओळख — ब्रँड, जाती, मॉडेल आणि बरेच काही')}
          </p>
        </div>
        <button type="button" className="deep-ai-btn" onClick={run} disabled={running}>
          {running ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
          {running
            ? L(language, 'Analyzing…', 'विश्लेषण…', 'विश्लेषण…')
            : result?.status === 'ok'
              ? L(language, 'Again', 'फिर से', 'पुन्हा')
              : L(language, 'Run Deep AI', 'डीप AI चलाएं', 'डीप AI चालवा')}
        </button>
      </div>

      {result && result.status === 'loading' && (
        <div className="deep-ai-body loading">
          <div className="deep-ai-progress">
            <div className="deep-ai-bar" />
          </div>
          <p className="deep-ai-note">
            {L(
              language,
              'Loading the brain (~150 MB, one time)… first run downloads the model, then it works instantly.',
              'मस्तिष्क लोड हो रहा है (~150 MB, एक बार)… पहली बार मॉडल डाउनलोड होता है, फिर तुरंत काम करता है।',
              'मेंदू लोड होत आहे (~150 MB, एकदा)… पहिल्यांदा मॉडेल डाउनलोड होते, मग लगेच काम करते.',
            )}
          </p>
        </div>
      )}

      {result && result.status === 'ok' && (
        <div className="deep-ai-body ok">
          <div className="deep-ai-result">
            <span className="deep-ai-badge">
              <Sparkles size={14} /> {L(language, 'Deep AI says', 'डीप AI का निष्कर्ष', 'डीप AI चे निष्कर्ष')}
            </span>
            <p className="deep-ai-answer">{result.label}</p>
            <p className="deep-ai-conf">{(result.score * 100).toFixed(0)}% {L(language, 'match', 'मेल', 'जुळणी')}</p>
          </div>
          {result.alternatives.length > 0 && (
            <div className="deep-ai-alts">
              {result.alternatives.map((a) => (
                <span key={a.label} className="deep-ai-alt">
                  {a.label} · {(a.score * 100).toFixed(0)}%
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {(result?.status === 'unavailable' || result?.status === 'error') && (
        <div className="deep-ai-body warn">
          <p className="deep-ai-note">
            {result?.status === 'error'
              ? L(
                  language,
                  'Deep AI could not load right now — check your connection and try again. Basic AI still works offline.',
                  'डीप AI अभी लोड नहीं हो सका — कनेक्शन जांचें और फिर कोशिश करें। बेसिक AI ऑफलाइन भी काम करता है।',
                  'डीप AI आत्ता लोड होऊ शकले नाही — कनेक्शन तपासा आणि पुन्हा प्रयत्न करा. बेसिक AI ऑफलाइनही चालते.',
                )
              : L(
                  language,
                  "Couldn't pin down the exact type — but basic AI already identified it for you.",
                  'सटीक प्रकार नहीं बता सके — लेकिन बेसिक AI ने पहले ही इसे पहचान लिया है।',
                  'नेमका प्रकार सांगता आला नाही — पण बेसिक AI ने ते आधीच ओळखले आहे.',
                )}
          </p>
        </div>
      )}
    </div>
  )
}
