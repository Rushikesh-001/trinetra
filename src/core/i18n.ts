/**
 * TriNetra — Language System (i18n)
 * ---------------------------------
 * Simple translation system for the app's UI text.
 * Data content (object knowledge) has its own translations in knowledgeBase.ts.
 */
import type { LanguageCode, LocalizedText } from '../types'

/** All supported languages */
export const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
]

/** Pick the text for the current language from a LocalizedText object. */
export function t(text: LocalizedText, lang: LanguageCode): string {
  return text[lang] ?? text.en
}

/** Return the full native name of a language (e.g. English → English). */
export function languageLabel(code: LanguageCode): string {
  return LANGUAGES.find((l) => l.code === code)?.label ?? 'English'
}
