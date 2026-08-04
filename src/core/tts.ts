/**
 * TriNetra — Voice Narration (Text-to-Speech)
 * -------------------------------------------
 * Uses the browser's built-in Web Speech API to READ the explanation aloud.
 * Works in English, Hindi and Marathi (voice availability depends on the
 * device's installed voices).
 *
 * No internet needed — the browser speaks locally.
 */
import type { LanguageCode } from '../types'

/**
 * Find a voice that matches the requested language code.
 * Picks the best available voice; returns undefined if none match.
 */
function findVoice(lang: LanguageCode): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  const langPrefix = lang === 'en' ? 'en' : lang === 'hi' ? 'hi' : 'mr'
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix) && v.localService) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix))
  )
}

/**
 * Speak the given text in the given language.
 * Safe to call anytime — gracefully does nothing if speech is unsupported.
 */
export function speak(text: string, lang: LanguageCode): void {
  if (!('speechSynthesis' in window)) return
  // Stop any ongoing speech first so we don't overlap voices.
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang === 'en' ? 'en-US' : lang === 'hi' ? 'hi-IN' : 'mr-IN'
  utterance.rate = 0.95
  utterance.pitch = 1

  const voice = findVoice(lang)
  if (voice) utterance.voice = voice

  window.speechSynthesis.speak(utterance)
}

/** Stop any ongoing speech. */
export function stopSpeaking(): void {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

/** Preload voices (some browsers load them asynchronously). */
export function warmUpVoices(): void {
  if ('speechSynthesis' in window) {
    // Fetch immediately AND re-fetch when voices finish loading, so Hindi /
    // Marathi voices are actually picked instead of silently falling back.
    window.speechSynthesis.getVoices()
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      window.speechSynthesis.getVoices()
    }, { once: true })
  }
}
