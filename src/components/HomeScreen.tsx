/**
 * TriNetra — Home Screen (v2 — Premium)
 * -------------------------------------
 * Premium landing: dramatic hero, bento-style feature grid, a clear
 * primary action, organized secondary tools and a polished sample picker.
 */
import { Camera, Languages, Sparkles, Box, History, Info, ScanLine, BarChart3, ArrowRight } from 'lucide-react'
import type { LanguageCode } from '../types'
import LanguageSelector from './LanguageSelector'

interface Props {
  language: LanguageCode
  onLanguageChange: (lang: LanguageCode) => void
  onStart: () => void
  onSample: (url: string, label: string) => void
  onHistory: () => void
  onScience: () => void
  onLive: () => void
  onStats: () => void
  scanCount: number
}

/** Built-in demo photos — perfect when you have no camera or no object at hand. */
const BASE = import.meta.env.BASE_URL
export const SAMPLES = [
  { url: `${BASE}samples/banana.jpg`, label: 'Banana', langLabel: { en: 'Banana', hi: 'केला', mr: 'केळे' } },
  { url: `${BASE}samples/bottle.jpg`, label: 'Bottle', langLabel: { en: 'Bottle', hi: 'बोतल', mr: 'बाटली' } },
  { url: `${BASE}samples/chair.jpg`, label: 'Chair', langLabel: { en: 'Chair', hi: 'कुर्सी', mr: 'खुर्ची' } },
  { url: `${BASE}samples/cup.jpg`, label: 'Cup', langLabel: { en: 'Cup', hi: 'कप', mr: 'कप' } },
  { url: `${BASE}samples/phone.jpg`, label: 'Cell Phone', langLabel: { en: 'Cell Phone', hi: 'मोबाइल फ़ोन', mr: 'मोबाईल फोन' } },
  { url: `${BASE}samples/book.jpg`, label: 'Book', langLabel: { en: 'Book', hi: 'किताब', mr: 'पुस्तक' } },
  { url: `${BASE}samples/dog.jpg`, label: 'Dog', langLabel: { en: 'Dog', hi: 'कुत्ता', mr: 'कुत्रा' } },
  { url: `${BASE}samples/cat.jpg`, label: 'Cat', langLabel: { en: 'Cat', hi: 'बिल्ली', mr: 'मांजर' } },
  { url: `${BASE}samples/apple.jpg`, label: 'Apple', langLabel: { en: 'Apple', hi: 'सेब', mr: 'सफरचंद' } },
  { url: `${BASE}samples/orange.jpg`, label: 'Orange', langLabel: { en: 'Orange', hi: 'संतरा', mr: 'संत्रे' } },
  { url: `${BASE}samples/laptop.jpg`, label: 'Laptop', langLabel: { en: 'Laptop', hi: 'लैपटॉप', mr: 'लॅपटॉप' } },
  { url: `${BASE}samples/tv.jpg`, label: 'TV', langLabel: { en: 'TV', hi: 'टीवी', mr: 'टीव्ही' } },
  { url: `${BASE}samples/remote.jpg`, label: 'Remote', langLabel: { en: 'Remote', hi: 'रिमोट', mr: 'रिमोट' } },
  { url: `${BASE}samples/scissors.jpg`, label: 'Scissors', langLabel: { en: 'Scissors', hi: 'कैंची', mr: 'कात्री' } },
]

