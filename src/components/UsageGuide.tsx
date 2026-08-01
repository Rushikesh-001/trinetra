/**
 * TriNetra — Usage Guide
 * ----------------------
 * Step-by-step "how to use" instructions with animated step highlighting.
 */
import { useState } from 'react'
import { t } from '../core/i18n'
import type { LanguageCode, ObjectKnowledge } from '../types'

interface Props {
  knowledge: ObjectKnowledge
  language: LanguageCode
}

export default function UsageGuide({ knowledge, language }: Props) {
  const [activeStep, setActiveStep] = useState(0)
  const steps = knowledge.usage
  const current = steps[activeStep] ?? steps[0]

  return (
    <div className="usage-guide">
      <h3 className="guide-title">📖 {language === 'mr' ? 'वापर कसा करायचा' : language === 'hi' ? 'उपयोग कैसे करें' : 'How to use'}</h3>

      <div className="step-indicator">
        {steps.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`step-dot ${i === activeStep ? 'active' : ''}`}
            onClick={() => setActiveStep(i)}
            aria-label={`Step ${i + 1}`}
          />
        ))}
      </div>

      <div className="step-card" key={activeStep}>
        <span className="step-num">{activeStep + 1}</span>
        <p className="step-text">{t(current, language)}</p>
      </div>

      <div className="step-nav">
        <button
          type="button"
          className="step-nav-btn"
          disabled={activeStep === 0}
          onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
        >
          ← {language === 'mr' ? 'मागील' : language === 'hi' ? 'पिछला' : 'Previous'}
        </button>
        <button
          type="button"
          className="step-nav-btn"
          disabled={activeStep === steps.length - 1}
          onClick={() => setActiveStep((s) => Math.min(steps.length - 1, s + 1))}
        >
          {language === 'mr' ? 'पुढील' : language === 'hi' ? 'अगला' : 'Next'} →
        </button>
      </div>
    </div>
  )
}
