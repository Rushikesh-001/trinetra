/**
 * TriNetra — Quiz Mode
 * --------------------
 * After seeing the explanation, the user answers a quick quiz to test
 * what they learned. Generates questions from the object knowledge:
 *   1. What object is this?  (name question)
 *   2. What is it used for?  (description question)
 *   3. Which step comes first? (usage question)
 */
import { useMemo, useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import { t } from '../core/i18n'
import { knowledgeBase } from '../core/knowledgeBase'
import type { LanguageCode, ObjectKnowledge } from '../types'

interface Props {
  knowledge: ObjectKnowledge
  language: LanguageCode
}

interface Question {
  prompt: string
  options: string[]
  answerIndex: number
}

/** Fisher–Yates shuffle (returns a new array). */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Quiz({ knowledge, language }: Props) {
  const [phase, setPhase] = useState<'intro' | 'question' | 'done'>('intro')
  const [qIndex, setQIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)

  const questions = useMemo<Question[]>(() => {
    const name = t(knowledge.names, language)
    const desc = t(knowledge.description, language)
    const firstStep = t(knowledge.usage[0], language)

    const L = (en: string, hi: string, mr: string) =>
      language === 'mr' ? mr : language === 'hi' ? hi : en

    // Plausible distractor names from OTHER real objects (not absurd phrases).
    const otherNames = Object.values(knowledgeBase)
      .filter((k) => k.className !== knowledge.className)
      .map((k) => t(k.names, language))
    const pool = shuffle(otherNames).slice(0, 4)
    const nameDistractors = pool.length >= 2 ? pool : [L('A vehicle', 'एक वाहन', 'एक वाहन'), L('A tool', 'एक औज़ार', 'एक साधन')]

    // Plausible distractor descriptions from other objects.
    const otherDescs = Object.values(knowledgeBase)
      .filter((k) => k.className !== knowledge.className)
      .map((k) => t(k.description, language))
    const descPool = shuffle(otherDescs).slice(0, 3)
    const descDistractors = descPool.length >= 2 ? descPool : [L('This is a made-up fact', 'यह एक बनावटी तथ्य है', 'हे एक बनावट तथ्य आहे'), L('Nothing here is correct', 'यहां कुछ भी सही नहीं है', 'येथे काहीही बरोबर नाही')]

    const build = (prompt: string, correct: string, distractors: string[]): Question => {
      const options = shuffle([correct, ...distractors.slice(0, 3)])
      return { prompt, options, answerIndex: options.indexOf(correct) }
    }

    return [
      build(L('What object is this?', 'यह कौन सी वस्तु है?', 'ही कोणती वस्तू आहे?'), name, nameDistractors),
      build(
        L('What is the first step to use it?', 'इसे उपयोग करने का पहला चरण क्या है?', 'ते वापरण्याची पहिली पायरी काय आहे?'),
        firstStep,
        [L('Throw it away', 'इसे फेंक दें', 'ते फेकून द्या'), L('Ignore it', 'इसे अनदेखा करें', 'त्याकडे दुर्लक्ष करा'), L('Hide it somewhere', 'इसे कहीं छिपा दें', 'ते कुठेतरी लपवा')],
      ),
      build(L('Which statement is true?', 'कौन सा कथन सही है?', 'कोणते विधान बरोबर आहे?'), desc, descDistractors),
    ]
  }, [knowledge, language])

  const L = (en: string, hi: string, mr: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en

  const start = () => {
    setPhase('question')
    setQIndex(0)
    setScore(0)
    setSelected(null)
  }

  const answer = (i: number) => {
    if (selected !== null) return
    setSelected(i)
    if (i === questions[qIndex].answerIndex) setScore((s) => s + 1)
  }

  const next = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((q) => q + 1)
      setSelected(null)
    } else {
      setPhase('done')
    }
  }

  if (phase === 'intro') {
    return (
      <div className="quiz quiz-intro">
        <div className="quiz-icon">🎯</div>
        <h3>{L('Quick Quiz', 'त्वरित प्रश्नोत्तरी', 'झटपट क्विझ')}</h3>
        <p>
          {L(
            'Test what you just learned!',
            'अभी जो सीखा उसे जांचें!',
            'आत्ताच शिकलेले तपासा!',
          )}
        </p>
        <button type="button" className="quiz-start" onClick={start}>
          {L('Start Quiz', 'प्रश्नोत्तरी शुरू करें', 'क्विझ सुरू करा')}
        </button>
      </div>
    )
  }

  if (phase === 'done') {
    const perfect = score === questions.length
    return (
      <div className="quiz quiz-done">
        <div className="quiz-icon">{perfect ? '🏆' : '🎉'}</div>
        <h3>
          {L('Your Score', 'आपका स्कोर', 'तुमचा स्कोर')}: {score}/{questions.length}
        </h3>
        <p>
          {perfect
            ? L('Perfect! You understood everything!', 'बहुत बढ़िया! आपने सब कुछ समझ लिया!', 'छान! तुम्ही सर्व काही समजले!')
            : L('Great job! Try again to get a perfect score.', 'बहुत बढ़िया! पूर्ण स्कोर के लिए फिर प्रयास करें।', 'छान! पूर्ण गुण मिळवण्यासाठी पुन्हा प्रयत्न करा.')}
        </p>
        <button type="button" className="quiz-retry" onClick={start}>
          <RotateCcw size={16} /> {L('Try Again', 'फिर प्रयास करें', 'पुन्हा प्रयत्न करा')}
        </button>
      </div>
    )
  }

  const q = questions[qIndex]

  return (
    <div className="quiz">
      <div className="quiz-progress">
        {L('Question', 'प्रश्न', 'प्रश्न')} {qIndex + 1} / {questions.length}
      </div>
      <h3 className="quiz-prompt">{q.prompt}</h3>
      <div className="quiz-options">
        {q.options.map((opt, i) => {
          let cls = 'quiz-option'
          if (selected !== null) {
            if (i === q.answerIndex) cls += ' correct'
            else if (i === selected) cls += ' wrong'
            else cls += ' dim'
          }
          return (
            <button key={i} type="button" className={cls} onClick={() => answer(i)} disabled={selected !== null}>
              <span>
                {selected !== null && i === q.answerIndex && <CheckCircle2 size={18} />}
                {selected !== null && i === selected && i !== q.answerIndex && <XCircle size={18} />}
              </span>
              {opt}
            </button>
          )
        })}
      </div>
      {selected !== null && (
        <button type="button" className="quiz-next" onClick={next}>
          {qIndex + 1 === questions.length
            ? L('See Score', 'स्कोर देखें', 'स्कोर पहा')
            : L('Next', 'अगला', 'पुढील')} →
        </button>
      )}
    </div>
  )
}
