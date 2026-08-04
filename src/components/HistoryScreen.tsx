/**
 * TriNetra — History Screen
 * -------------------------
 * Shows the past scans saved on this device. Tapping an entry re-runs
 * that object's explanation — just like a real product would.
 */
import { ArrowLeft, Trash2, History } from 'lucide-react'
import type { LanguageCode } from '../types'
import type { HistoryEntry } from '../core/history'
import { historyName, formatDate } from '../core/history'

interface Props {
  language: LanguageCode
  entries: HistoryEntry[]
  onClose: () => void
  onOpen: (entry: HistoryEntry) => void
  onClear: () => void
}

const L = (lang: LanguageCode, en: string, hi: string, mr: string) =>
  lang === 'mr' ? mr : lang === 'hi' ? hi : en

export default function HistoryScreen({ language, entries, onClose, onOpen, onClear }: Props) {
  return (
    <div className="screen history-screen">
      <div className="screen-topbar">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <span className="screen-brand">🧿 {L(language, 'History', 'इतिहास', 'इतिहास')}</span>
        {entries.length > 0 && (
          <button type="button" className="icon-btn" onClick={onClear} aria-label="Clear all" title="Clear all">
            <Trash2 size={20} />
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="empty-state">
          <History size={48} />
          <h3>{L(language, 'No scans yet', 'अभी कोई स्कैन नहीं', 'अजून स्कॅन नाही')}</h3>
          <p>
            {L(
              language,
              'Scan an object and it will appear here.',
              'किसी वस्तु को स्कैन करें, वह यहां दिखाई देगी।',
              'एखादी वस्तू स्कॅन करा, ती इथे दिसेल.',
            )}
          </p>
        </div>
      ) : (
        <div className="history-list">
          {entries.map((e) => (
            <button key={e.id} type="button" className="history-item" onClick={() => onOpen(e)}>
              {e.thumbnail ? (
                <img src={e.thumbnail} alt={historyName(e, language)} className="history-thumb" />
              ) : (
                <div className="history-emoji">🧿</div>
              )}
              <div className="history-meta">
                <span className="history-name">{historyName(e, language)}</span>
                <span className="history-cat">
                  {e.category} · {formatDate(e.date, language)}
                </span>
              </div>
              <span className="history-arrow">→</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
