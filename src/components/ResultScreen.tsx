/**
 * TriNetra — Result Screen
 * ------------------------
 * The main "wow" screen: shows the 3D model of the recognized object,
 * its name, description, usage guide, safety note, fun fact and voice.
 */
import { ArrowLeft, Camera, Share2, ShieldAlert, Star } from 'lucide-react'
import ModelViewer3D from './ModelViewer3D'
import UsageGuide from './UsageGuide'
import VoiceNarration from './VoiceNarration'
import LanguageSelector from './LanguageSelector'
import Quiz from './Quiz'
import { t } from '../core/i18n'
import type { LanguageCode, ObjectKnowledge, Detection } from '../types'
// NOTE: import the tiny helper from util, NOT from recognition — that keeps
// the heavy AI code out of the initial bundle (it's lazy-loaded elsewhere).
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

  // The full narration text combines all the useful information.
  const narration = `${name}. ${description} ${safety} ${funFact}`

  const share = async () => {
    const text = `${name} — ${description}\n\nDiscovered with TriNetra 🧿`
    try {
      if (navigator.share) {
        await navigator.share({ title: 'TriNetra', text })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text)
        alert('Copied to clipboard!')
      }
    } catch {
      /* user cancelled — fine */
    }
  }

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
            <div>
              <p className="category-tag">{knowledge.category}</p>
              <h2 className="object-name">{name}</h2>
              {confidence !== null && (
                <p className="confidence">
                  {language === 'mr'
                    ? `आत्मविश्वास: ${confidence}%`
                    : language === 'hi'
                      ? `विश्वास: ${confidence}%`
                      : `Confidence: ${confidence}%`}
                </p>
              )}
            </div>
            <VoiceNarration text={narration} lang={language} />
          </div>

          <p className="description">{description}</p>

          <UsageGuide knowledge={knowledge} language={language} />

          <div className="safety-note">
            <ShieldAlert size={18} />
            <p>{safety}</p>
          </div>

          <div className="fun-fact">
            <Star size={16} />
            <p>{funFact}</p>
          </div>

          {/* Quiz — test what you learned */}
          <div className="quiz-section">
            <Quiz knowledge={knowledge} language={language} />
          </div>

          <button type="button" className="retake-btn" onClick={onRetake}>
            <Camera size={18} /> {language === 'mr' ? 'दुसरा फोटो' : language === 'hi' ? 'नया फोटो' : 'New Photo'}
          </button>
        </div>
      </div>

      {/* Small thumbnail strip showing the analyzed photo */}
      <div className="thumb-strip">
        <img src={photoUrl} alt="Original" className="thumb" />
        <span>{language === 'mr' ? 'तुमचा फोटो' : language === 'hi' ? 'आपका फोटो' : 'Your photo'}</span>
      </div>
    </div>
  )
}
