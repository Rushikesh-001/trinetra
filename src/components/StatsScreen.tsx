/**
 * TriNetra — Stats Screen
 * -----------------------
 * A small dashboard: total scans, most-detected object, and a per-object
 * breakdown with bars. Makes TriNetra feel like a real product.
 */
import { ArrowLeft, Trophy, BarChart3, Sparkles } from 'lucide-react'
import type { LanguageCode } from '../types'
import type { HistoryEntry } from '../core/history'
import { classCounts, topClass, historyName } from '../core/history'

interface Props {
  language: LanguageCode
  entries: HistoryEntry[]
  total: number
  onClose: () => void
}

const L = (lang: LanguageCode, en: string, hi: string, mr: string) =>
  lang === 'mr' ? mr : lang === 'hi' ? hi : en

export default function StatsScreen({ language, entries, total, onClose }: Props) {
  const counts = classCounts(entries)
  const top = topClass(entries, language)
  const max = counts[0]?.count ?? 1

  return (
    <div className="screen stats-screen">
      <div className="screen-topbar">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <span className="screen-brand">🧿 {L(language, 'Your Stats', 'आपके आँकड़े', 'तुमची आकडेवारी')}</span>
        <div className="icon-btn spacer" />
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <BarChart3 size={26} />
          <span className="stat-value">{total}</span>
          <span className="stat-label">{L(language, 'Total scans', 'कुल स्कैन', 'एकूण स्कॅन')}</span>
        </div>
        <div className="stat-card">
          <Sparkles size={26} />
          <span className="stat-value">{counts.length}</span>
          <span className="stat-label">{L(language, 'Different objects', 'अलग-अलग वस्तुएं', 'वेगवेगळ्या वस्तू')}</span>
        </div>
        <div className="stat-card">
          <Trophy size={26} />
          <span className="stat-value">{top ? historyName(top, language) : '—'}</span>
          <span className="stat-label">{L(language, 'Most detected', 'सबसे ज़्यादा पहचाना', 'सर्वाधिक ओळखले')}</span>
        </div>
      </div>

      <div className="stats-breakdown">
        <h3>{L(language, 'Object breakdown', 'वस्तु विश्लेषण', 'वस्तू विश्लेषण')}</h3>
        {counts.length === 0 ? (
          <p className="empty-breakdown">
            {L(
              language,
              'Scan some objects and your breakdown will appear here.',
              'कुछ वस्तुएं स्कैन करें, आपका विश्लेषण यहां दिखेगा।',
              'काही वस्तू स्कॅन करा, तुमचे विश्लेषण इथे दिसेल.',
            )}
          </p>
        ) : (
          <div className="bar-list">
            {counts.slice(0, 8).map((c) => {
              const entry = entries.find((e) => e.objectClass === c.className)
              const label = entry ? historyName(entry, language) : c.className
              const pct = Math.round((c.count / max) * 100)
              return (
                <div key={c.className} className="bar-row">
                  <span className="bar-name">{label}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="bar-count">{c.count}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <button type="button" className="start-btn" onClick={onClose}>
        {L(language, 'Back to TriNetra', 'TriNetra पर वापस', 'TriNetra वर परत')} ←
      </button>
    </div>
  )
}
