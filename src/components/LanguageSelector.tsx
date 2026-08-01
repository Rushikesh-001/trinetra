/**
 * TriNetra — Language Selector
 * ----------------------------
 * Lets the user switch between English, Hindi and Marathi.
 */
import { LANGUAGES } from '../core/i18n'
import type { LanguageCode } from '../types'

interface Props {
  value: LanguageCode
  onChange: (lang: LanguageCode) => void
}

export default function LanguageSelector({ value, onChange }: Props) {
  return (
    <div className="lang-selector" role="group" aria-label="Choose language">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          className={`lang-btn ${value === lang.code ? 'active' : ''}`}
          onClick={() => onChange(lang.code)}
        >
          <span className="lang-flag">{lang.flag}</span>
          <span className="lang-label">{lang.label}</span>
        </button>
      ))}
    </div>
  )
}
