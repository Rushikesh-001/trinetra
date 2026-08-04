/**
 * TriNetra — Voice Narration Button
 * ---------------------------------
 * A button that reads the explanation aloud using the browser TTS engine.
 */
import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { speak, stopSpeaking } from '../core/tts'
import type { LanguageCode } from '../types'

interface Props {
  text: string
  lang: LanguageCode
}

export default function VoiceNarration({ text, lang }: Props) {
  const [speaking, setSpeaking] = useState(false)

  const toggle = () => {
    // Browsers without speechSynthesis should never throw — just do nothing.
    if (!('speechSynthesis' in window)) return
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
    } else {
      speak(text, lang)
      setSpeaking(true)
      // Stop the "speaking" state when narration ends.
      const check = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          clearInterval(check)
          setSpeaking(false)
        }
      }, 300)
    }
  }

  return (
    <button
      type="button"
      className={`voice-btn ${speaking ? 'speaking' : ''}`}
      onClick={toggle}
      aria-label={speaking ? 'Stop narration' : 'Listen to explanation'}
    >
      {speaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
      <span>{speaking ? 'Stop' : 'Listen'}</span>
    </button>
  )
}
