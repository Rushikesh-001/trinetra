/**
 * TriNetra — Object Diagram
 * --------------------------
 * Stylized vector illustration of a detected object, drawn in a normalized
 * 0..100 x 0..100 space so Parts Explorer hotspots (percentages) align with
 * the right body parts. Rendered as inline SVG — works offline, no images.
 */
import type { ModelShape } from '../types'

interface Props {
  shape: ModelShape
  color: string
  /** If true, use a soft "duotone" style (used for the background illustration) */
  muted?: boolean
}

/** Helper: convert a hex color to an rgba string. */
function rgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export default function ObjectDiagram({ shape, color, muted = false }: Props) {
  const base = muted ? '#8b8b98' : color
  const dark = muted ? '#5c5c66' : rgba(color, 0.75)
  const light = muted ? '#c7c7d0' : rgba(color, 0.35)
  const stroke = muted ? '#3f3f49' : rgba(color, 0.9)
  const glow = muted ? 'rgba(150,150,160,0.25)' : rgba(color, 0.3)

  const g = {
    fill: 'none',
    stroke: stroke,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      className="object-diagram-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="objGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="100%" stopColor={base} />
        </linearGradient>
        <radialGradient id="objGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={glow} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* soft glow under the object */}
      <ellipse cx="50" cy="92" rx="38" ry="4.5" fill="rgba(0,0,0,0.18)" />
      <ellipse cx="50" cy="91" rx="38" ry="4.5" fill="url(#objGlow)" />

      {shape === 'person' && (
        <g>
          <ellipse cx="50" cy="14" rx="7.5" ry="8" fill="url(#objGrad)" />
          <path d="M40 20 Q42 24 50 24 Q58 24 60 20" {...g} />
          <path d="M50 22 L50 27 M46 25 L45 29 M54 25 L55 29" stroke={stroke} strokeWidth="1.2" />
          <path d="M43 22 L41 25 M57 22 L59 25" stroke={stroke} strokeWidth="1" opacity="0.7" />
          <path d="M44 34 Q50 40 56 34 L54 52 Q50 55 46 52 Z" fill="url(#objGrad)" />
          <path d="M44 36 Q42 48 40 56 Q44 58 47 54" fill={base} opacity="0.85" />
          <path d="M56 36 Q58 48 60 56 Q56 58 53 54" fill={base} opacity="0.85" />
          <path d="M46 54 Q47 74 45 90 M55 54 Q53 74 55 90" {...g} />
          <ellipse cx="44" cy="91" rx="4.5" ry="2.2" fill={base} opacity="0.9" />
          <ellipse cx="56" cy="91" rx="4.5" ry="2.2" fill={base} opacity="0.9" />
        </g>
      )}

      {shape === 'dog' && (
        <g>
          <ellipse cx="40" cy="46" rx="24" ry="16" fill="url(#objGrad)" />
          <path d="M62 24 Q64 12 58 16 Q62 22 62 24" fill={base} opacity="0.8" />
          <path d="M66 26 Q70 14 64 17 Q66 22 66 26" fill={base} opacity="0.8" />
          <circle cx="64" cy="26" r="10" fill="url(#objGrad)" />
          <circle cx="61" cy="24" r="1.6" fill="#1c1c24" />
          <ellipse cx="70" cy="28" rx="3" ry="2.4" fill="#1c1c24" opacity="0.85" />
          <circle cx="71" cy="31" r="1.3" fill="#1c1c24" />
          <path d="M62 30 Q64 32 66 30" {...g} />
          <path d="M16 42 Q8 40 6 44 Q12 48 16 46" fill={base} opacity="0.9" />
          <path d="M34 56 L34 74 M40 57 L40 74 M46 56 L46 74" stroke={stroke} strokeWidth="2.4" />
          <ellipse cx="34" cy="77" rx="3.4" ry="2" fill={base} opacity="0.9" />
          <ellipse cx="40" cy="77" rx="3.4" ry="2" fill={base} opacity="0.9" />
          <ellipse cx="46" cy="77" rx="3.4" ry="2" fill={base} opacity="0.9" />
        </g>
      )}

      {shape === 'cat' && (
        <g>
          <ellipse cx="62" cy="50" rx="18" ry="14" fill="url(#objGrad)" />
          <path d="M38 26 L34 12 L46 18 Z" fill={base} opacity="0.85" />
          <path d="M44 24 L44 10 L52 18 Z" fill={base} opacity="0.85" />
          <circle cx="40" cy="24" r="9" fill="url(#objGrad)" />
          <path d="M33 26 L30 30 M36 28 L33 32 M47 26 L50 30" stroke={stroke} strokeWidth="0.9" opacity="0.8" />
          <circle cx="38" cy="23" r="1.5" fill="#1c1c24" />
          <path d="M40 26 L42 28 L40 30 L38 28 Z" fill="#1c1c24" opacity="0.7" />
          <path d="M80 46 Q92 44 94 50 Q88 54 80 52" fill={base} opacity="0.9" />
          <path d="M56 60 L56 78 M62 60 L62 78 M68 60 L68 78" stroke={stroke} strokeWidth="2.2" />
          <ellipse cx="56" cy="81" rx="3.2" ry="1.8" fill={base} opacity="0.9" />
          <ellipse cx="62" cy="81" rx="3.2" ry="1.8" fill={base} opacity="0.9" />
          <ellipse cx="68" cy="81" rx="3.2" ry="1.8" fill={base} opacity="0.9" />
        </g>
      )}

      {shape === 'bird' && (
        <g>
          <ellipse cx="45" cy="50" rx="16" ry="12" fill="url(#objGrad)" />
          <circle cx="64" cy="16" r="8" fill="url(#objGrad)" />
          <path d="M70 14 L80 17 L70 20 Z" fill="#ff9f43" opacity="0.9" />
          <circle cx="62" cy="14" r="1.4" fill="#1c1c24" />
          <path d="M40 46 Q30 30 18 32 Q28 46 42 50" fill={base} opacity="0.85" />
          <path d="M45 44 Q40 28 28 26 Q38 40 46 46" fill={base} opacity="0.55" />
          <path d="M34 50 Q22 52 20 46 Q26 40 38 46" fill={base} opacity="0.9" />
          <path d="M48 60 L48 78 M52 60 L52 76" stroke={stroke} strokeWidth="2" />
          <path d="M48 78 Q50 80 52 78" {...g} />
        </g>
      )}

      {shape === 'car' && (
        <g>
          <path d="M18 60 L18 44 Q20 40 26 40 L34 32 Q37 28 44 28 L62 28 Q68 28 70 32 L74 40 Q82 42 82 46 L82 60 Z" fill="url(#objGrad)" />
          <path d="M36 40 L40 31 Q42 29 47 29 L60 29 Q64 29 66 33 L70 40 Z" fill={light} opacity="0.8" />
          <rect x="16" y="60" width="68" height="7" rx="2" fill={dark} />
          <circle cx="30" cy="70" r="6.5" fill="#1c1c24" />
          <circle cx="30" cy="70" r="3" fill="#c7c7d0" />
          <circle cx="70" cy="70" r="6.5" fill="#1c1c24" />
          <circle cx="70" cy="70" r="3" fill="#c7c7d0" />
          <rect x="78" y="44" width="3.4" height="6" rx="1" fill="#fde047" opacity="0.9" />
          <rect x="15" y="45" width="3.4" height="6" rx="1" fill="#f87171" opacity="0.9" />
        </g>
      )}

      {shape === 'bicycle' && (
        <g>
          <circle cx="25" cy="62" r="11" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="82" cy="62" r="11" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="25" cy="62" r="3" fill={base} />
          <circle cx="82" cy="62" r="3" fill={base} />
          <path d="M25 62 L52 40 L50 62 L52 40 Q55 36 60 36 L82 62 M25 62 L50 62 M25 62 L46 46 M82 62 L52 40" {...g} />
          <path d="M60 36 Q62 26 74 22 L78 26 Q66 30 62 38" fill={base} opacity="0.85" />
          <path d="M62 40 Q64 45 66 50 M50 62 Q54 58 62 62" {...g} />
          <circle cx="74" cy="22" r="2.6" fill={base} />
          <path d="M82 62 Q80 56 78 52 L80 48" stroke={stroke} strokeWidth="2.4" />
        </g>
      )}

      {shape === 'bottle' && (
        <g>
          <rect x="44" y="6" width="12" height="5" rx="2" fill={dark} />
          <rect x="46" y="11" width="8" height="12" rx="2.5" fill={base} />
          <path d="M40 26 L60 26 Q62 30 60 34 L40 86 Q38 90 42 90 L58 90 Q62 90 60 86 L40 34 Q38 30 40 26 Z" fill="url(#objGrad)" />
          <rect x="42" y="44" width="16" height="10" rx="1.5" fill="#ffffff" opacity="0.85" />
          <line x1="45" y1="48" x2="55" y2="48" stroke={dark} strokeWidth="1" opacity="0.5" />
          <line x1="45" y1="51" x2="52" y2="51" stroke={dark} strokeWidth="1" opacity="0.5" />
        </g>
      )}

      {shape === 'cup' && (
        <g>
          <ellipse cx="50" cy="12" rx="16" ry="3.4" fill={light} />
          <path d="M34 12 L38 78 Q39 82 44 82 L56 82 Q61 82 62 78 L66 12 Z" fill="url(#objGrad)" />
          <path d="M66 22 Q80 24 80 38 Q80 52 66 56" {...g} />
          <ellipse cx="50" cy="12" rx="16" ry="3.4" fill="none" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="50" cy="86" rx="13" ry="2.6" fill={dark} opacity="0.7" />
        </g>
      )}

      {shape === 'laptop' && (
        <g>
          <rect x="18" y="8" width="64" height="40" rx="3" fill="url(#objGrad)" />
          <rect x="21" y="11" width="58" height="34" rx="2" fill="#0d0d14" />
          <circle cx="50" cy="13" r="1" fill="#f87171" />
          <rect x="14" y="48" width="72" height="6" rx="1.5" fill={dark} />
          <rect x="20" y="60" width="60" height="16" rx="3" fill={base} opacity="0.9" />
          <g opacity="0.5" fill={dark}>
            <rect x="23" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="28" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="33" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="38" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="43" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="48" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="53" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="58" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="63" y="63" width="3.4" height="3.4" rx="0.6" />
            <rect x="68" y="63" width="3.4" height="3.4" rx="0.6" />
          </g>
          <rect x="34" y="72" width="32" height="3" rx="1.5" fill={dark} opacity="0.5" />
        </g>
      )}

      {shape === 'phone' && (
        <g>
          <rect x="38" y="4" width="24" height="92" rx="7" fill="url(#objGrad)" />
          <rect x="41" y="10" width="18" height="72" rx="3.5" fill="#0d0d14" />
          <circle cx="50" cy="14" r="2.2" fill={dark} />
          <line x1="46" y1="19" x2="54" y2="19" stroke={dark} strokeWidth="1.2" opacity="0.7" />
          <line x1="46" y1="84" x2="54" y2="84" stroke={dark} strokeWidth="2" opacity="0.6" />
          <rect x="47" y="88" width="6" height="3" rx="1" fill={dark} opacity="0.7" />
        </g>
      )}

      {shape === 'tv' && (
        <g>
          <rect x="12" y="12" width="76" height="52" rx="4" fill="url(#objGrad)" />
          <rect x="16" y="16" width="68" height="44" rx="2.5" fill="#0d0d14" />
          <circle cx="84" cy="19" r="1.4" fill="#4ade80" />
          <path d="M38 68 L42 74 L58 74 L62 68 Z" fill={dark} />
          <rect x="34" y="80" width="32" height="7" rx="2" fill={base} opacity="0.85" />
        </g>
      )}

      {shape === 'chair' && (
        <g>
          <rect x="22" y="16" width="56" height="8" rx="3" fill={dark} />
          <rect x="24" y="22" width="52" height="34" rx="2.5" fill={base} opacity="0.7" />
          <rect x="20" y="52" width="60" height="7" rx="3" fill="url(#objGrad)" />
          <path d="M26 59 L22 86 M74 59 L78 86 M50 59 L50 84" stroke={stroke} strokeWidth="2.6" />
          <rect x="18" y="84" width="9" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="73" y="84" width="9" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="46" y="84" width="8" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="14" y="42" width="5" height="18" rx="2" fill={dark} opacity="0.8" />
        </g>
      )}

      {shape === 'book' && (
        <g>
          <path d="M20 16 Q22 14 28 14 L74 14 Q80 14 80 20 L80 80 Q80 84 74 84 L28 84 Q22 84 20 80 Z" fill="url(#objGrad)" />
          <path d="M20 18 Q24 15 28 16 L28 86 Q24 86 20 82 Z" fill={dark} opacity="0.9" />
          <path d="M80 22 L80 78 Q78 82 74 82 L28 82 Q24 82 22 79 L22 21 Q24 17 28 17 L74 17 Q78 17 80 22 Z" fill="#ffffff" opacity="0.8" />
          <path d="M42 26 L70 26 M42 32 L66 32 M42 38 L72 38" stroke={dark} strokeWidth="1.2" opacity="0.35" />
          <path d="M42 46 L70 46 M42 52 L62 52" stroke={dark} strokeWidth="1.2" opacity="0.25" />
        </g>
      )}

      {shape === 'apple' && (
        <g>
          <path d="M50 14 Q48 8 42 8 M50 14 Q52 8 58 8" {...g} />
          <path d="M42 20 Q32 22 31 42 Q30 64 50 66 Q70 64 69 42 Q68 22 58 20 Q54 17 50 19 Q46 17 42 20 Z" fill="url(#objGrad)" />
          <path d="M50 19 Q50 44 50 66" stroke={dark} strokeWidth="1" opacity="0.5" />
          <path d="M46 40 Q50 44 54 40" stroke={dark} strokeWidth="1" opacity="0.4" />
        </g>
      )}

      {shape === 'banana' && (
        <g>
          <path d="M24 12 Q14 30 20 50 Q26 68 48 74 Q70 78 78 60 Q82 52 76 46 Q70 42 66 48 Q60 58 44 56 Q30 54 30 36 Q30 22 38 14 Z" fill="url(#objGrad)" />
          <path d="M30 32 Q30 46 40 52 Q52 57 62 52" stroke={dark} strokeWidth="1.1" opacity="0.55" />
          <path d="M24 12 Q20 8 26 8 Q32 10 38 14" {...g} />
        </g>
      )}

      {shape === 'orange' && (
        <g>
          <circle cx="50" cy="46" r="26" fill="url(#objGrad)" />
          <g fill="#ffffff" opacity="0.5">
            <circle cx="38" cy="36" r="1.3" />
            <circle cx="46" cy="32" r="1.1" />
            <circle cx="56" cy="34" r="1.3" />
            <circle cx="64" cy="42" r="1.1" />
            <circle cx="34" cy="48" r="1.1" />
            <circle cx="66" cy="54" r="1.3" />
            <circle cx="42" cy="60" r="1.1" />
            <circle cx="58" cy="62" r="1.2" />
          </g>
          <circle cx="50" cy="16" r="2.4" fill={dark} />
        </g>
      )}

      {shape === 'remote' && (
        <g>
          <rect x="40" y="8" width="20" height="84" rx="5" fill="url(#objGrad)" />
          <circle cx="50" cy="16" r="3.4" fill="#f87171" opacity="0.9" />
          <circle cx="50" cy="42" r="6" fill="none" stroke={dark} strokeWidth="1.2" opacity="0.6" />
          <path d="M50 36 L50 48 M44 42 L56 42 M50 36 L56 48 M50 48 L56 36 M50 36 L44 48" stroke={dark} strokeWidth="1" opacity="0.7" />
          <line x1="46" y1="24" x2="54" y2="24" stroke={dark} strokeWidth="1.6" opacity="0.7" />
          <line x1="46" y1="28" x2="52" y2="28" stroke={dark} strokeWidth="1.6" opacity="0.5" />
          <g opacity="0.5" fill={dark}>
            <circle cx="47" cy="62" r="1.4" />
            <circle cx="53" cy="62" r="1.4" />
            <circle cx="47" cy="68" r="1.4" />
            <circle cx="53" cy="68" r="1.4" />
            <circle cx="47" cy="74" r="1.4" />
            <circle cx="53" cy="74" r="1.4" />
            <circle cx="47" cy="80" r="1.4" />
            <circle cx="53" cy="80" r="1.4" />
          </g>
        </g>
      )}

      {shape === 'keyboard' && (
        <g>
          <rect x="10" y="30" width="80" height="40" rx="4" fill="url(#objGrad)" />
          <g fill={dark} opacity="0.55">
            <rect x="14" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="22" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="30" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="38" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="46" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="54" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="62" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="70" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="78" y="34" width="6.6" height="6.6" rx="1.2" />
            <rect x="18" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="26" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="34" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="42" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="50" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="58" y="43" width="6.6" height="6.6" rx="1.2" />
            <rect x="66" y="43" width="6.6" height="6.6" rx="1.2" />
          </g>
          <rect x="16" y="54" width="40" height="8" rx="3" fill={dark} opacity="0.6" />
          <rect x="62" y="54" width="20" height="8" rx="3" fill={dark} opacity="0.6" />
          <path d="M78 66 L88 74 M82 74 L90 66" stroke={dark} strokeWidth="1.4" opacity="0.6" />
        </g>
      )}

      {shape === 'scissors' && (
        <g>
          <path d="M50 52 L28 18 M50 52 L72 18" stroke={stroke} strokeWidth="1.6" />
          <path d="M50 52 L28 18 Q26 15 28 12 M50 52 L72 18 Q74 15 72 12" fill="none" stroke={stroke} strokeWidth="1.4" />
          <circle cx="50" cy="52" r="3.4" fill={base} />
          <path d="M50 52 L32 66 Q22 72 18 66 Q18 58 26 54 L50 52 Z" fill="url(#objGrad)" />
          <path d="M50 52 L68 66 Q78 72 82 66 Q82 58 74 54 L50 52 Z" fill="url(#objGrad)" />
          <ellipse cx="22" cy="66" rx="5" ry="7" fill={dark} opacity="0.8" />
          <ellipse cx="78" cy="66" rx="5" ry="7" fill={dark} opacity="0.8" />
        </g>
      )}

      {shape === 'clock' && (
        <g>
          <circle cx="50" cy="42" r="26" fill="url(#objGrad)" />
          <circle cx="50" cy="42" r="22" fill="#0d0d14" opacity="0.15" />
          <circle cx="50" cy="42" r="2.2" fill={dark} />
          <path d="M50 42 L50 24 M50 42 L66 42" stroke={stroke} strokeWidth="2" />
          <g fill={dark} opacity="0.7" fontSize="5">
            <text x="50" y="22" textAnchor="middle">12</text>
            <text x="73" y="45" textAnchor="middle">3</text>
            <text x="50" y="70" textAnchor="middle">6</text>
            <text x="27" y="45" textAnchor="middle">9</text>
          </g>
          <circle cx="50" cy="88" r="4" fill={base} opacity="0.8" />
          <rect x="47.5" y="82" width="5" height="6" rx="1.5" fill={dark} opacity="0.7" />
        </g>
      )}

      {shape === 'potted-plant' && (
        <g>
          <path d="M50 16 Q46 6 40 10 M50 16 Q54 6 60 10 M50 16 Q50 4 50 6" {...g} />
          <path d="M50 20 Q42 24 40 34 Q38 52 50 56 Q62 52 60 34 Q58 24 50 20 Z" fill="url(#objGrad)" />
          <path d="M36 44 Q28 46 24 42 Q28 36 36 40" fill={base} opacity="0.7" />
          <path d="M64 44 Q72 46 76 42 Q72 36 64 40" fill={base} opacity="0.7" />
          <path d="M36 58 L64 58 Q66 62 64 66 L36 66 Q34 62 36 58 Z" fill={dark} />
          <rect x="34" y="66" width="32" height="18" rx="3" fill="url(#objGrad)" />
          <ellipse cx="50" cy="66" rx="16" ry="2.6" fill={dark} opacity="0.6" />
        </g>
      )}

      {shape === 'bowl' && (
        <g>
          <ellipse cx="50" cy="22" rx="26" ry="5" fill={light} />
          <path d="M24 22 Q24 74 50 76 Q76 74 76 22 Z" fill="url(#objGrad)" />
          <ellipse cx="50" cy="22" rx="26" ry="5" fill="none" stroke={stroke} strokeWidth="1.4" />
          <path d="M30 28 Q50 36 70 28" stroke={light} strokeWidth="1.4" fill="none" opacity="0.8" />
          <ellipse cx="50" cy="78" rx="20" ry="3" fill={dark} opacity="0.6" />
        </g>
      )}

      {shape === 'teddy' && (
        <g>
          <circle cx="50" cy="24" r="11" fill="url(#objGrad)" />
          <circle cx="42" cy="12" r="5" fill={base} opacity="0.85" />
          <circle cx="58" cy="12" r="5" fill={base} opacity="0.85" />
          <circle cx="46" cy="17" r="1.4" fill="#1c1c24" />
          <circle cx="54" cy="17" r="1.4" fill="#1c1c24" />
          <ellipse cx="50" cy="22" rx="3" ry="2" fill="#1c1c24" opacity="0.6" />
          <ellipse cx="50" cy="46" rx="20" ry="17" fill="url(#objGrad)" />
          <circle cx="30" cy="36" r="6" fill={base} opacity="0.9" />
          <circle cx="70" cy="36" r="6" fill={base} opacity="0.9" />
          <path d="M44 50 Q50 54 56 50" stroke={dark} strokeWidth="1.4" fill="none" opacity="0.5" />
          <path d="M40 60 L40 80 M60 60 L60 80" stroke={stroke} strokeWidth="2.4" />
          <ellipse cx="40" cy="83" rx="5" ry="2.6" fill={base} opacity="0.9" />
          <ellipse cx="60" cy="83" rx="5" ry="2.6" fill={base} opacity="0.9" />
        </g>
      )}

      {shape === 'couch' && (
        <g>
          <rect x="14" y="22" width="72" height="14" rx="4" fill={dark} />
          <rect x="14" y="36" width="72" height="34" rx="5" fill="url(#objGrad)" />
          <rect x="18" y="42" width="64" height="16" rx="3" fill={light} opacity="0.6" />
          <rect x="10" y="30" width="10" height="40" rx="4" fill={base} opacity="0.9" />
          <rect x="80" y="30" width="10" height="40" rx="4" fill={base} opacity="0.9" />
          <path d="M20 70 L18 86 M80 70 L82 86 M34 70 L34 84 M66 70 L66 84" stroke={stroke} strokeWidth="2.2" />
          <rect x="14" y="86" width="8" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="78" y="86" width="8" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="30" y="86" width="8" height="4" rx="1.5" fill={base} opacity="0.9" />
          <rect x="62" y="86" width="8" height="4" rx="1.5" fill={base} opacity="0.9" />
        </g>
      )}

      {shape === 'umbrella' && (
        <g>
          <path d="M14 40 Q20 14 50 14 Q80 14 86 40 Q80 36 74 38 Q70 30 64 34 Q60 26 54 32 Q50 24 46 32 Q40 26 36 34 Q30 30 26 38 Q20 36 14 40 Z" fill="url(#objGrad)" />
          <path d="M50 14 L50 84" stroke={stroke} strokeWidth="1.8" />
          <path d="M50 84 Q50 92 44 92 Q40 92 40 88" {...g} />
          <path d="M14 40 Q50 52 86 40" stroke={dark} strokeWidth="1.2" fill="none" opacity="0.6" />
        </g>
      )}

      {shape === 'vase' && (
        <g>
          <path d="M42 14 L58 14 L58 22 Q66 34 68 48 Q70 70 58 82 L42 82 Q30 70 32 48 Q34 34 42 22 Z" fill="url(#objGrad)" />
          <ellipse cx="50" cy="14" rx="8" ry="2.6" fill={light} />
          <path d="M46 20 Q50 30 54 20" stroke={light} strokeWidth="1.4" fill="none" opacity="0.7" />
          <ellipse cx="50" cy="84" rx="14" ry="2.4" fill={dark} opacity="0.6" />
        </g>
      )}

      {shape === 'ball' && (
        <g>
          <circle cx="50" cy="46" r="26" fill="url(#objGrad)" />
          <path d="M50 20 A26 26 0 0 1 50 72 M50 20 A26 26 0 0 0 50 72" stroke={light} strokeWidth="1.4" fill="none" opacity="0.7" />
          <path d="M24 46 A26 26 0 0 0 76 46 M24 46 A26 26 0 0 1 76 46" stroke={light} strokeWidth="1.4" fill="none" opacity="0.7" />
          <circle cx="50" cy="46" r="5" fill={light} opacity="0.6" />
        </g>
      )}

      {/* generic fallback: an abstract rounded "object" */}
      {(shape === 'generic' || ![
        'person', 'dog', 'cat', 'bird', 'car', 'bicycle', 'bottle', 'cup',
        'laptop', 'phone', 'tv', 'chair', 'book', 'apple', 'banana', 'orange',
        'remote', 'keyboard', 'scissors', 'clock', 'potted-plant', 'bowl',
        'teddy', 'couch', 'umbrella', 'vase', 'ball',
      ].includes(shape)) && (
        <g>
          <rect x="26" y="26" width="48" height="48" rx="10" fill="url(#objGrad)" />
          <rect x="32" y="32" width="36" height="36" rx="6" fill="#ffffff" opacity="0.25" />
          <circle cx="50" cy="50" r="9" fill="#ffffff" opacity="0.35" />
        </g>
      )}
    </svg>
  )
}
