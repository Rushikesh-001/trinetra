/**
 * TriNetra — Science / How It Works Screen
 * ----------------------------------------
 * A teacher-friendly page that explains the technology behind TriNetra.
 * Shows the exact pipeline with clear, simple language.
 */
import { ArrowLeft, Cpu, Box, Brain, Mic, Database, Shield } from 'lucide-react'
import type { LanguageCode } from '../types'

interface Props {
  language: LanguageCode
  onClose: () => void
}

const L = (lang: LanguageCode, en: string, hi: string, mr: string) =>
  lang === 'mr' ? mr : lang === 'hi' ? hi : en

export default function ScienceScreen({ language, onClose }: Props) {
  const title = L(language, 'The Science Behind TriNetra', 'TriNetra के पीछे का विज्ञान', 'TriNetra चे विज्ञान')
  const subtitle = L(
    language,
    'How this app sees the world — explained simply.',
    'यह ऐप दुनिया को कैसे देखता है — सरल भाषा में।',
    'हे अ‍ॅप जगाला कसे पाहते — सोप्या भाषेत.',
  )

  const steps = [
    {
      icon: Brain,
      title: L(language, '1. Real AI in your browser', '1. आपके ब्राउज़र में असली AI', '1. तुमच्या ब्राउझरमध्ये खरे AI'),
      text: L(
        language,
        'TriNetra uses TensorFlow.js with the COCO-SSD model — a real machine-learning model trained on 330,000+ images. It can recognize 80 everyday objects: bottles, chairs, phones, animals, food and more.',
        'TriNetra TensorFlow.js और COCO-SSD मॉडल का उपयोग करता है — 330,000+ छवियों पर प्रशिक्षित एक वास्तविक मशीन-लर्निंग मॉडल। यह 80 रोज़मर्रा की वस्तुओं को पहचान सकता है।',
        'TriNetra TensorFlow.js आणि COCO-SSD मॉडेल वापरते — 330,000+ प्रतिमांवर प्रशिक्षित एक खरे मशीन-लर्निंग मॉडेल. ते 80 रोजच्या वस्तू ओळखू शकते.',
      ),
    },
    {
      icon: Cpu,
      title: L(language, '2. Everything runs on-device', '2. सब कुछ डिवाइस पर चलता है', '2. सर्व काही डिव्हाइसवर चालते'),
      text: L(
        language,
        'No server. No cloud. The AI model downloads once (about 5 MB) and then runs 100% on your phone or computer. Your photo never leaves your device — that is why TriNetra is private by design.',
        'कोई सर्वर नहीं। कोई क्लाउड नहीं। AI मॉडल एक बार डाउनलोड होता है और फिर आपके फोन या कंप्यूटर पर 100% चलता है। आपका फोटो कभी आपके डिवाइस से बाहर नहीं जाता।',
        'सर्व्हर नाही. क्लाउड नाही. AI मॉडेल एकदाच डाउनलोड होते आणि नंतर तुमच्या फोनवर किंवा संगणकावर 100% चालते. तुमचा फोटो कधीही डिव्हाइसबाहेर जात नाही.',
      ),
    },
    {
      icon: Box,
      title: L(language, '3. From photo to 3D model', '3. फोटो से 3D मॉडल तक', '3. फोटोवरून 3D मॉडेलपर्यंत'),
      text: L(
        language,
        'Once the AI names the object, Three.js builds a procedural 3D model from mathematical shapes (cylinders, boxes, spheres). You can rotate and zoom it to see the object from every angle.',
        'जब AI वस्तु का नाम बताता है, तो Three.js गणितीय आकृतियों से एक 3D मॉडल बनाता है। आप इसे हर कोण से देख सकते हैं।',
        'AI ने वस्तूचे नाव सांगितल्यावर, Three.js गणितीय आकृत्यांपासून 3D मॉडेल बनवते. तुम्ही ते प्रत्येक कोनातून पाहू शकता.',
      ),
    },
    {
      icon: Database,
      title: L(language, '4. Knowledge in 3 languages', '4. 3 भाषाओं में ज्ञान', '4. 3 भाषांमध्ये ज्ञान'),
      text: L(
        language,
        'Each object has its own knowledge card: name, description, usage steps, safety note and fun facts — written in English, Hindi and Marathi by hand, not machine-translated.',
        'हर वस्तु का अपना ज्ञान-कार्ड है: नाम, विवरण, उपयोग, सुरक्षा और रोचक तथ्य — अंग्रेज़ी, हिंदी और मराठी में।',
        'प्रत्येक वस्तूचे स्वतःचे ज्ञान-कार्ड आहे: नाव, वर्णन, वापर, सुरक्षा आणि मजेदार तथ्ये — इंग्रजी, हिंदी आणि मराठीमध्ये.',
      ),
    },
    {
      icon: Mic,
      title: L(language, '5. It speaks to you', '5. यह आपसे बोलता है', '5. ते तुमच्याशी बोलते'),
      text: L(
        language,
        'The Web Speech API reads the explanation aloud using your device\u2019s built-in voices — so the app can teach you even while you are not looking.',
        'Web Speech API आपके डिवाइस की आवाज़ का उपयोग करके स्पष्टीकरण पढ़ता है।',
        'Web Speech API तुमच्या डिव्हाइसच्या आवाजांचा वापर करून स्पष्टीकरण वाचते.',
      ),
    },
  ]

  return (
    <div className="screen science-screen">
      <div className="screen-topbar">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <span className="screen-brand">🧿 {title}</span>
        <span style={{ width: 42 }} />
      </div>

      <p className="science-subtitle">{subtitle}</p>

      <div className="science-steps">
        {steps.map((s) => (
          <div key={s.title} className="science-card">
            <s.icon size={24} />
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="science-privacy">
        <Shield size={20} />
        <p>
          {L(
            language,
            'Privacy by design: no account, no tracking, no uploads. Everything stays on this device.',
            'डिज़ाइन से गोपनीयता: कोई खाता नहीं, कोई ट्रैकिंग नहीं, कोई अपलोड नहीं। सब कुछ इसी डिवाइस पर रहता है।',
            'डिझाइननुसार गोपनीयता: खाते नाही, ट्रॅकिंग नाही, अपलोड नाही. सर्व काही या डिव्हाइसवरच राहते.',
          )}
        </p>
      </div>

      <button type="button" className="start-btn" onClick={onClose}>
        {L(language, 'Back to TriNetra', 'TriNetra पर वापस जाएं', 'TriNetra वर परत जा')} ←
      </button>
    </div>
  )
}
