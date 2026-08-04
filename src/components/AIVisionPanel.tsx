/**
 * TriNetra — AI Vision Panel
 * --------------------------
 * Shows the analyzed photo with the AI's detection box drawn on top —
 * proof of exactly WHERE the model found the object.
 * If no detection exists (generic fallback), it shows the photo alone.
 *
 * The box is positioned precisely over the RENDERED image content, correctly
 * accounting for `object-fit: contain` letterboxing (so portrait photos and
 * different aspect ratios all align perfectly).
 */
import { useRef, useState } from 'react'
import type { Detection } from '../types'
import type { LanguageCode } from '../types'
import { confidencePercent } from '../core/util'

interface Props {
  photoUrl: string
  detection: Detection | null
  label: string
  language: LanguageCode
}

interface ContentBox {
  /** Content box as % of the frame */
  leftPct: number
  topPct: number
  widthPct: number
  heightPct: number
  /** Natural image size (the analyzed pixels) */
  natW: number
  natH: number
}

export default function AIVisionPanel({ photoUrl, detection, label, language }: Props) {
  const imgRef = useRef<HTMLImageElement>(null)
  // The rendered content-box of the image (in % of the frame) once measured.
  const [content, setContent] = useState<ContentBox | null>(null)

  // Measure the actual rendered image content box (after object-fit: contain).
  const measure = () => {
    const img = imgRef.current
    if (!img) return
    const elW = img.clientWidth
    const elH = img.clientHeight
    const natW = img.naturalWidth
    const natH = img.naturalHeight
    if (!elW || !elH || !natW || !natH) return
    const scale = Math.min(elW / natW, elH / natH)
    const contentW = natW * scale
    const contentH = natH * scale
    const offX = (elW - contentW) / 2
    const offY = (elH - contentH) / 2
    setContent({
      leftPct: (offX / elW) * 100,
      topPct: (offY / elH) * 100,
      widthPct: (contentW / elW) * 100,
      heightPct: (contentH / elH) * 100,
      natW,
      natH,
    })
  }

  // Map the detection bbox (in analyzed-image pixels) onto the frame %:
  // content.widthPct% of the frame represents natW pixels horizontally.
  const boxStyle =
    detection && content
      ? {
          left: `${content.leftPct + (detection.bbox[0] / content.natW) * content.widthPct}%`,
          top: `${content.topPct + (detection.bbox[1] / content.natH) * content.heightPct}%`,
          width: `${(detection.bbox[2] / content.natW) * content.widthPct}%`,
          height: `${(detection.bbox[3] / content.natH) * content.heightPct}%`,
        }
      : undefined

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
        {photoUrl ? (
          <img
            ref={imgRef}
            src={photoUrl}
            alt="Analyzed"
            onLoad={measure}
          />
        ) : (
          <div className="detect-empty">
            {language === 'mr'
              ? 'ही नोंद फोटोशिवाय आहे'
              : language === 'hi'
                ? 'यह रिकॉर्ड फोटो के बिना है'
                : 'This record has no photo stored'}
          </div>
        )}
        {detection && boxStyle && (
          <div className="detect-box" style={boxStyle}>
            <span className="detect-label">
              {label}
              {conf !== null ? ` · ${conf}%` : ''}
            </span>
          </div>
        )}
        {!detection && photoUrl && (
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