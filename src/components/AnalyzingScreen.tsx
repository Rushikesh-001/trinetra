/**
 * TriNetra — Analyzing Screen
 * ---------------------------
 * Shown while the AI is looking at the photo. Shows the photo being analyzed
 * with an animated scanning effect and rotating status messages.
 */
import { useEffect, useState } from 'react'
import type { LanguageCode } from '../types'

interface Props {
  language: LanguageCode
  photoUrl: string
}

const MESSAGES: Record<LanguageCode, string[]> = {
  en: [
    'Loading AI model…',
    'Looking at the photo…',
    'Finding the object…',
    'Building knowledge…',
    'Preparing 3D model…',
  ],
  hi: [
    'AI मॉडल लोड हो रहा है…',
    'फोटो देख रहे हैं…',
    'वस्तु ढूंढ रहे हैं…',
    'जानकारी तैयार हो रही है…',
    '3D मॉडल तैयार हो रहा है…',
  ],
  mr: [
    'AI मॉडेल लोड होत आहे…',
    'फोटो पाहत आहोत…',
    'वस्तू शोधत आहोत…',
    'माहिती तयार होत आहे…',
    '3D मॉडेल तयार होत आहे…',
  ],
}

export default function AnalyzingScreen({ language, photoUrl }: Props) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % MESSAGES[language].length)
    }, 900)
    return () => clearInterval(timer)
  }, [language])

  return (
    <div className="analyzing-screen">
      <div className="analyzing-photo-wrap">
        <img src={photoUrl} alt="Analyzing" className="analyzing-photo" />
        <div className="scan-line" />
        <div className="scan-grid" />
      </div>
      <div className="analyzing-status">
        <div className="spinner" />
        <p>{MESSAGES[language][step]}</p>
      </div>
    </div>
  )
}