/** Localized strings for the home screen. */
const copy = {
  en: {
    tagline: 'Every object has a story. See it in 3D.',
    take: 'Take a photo',
    takeDesc: 'Capture or upload any object.',
    ai: 'AI identifies',
    aiDesc: 'Real AI recognizes it right in your browser.',
    d3: 'See in 3D',
    d3Desc: 'Rotate, zoom and explore a detailed 3D model.',
    lang: 'In your language',
    langDesc: 'Explanations & guides in English, Hindi, Marathi.',
    start: 'Start — Take a Photo',
    live: 'Live AI — instant detection',
    history: 'Past scans',
    how: 'How it works',
    stats: 'My stats',
    samples: 'Or try a sample photo for the demo:',
    privacy: 'Your photo never leaves your device — all analysis happens on your phone.',
    scanned: (n: number) => `${n} objects scanned so far`,
    powered: 'Real AI on-device · TensorFlow.js · Works offline',
  },
  hi: {
    tagline: 'हर वस्तु की एक कहानी है। उसे 3D में देखें।',
    take: 'फोटो लें',
    takeDesc: 'किसी भी वस्तु का फोटो लें या अपलोड करें।',
    ai: 'AI पहचानता है',
    aiDesc: 'शक्तिशाली AI आपके ब्राउज़र में वस्तु पहचानता है।',
    d3: '3D में देखें',
    d3Desc: '3D मॉडल घुमाएं, ज़ूम करें और हर कोण से देखें।',
    lang: 'आपकी भाषा में',
    langDesc: 'अंग्रेज़ी, हिंदी और मराठी में स्पष्टीकरण और उपयोग गाइड।',
    start: 'शुरू करें — फोटो लें',
    live: 'लाइव AI — तुरंत पहचानें',
    history: 'पिछले स्कैन',
    how: 'यह कैसे काम करता है',
    stats: 'मेरे आँकड़े',
    samples: 'या डेमो के लिए नमूना फोटो चुनें:',
    privacy: 'आपका फोटो कहीं नहीं भेजा जाता — सारा विश्लेषण आपके डिवाइस पर होता है।',
    scanned: (n: number) => `अब तक ${n} वस्तुओं को स्कैन किया`,
    powered: 'असली AI आपके डिवाइस पर · TensorFlow.js · ऑफ़लाइन चलता है',
  },
  mr: {
    tagline: 'प्रत्येक वस्तूची गोष्ट आहे. ती 3D मध्ये पहा.',
    take: 'फोटो घ्या',
    takeDesc: 'कोणत्याही वस्तूचा फोटो काढा किंवा अपलोड करा.',
    ai: 'AI ओळखते',
    aiDesc: 'शक्तिशाली AI तुमच्या ब्राउझरमध्ये वस्तू ओळखते.',
    d3: '3D मध्ये पहा',
    d3Desc: '3D मॉडेल फिरवा, ज़ूम करा आणि प्रत्येक कोनातून पहा.',
    lang: 'तुमच्या भाषेत',
    langDesc: 'इंग्रजी, हिंदी आणि मराठीत स्पष्टीकरण आणि वापर मार्गदर्शन.',
    start: 'सुरु करा — फोटो घ्या',
    live: 'लाइव्ह AI — त्वरित ओळख',
    history: 'मागील स्कॅन',
    how: 'हे कसे काम करते?',
    stats: 'माझी आकडेवारी',
    samples: 'किंवा डेमोसाठी नमुना फोटो निवडा:',
    privacy: 'तुमचा फोटो कुठेही पाठवला जात नाही — सर्व विश्लेषण तुमच्या डिव्हाइसवरच होते.',
    scanned: (n: number) => `आतापर्यंत ${n} वस्तू स्कॅन केल्या`,
    powered: 'खरं AI तुमच्या डिव्हाइसवर · TensorFlow.js · ऑफलाइन चालते',
  },
}

export default function HomeScreen({ language, onLanguageChange, onStart, onSample, onHistory, onScience, onLive, onStats, scanCount }: Props) {
  const c = copy[language]

  return (
    <div className="home-screen">
      <div className="home-topbar">
        <span className="home-brand">🧿 TriNetra</span>
        <LanguageSelector value={language} onChange={onLanguageChange} />
      </div>

      {/* ---- Hero ---- */}
      <div className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="logo-mark" aria-hidden="true">
          <Box size={40} strokeWidth={1.4} />
          <span className="eye-dot" />
        </div>
        <h1 className="app-name">
          Tri<span className="accent">Netra</span>
        </h1>
        <p className="tagline">{c.tagline}</p>
        {scanCount > 0 && (
          <p className="scan-counter">
            <ScanLine size={15} />
            {c.scanned(scanCount)}
          </p>
        )}
        <p className="powered">{c.powered}</p>
      </div>

      {/* ---- Primary action ---- */}
      <button type="button" className="start-btn" onClick={onStart}>
        <Camera size={22} />
        <span>{c.start}</span>
        <ArrowRight size={20} className="start-arrow" />
      </button>

      {/* ---- Feature bento grid ---- */}
      <div className="features">
        <div className="feature-card feat-wide">
          <div className="feat-icon"><Camera size={24} /></div>
          <div>
            <h3>{c.take}</h3>
            <p>{c.takeDesc}</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feat-icon"><Sparkles size={24} /></div>
          <div>
            <h3>{c.ai}</h3>
            <p>{c.aiDesc}</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feat-icon"><Box size={24} /></div>
          <div>
            <h3>{c.d3}</h3>
            <p>{c.d3Desc}</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feat-icon"><Languages size={24} /></div>
          <div>
            <h3>{c.lang}</h3>
            <p>{c.langDesc}</p>
          </div>
        </div>
      </div>

      {/* ---- Sample picker ---- */}
      <div className="sample-section">
        <p className="sample-title">{c.samples}</p>
        <div className="sample-grid">
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              className="sample-btn"
              onClick={() => onSample(s.url, s.langLabel[language])}
            >
              <img src={s.url} alt={s.label} loading="lazy" />
              <span>{s.langLabel[language]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ---- Secondary tools ---- */}
      <div className="tool-grid">
        <button type="button" className="tool-btn live" onClick={onLive}>
          <span className="live-dot" />
          <span>{c.live}</span>
        </button>
        <button type="button" className="tool-btn" onClick={onHistory}>
          <History size={18} />
          <span>{c.history}</span>
        </button>
        <button type="button" className="tool-btn" onClick={onScience}>
          <Info size={18} />
          <span>{c.how}</span>
        </button>
        <button type="button" className="tool-btn" onClick={onStats}>
          <BarChart3 size={18} />
          <span>{c.stats}</span>
        </button>
      </div>

      <p className="privacy-note">🔒 {c.privacy}</p>
    </div>
  )
}
