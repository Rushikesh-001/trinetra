/**
 * TriNetra — Home Screen
 * ----------------------
 * The landing screen: app branding, feature highlights, sample photos,
 * the start button, scan counter and links to History + "How it works".
 */
import { Camera, Languages, Sparkles, Box, History, Info, ScanLine, BarChart3 } from 'lucide-react'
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
const BASE = import.meta.env.BASE_URL // './' in prod, '/' in dev — works on any sub-path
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

export default function HomeScreen({ language, onLanguageChange, onStart, onSample, onHistory, onScience, onLive, onStats, scanCount }: Props) {
  return (
    <div className="home-screen">
      <LanguageSelector value={language} onChange={onLanguageChange} />

      <div className="hero">
        <div className="logo-mark" aria-hidden="true">
          <Box size={42} strokeWidth={1.5} />
          <span className="eye-dot" />
        </div>
        <h1 className="app-name">
          Tri<span className="accent">Netra</span>
        </h1>
        <p className="tagline">
          {language === 'mr'
            ? 'प्रत्येक वस्तूची गोष्ट आहे. ती 3D मध्ये पहा.'
            : language === 'hi'
              ? 'हर वस्तु की एक कहानी है। उसे 3D में देखें।'
              : 'Every object has a story. See it in 3D.'}
        </p>
        {scanCount > 0 && (
          <p className="scan-counter">
            <ScanLine size={16} />
            {language === 'mr'
              ? `आतापर्यंत ${scanCount} वस्तू स्कॅन केल्या`
              : language === 'hi'
                ? `अब तक ${scanCount} वस्तुओं को स्कैन किया`
                : `${scanCount} objects scanned so far`}
          </p>
        )}
      </div>

      <div className="features">
        <div className="feature-card">
          <Camera size={26} />
          <h3>{language === 'mr' ? 'फोटो घ्या' : language === 'hi' ? 'फोटो लें' : 'Take a photo'}</h3>
          <p>
            {language === 'mr'
              ? 'कोणत्याही वस्तूचा फोटो काढा किंवा अपलोड करा.'
              : language === 'hi'
                ? 'किसी भी वस्तु का फोटो लें या अपलोड करें।'
                : 'Capture or upload any object.'}
          </p>
        </div>
        <div className="feature-card">
          <Sparkles size={26} />
          <h3>{language === 'mr' ? 'AI ओळखते' : language === 'hi' ? 'AI पहचानता है' : 'AI identifies'}</h3>
          <p>
            {language === 'mr'
              ? 'शक्तिशाली AI तुमच्या ब्राउझरमध्ये वस्तू ओळखते.'
              : language === 'hi'
                ? 'शक्तिशाली AI आपके ब्राउज़र में वस्तु पहचानता है।'
                : 'Powerful AI recognizes it right in your browser.'}
          </p>
        </div>
        <div className="feature-card">
          <Box size={26} />
          <h3>{language === 'mr' ? '3D मध्ये पहा' : language === 'hi' ? '3D में देखें' : 'See in 3D'}</h3>
          <p>
            {language === 'mr'
              ? '3D मॉडेल फिरवा, ज़ूम करा आणि प्रत्येक कोनातून पहा.'
              : language === 'hi'
                ? '3D मॉडल घुमाएं, ज़ूम करें और हर कोण से देखें।'
                : 'Rotate, zoom and explore the 3D model.'}
          </p>
        </div>
        <div className="feature-card">
          <Languages size={26} />
          <h3>{language === 'mr' ? 'तुमच्या भाषेत' : language === 'hi' ? 'आपकी भाषा में' : 'In your language'}</h3>
          <p>
            {language === 'mr'
              ? 'इंग्रजी, हिंदी आणि मराठीत स्पष्टीकरण आणि वापर मार्गदर्शन.'
              : language === 'hi'
                ? 'अंग्रेज़ी, हिंदी और मराठी में स्पष्टीकरण और उपयोग गाइड।'
                : 'Explanations & usage guides in English, Hindi, Marathi.'}
          </p>
        </div>
      </div>

      <div className="sample-section">
        <p className="sample-title">
          {language === 'mr'
            ? 'किंवा डेमोसाठी नमुना फोटो निवडा:'
            : language === 'hi'
              ? 'या डेमो के लिए नमूना फोटो चुनें:'
              : 'Or pick a sample photo for the demo:'}
        </p>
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

      <button type="button" className="start-btn" onClick={onStart}>
        <Camera size={22} />
        <span>
          {language === 'mr'
            ? 'सुरु करा — फोटो घ्या'
            : language === 'hi'
              ? 'शुरू करें — फोटो लें'
              : 'Start — Take a Photo'}
        </span>
      </button>

      <button type="button" className="live-btn" onClick={onLive}>
        <span className="live-dot" />
        <span>
          {language === 'mr'
            ? 'लाइव्ह AI — थेट कॅमेर्यावर ओळखा'
            : language === 'hi'
              ? 'लाइव AI — कैमरे पर तुरंत पहचानें'
              : 'Live AI — point camera, detect instantly'}
        </span>
      </button>

      <button type="button" className="history-btn" onClick={onHistory}>
        <History size={18} />
        <span>
          {language === 'mr' ? 'मागील स्कॅन पहा' : language === 'hi' ? 'पिछले स्कैन देखें' : 'View past scans'}
        </span>
      </button>

      <button type="button" className="history-btn" onClick={onScience}>
        <Info size={18} />
        <span>
          {language === 'mr' ? 'हे कसे काम करते?' : language === 'hi' ? 'यह कैसे काम करता है?' : 'How it works'}
        </span>
      </button>

      <button type="button" className="history-btn" onClick={onStats}>
        <BarChart3 size={18} />
        <span>
          {language === 'mr' ? 'माझी आकडेवारी' : language === 'hi' ? 'मेरे आँकड़े' : 'My stats'}
        </span>
      </button>

      <p className="privacy-note">
        🔒 {language === 'mr' ? 'तुमचा फोटो कुठेही पाठवला जात नाही — सर्व विश्लेषण तुमच्या डिव्हाइसवरच होते.'
          : language === 'hi' ? 'आपका फोटो कहीं नहीं भेजा जाता — सारा विश्लेषण आपके डिवाइस पर होता है.'
          : 'Your photo never leaves your device — all analysis happens on your phone.'}
      </p>
    </div>
  )
}
