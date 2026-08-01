/**
 * TriNetra — AI Vision Panel
 * --------------------------
 * Shows the analyzed photo with the AI's detection box drawn on top —
 * proof of exactly WHERE the model found the object.
 * If no detection exists (generic fallback), it shows the photo alone.
 */
import { useState } from 'react'
import type { Detection } from '../types'
import type { LanguageCode } from '../types'
import { confidencePercent } from '../core/util'

interface Props {
  photoUrl: string
  detection: Detection | null
  label: string
  language: LanguageCode
}

export default function AIVisionPanel({ photoUrl, detection, label, language }: Props) {
  // Natural size of the photo → used to position the box correctly.
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null)

  // Only draw the box when the photo is loaded and we have a detection.
  const box =
    detection && nat
      ? {
          left: (detection.bbox[0] / nat.w) * 100,
          top: (detection.bbox[1] / nat.h) * 100,
          width: (detection.bbox[2] / nat.w) * 100,
          height: (detection.bbox[3] / nat.h) * 100,
        }
      : null

  const conf = detection ? confidencePercent(detection) : null
  const title =
    language === 'mr'
      ? 'AI कुठे ओळखते ते पहा'
      : language === 'hi'
        ? 'देखें AI कहां पहचानता है'
        : 'See where the AI found it'

  return (
    <div className="ai-vision">
      <p className="ai-vision-title">🧠 {title}</p>
      <div className="ai-vision-frame">
        <img
          src={photoUrl}
          alt="Analyzed"
          onLoad={(e) => {
            const el = e.currentTarget
            setNat({ w: el.naturalWidth, h: el.naturalHeight })
          }}
        />
        {box && (
          <div
            className="detect-box"
            style={{
              left: `${box.left}%`,
              top: `${box.top}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
          >
            <span className="detect-label">
              {label}
              {conf !== null ? ` · ${conf}%` : ''}
            </span>
          </div>
        )}
        {!detection && (
          <div className="detect-empty">
            {language === 'mr'
              ? 'फोटोतील वस्तू स्पष्ट दिसली नाही'
              : language === 'hi'
                ? 'फोटो में वस्तु स्पष्ट नहीं दिखी'
                : 'No object clearly visible in this photo'}
          </div>
        )}
      </div>
      {detection && (
        <p className="ai-vision-note">
          {language === 'mr'
            ? `AI ने "${label}" ला ${conf}% आत्मविश्वासाने ओळखले`
            : language === 'hi'
              ? `AI ने "${label}" को ${conf}% विश्वास से पहचाना`
              : `AI recognized "${label}" with ${conf}% confidence`}
        </p>
      )}
    </div>
  )
}
