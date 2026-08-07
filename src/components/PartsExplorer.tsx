/**
 * TriNetra — Parts Explorer
 * --------------------------
 * Interactive diagram of the detected object. Shows a stylized illustration
 * with numbered hotspots; clicking a hotspot reveals what that part is
 * (name + description) in the current language. Replaces the old 3D viewer.
 */
import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import ObjectDiagram from './ObjectDiagram'
import { partsData } from '../core/partsData'
import { t } from '../core/i18n'
import type { LanguageCode, ObjectKnowledge } from '../types'

interface Props {
  knowledge: ObjectKnowledge
  language: LanguageCode
}

export default function PartsExplorer({ knowledge, language }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null)

  const parts = useMemo(() => {
    const list = partsData[knowledge.className] ?? partsData.generic ?? []
    return list
  }, [knowledge.className])

  const active = parts.find((p) => p.id === activeId) ?? null

  const hint =
    language === 'mr'
      ? 'भागावर टॅप करा — त्याबद्दल जाणून घ्या'
      : language === 'hi'
        ? 'किसी हिस्से पर टैप करें — उसके बारे में जानें'
        : 'Tap a part to learn about it'

  return (
    <div className="parts-explorer">
      <div className="parts-stage">
        <ObjectDiagram shape={knowledge.shape} color={knowledge.color} />

        {/* numbered hotspots */}
        {parts.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={`part-dot ${activeId === p.id ? 'active' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => setActiveId(activeId === p.id ? null : p.id)}
            aria-label={`${i + 1}. ${p.name.en}`}
          >
            {i + 1}
          </button>
        ))}

        {!active && <span className="parts-hint">{hint}</span>}
      </div>

      {/* callout card */}
      <div className={`parts-callout ${active ? 'open' : ''}`}>
        {active ? (
          <>
            <div className="parts-callout-head">
              <span className="parts-callout-name">{t(active.name, language)}</span>
              <button type="button" className="parts-callout-close" onClick={() => setActiveId(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <p className="parts-callout-desc">{t(active.desc, language)}</p>
          </>
        ) : (
          <p className="parts-callout-placeholder">
            {language === 'mr'
              ? 'डावीकडील चित्रातील भागांवर टॅप करा'
              : language === 'hi'
                ? 'बाईं ओर चित्र में हिस्सों पर टैप करें'
                : 'Tap the numbered dots on the diagram'}
          </p>
        )}
      </div>
    </div>
  )
}
