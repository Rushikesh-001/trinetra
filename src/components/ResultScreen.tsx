/**
 * TriNetra — Result Screen (v2 — Premium)
 * ---------------------------------------
 * The main "wow" screen: studio-quality 3D model, object name, confidence
 * badge, description, usage guide, safety, fun fact, voice and quiz.
 */
import { ArrowLeft, Camera, Share2, ShieldAlert, Star, Sparkles } from 'lucide-react'
import ModelViewer3D from './ModelViewer3D'
import UsageGuide from './UsageGuide'
import VoiceNarration from './VoiceNarration'
import LanguageSelector from './LanguageSelector'
import Quiz from './Quiz'
import AIVisionPanel from './AIVisionPanel'
import DeepAIPanel from './DeepAIPanel'
import { t } from '../core/i18n'
import type { LanguageCode, ObjectKnowledge, Detection } from '../types'
import { confidencePercent } from '../core/util'

interface Props {
  language: LanguageCode
  onLanguageChange: (lang: LanguageCode) => void
  knowledge: ObjectKnowledge
  detection: Detection | null
  photoUrl: string
  onBack: () => void
  onRetake: () => void
}

export default function ResultScreen({ language, onLanguageChange, knowledge, detection, photoUrl, onBack, onRetake }: Props) {
  const name = t(knowledge.names, language)
  const description = t(knowledge.description, language)
  const safety = t(knowledge.safety, language)
  const funFact = t(knowledge.funFact, language)
  const confidence = detection ? confidencePercent(detection) : null
  const narration = `${name}. ${description} ${safety} ${funFact}`

  const share = async () => {
    const text = `${name} — ${description}\n\nDiscovered with TriNetra 🧿`
    try {
      if (navigator.share) {
        await navigator.share({ title: 'TriNetra', text })
      } else {
        // Robust fallback: copy via a hidden textarea (works on HTTP too).
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        try {
          document.execCommand('copy')
          alert('Copied to clipboard!')
        } catch {
          window.prompt('Copy this text:', text)
        }
        document.body.removeChild(ta)
      }
    } catch {
      /* user cancelled — fine */
    }
  }

  const confLabel = confidence !== null
    ? (language === 'mr'
        ? `AI आत्मविश्वास ${confidence}%`
        : language === 'hi'
          ? `AI विश्वास ${confidence}%`
          : `AI confidence ${confidence}%`)
    : null

  return (
    <div className="result-screen">
      <div className="result-topbar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Home">
          <ArrowLeft size={22} />
        </button>
        <span className="result-brand">🧿 TriNetra</span>
        <div className="result-actions">
          <LanguageSelector value={language} onChange={onLanguageChange} />
          <button type="button" className="icon-btn" onClick={share} aria-label="Share">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Hero strip: object identity */}
      <div className="result-hero">
        <div>
          <p className="category-tag">{knowledge.category}</p>
          <h2 className="object-name">{name}</h2>
        </div>
        {confidence !== null && (
          <div className="conf-badge" title={confLabel ?? ''}>
            <Sparkles size={14} />
            <span>{confidence}%</span>
          </div>
        )}
      </div>

      <div className="result-grid">
        {/* 3D viewer panel */}
        <div className="panel model-panel">
          <ModelViewer3D shape={knowledge.shape} color={knowledge.color} />
          <div className="model-hint">
            {language === 'mr'
              ? '🖱️ फिरवण्यासाठी ओढा · ज़ूमसाठी स्क्रोल करा'
              : language === 'hi'
                ? '🖱️ घुमाने के लिए खींचें · ज़ूम के लिए स्क्रॉल करें'
                : '🖱️ Drag to rotate · Scroll to zoom'}
          </div>
        </div>

        {/* Information panel */}
        <div className="panel info-panel">
          <div className="info-head">
            <p className="description">{description}</p>
            <VoiceNarration text={narration} lang={language} />
          </div>

          <UsageGuide knowledge={knowledge} language={language} />

          <div className="safety-note">
            <ShieldAlert size={18} />
            <p>{safety}</p>
          </div>

          <div className="fun-fact">
            <Star size={16} />
            <p>{funFact}</p>
          </div>

          {/* Top-Class AI: fine-grained recognition (lazy CLIP) */}
          <DeepAIPanel
            photoUrl={photoUrl}
            className={detection?.className ?? knowledge.className}
            language={language}
          />

          {/* Quiz — test what you learned */}
          <div className="quiz-section">
            <Quiz knowledge={knowledge} language={language} />
          </div>

          <button type="button" className="retake-btn" onClick={onRetake}>
            <Camera size={18} /> {language === 'mr' ? 'दुसरा फोटो' : language === 'hi' ? 'नया फोटो' : 'New Photo'}
          </button>
        </div>
      </div>

      {/* AI Vision — the photo with the detection box drawn on it */}
      <AIVisionPanel photoUrl={photoUrl} detection={detection} label={name} language={language} />
    </div>
  )
}
