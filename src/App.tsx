/**
 * TriNetra — Main App
 * -------------------
 * Controls the app flow:
 *   Home → Camera → Analyzing → Result
 *
 * Pipeline:
 *   1. User takes/upload a photo (CameraScreen)
 *   2. AI detects objects in-browser (recognition.ts)
 *   3. We fetch the knowledge for the best match (knowledgeBase.ts)
 *   4. Result shows a 3D model + explanation + usage guide + voice
 *   5. Each scan is saved to History (localStorage)
 */
import { useState } from 'react'
import type { Detection, LanguageCode, ObjectKnowledge, Screen } from './types'
import { getKnowledge } from './core/knowledgeBase'
import { warmUpVoices } from './core/tts'
import { loadHistory, saveToHistory, clearHistory, scanCount, bumpCount, type HistoryEntry } from './core/history'
import HomeScreen from './components/HomeScreen'
import CameraScreen from './components/CameraScreen'
import AnalyzingScreen from './components/AnalyzingScreen'
import ResultScreen from './components/ResultScreen'
import HistoryScreen from './components/HistoryScreen'
import ScienceScreen from './components/ScienceScreen'
import LiveDetectScreen from './components/LiveDetectScreen'
import StatsScreen from './components/StatsScreen'

// Warm up TTS voices early so narration is instant later.
warmUpVoices()

// The AI (TensorFlow + COCO-SSD) is big (~1 MB), so we load it lazily the
// first time the user takes a photo. This keeps the app's start-up instant.
const detectObjects = async (img: HTMLImageElement): Promise<Detection[]> => {
  const recognition = await import('./core/recognition')
  return recognition.detectObjects(img)
}

/** How confident (0..1) a detection must be before we count it as a real scan. */
const MIN_SCORE = 0.3

/** Analysis timeout — never let the "Analyzing" screen spin forever. */
const ANALYZE_TIMEOUT_MS = 45_000

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [language, setLanguage] = useState<LanguageCode>('en')
  const [photoUrl, setPhotoUrl] = useState('')
  const [knowledge, setKnowledge] = useState<ObjectKnowledge | null>(null)
  const [detection, setDetection] = useState<Detection | null>(null)
  const [analysisError, setAnalysisError] = useState('')
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory())
  const [count, setCount] = useState<number>(() => scanCount())

  /** Save the scan to History so the user can revisit it later. */
  const rememberScan = (k: ObjectKnowledge, det: Detection | null, thumb: string) => {
    const names = k.names
    setHistory(saveToHistory({ objectClass: k.className, names, category: k.category, thumbnail: thumb }))
    // Only bump the lifetime counter here — this is only ever called for
    // confident scans (see analyzePhoto), so failed scans never inflate stats.
    setCount(bumpCount())
    void det
  }

  /** Step 2: run AI detection on the photo. */
  const analyzePhoto = async (img: HTMLImageElement, thumb: string) => {
    setScreen('analyzing')
    try {
      const detections = await Promise.race([
        detectObjects(img),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('timeout')), ANALYZE_TIMEOUT_MS),
        ),
      ])
      const top = detections[0] ?? null
      if (!top) {
        // No confident match — still show the generic knowledge so the app
        // NEVER dead-ends. This keeps the demo bug-free.
        setDetection(null)
        const k = getKnowledge('generic')
        setKnowledge(k)
        setScreen('result')
        return
      }
      setDetection(top)
      const k = getKnowledge(top.className)
      setKnowledge(k)
      // Only record a REAL scan (confident detection) — failed/empty scans
      // must NOT inflate the counter or pollute History.
      if (top.score >= MIN_SCORE) {
        rememberScan(k, top, thumb)
      }
      setScreen('result')
    } catch (err) {
      // Absolute fallback: never crash, never show a blank screen.
      setAnalysisError(err instanceof Error ? err.message : String(err))
      setDetection(null)
      const k = getKnowledge('generic')
      setKnowledge(k)
      setScreen('result')
    }
  }

  /** Build a small thumbnail so History entries can show a photo preview. */
  const makeThumbnail = (img: HTMLImageElement): string => {
    try {
      const maxDim = 160
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.width * scale))
      canvas.height = Math.max(1, Math.round(img.height * scale))
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL('image/jpeg', 0.7)
      }
    } catch {
      /* ignore */
    }
    return ''
  }

  /** Step 1: photo captured/uploaded → resize to a reasonable size → analyze. */
  const handlePhotoReady = (img: HTMLImageElement, dataUrl: string) => {
    // Resize to a manageable size for speed, and — importantly — DISPLAY the
    // SAME resized image we analyze. That way the AI's detection box aligns
    // perfectly with the photo the user sees (fixes mis-scaled boxes).
    const maxDim = 800
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
    canvas.width = Math.round(img.width * scale)
    canvas.height = Math.round(img.height * scale)
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const resizedSrc = canvas.toDataURL('image/jpeg', 0.92)
      const thumb = makeThumbnail(img)
      const resized = new Image()
      resized.onload = () => {
        setPhotoUrl(resizedSrc)
        void analyzePhoto(resized, thumb)
      }
      resized.onerror = () => {
        setAnalysisError('Could not read that image. Please try another photo.')
        setScreen('camera')
      }
      resized.src = resizedSrc
    } else {
      setPhotoUrl(dataUrl)
      void analyzePhoto(img, makeThumbnail(img))
    }
  }

  const goHome = () => {
    setScreen('home')
    setPhotoUrl('')
    setKnowledge(null)
    setDetection(null)
    setAnalysisError('')
  }

  const goCamera = () => {
    setScreen('camera')
    setAnalysisError('')
  }

  const goHistory = () => {
    setScreen('history')
    setAnalysisError('')
  }

  const goScience = () => {
    setScreen('science')
    setAnalysisError('')
  }

  const goLive = () => {
    setScreen('live')
    setAnalysisError('')
  }

  const goStats = () => {
    setScreen('stats')
    setAnalysisError('')
  }

  /** Load a bundled sample photo and run the same analysis pipeline. */
  const handleSample = (url: string) => {
    const img = new Image()
    img.onload = () => {
      // Use the sample URL directly as the "photo" for display.
      setPhotoUrl(url)
      void analyzePhoto(img, makeThumbnail(img))
    }
    img.onerror = () => {
      setAnalysisError('Could not load that sample photo.')
      setScreen('home')
    }
    img.src = url
  }

  /** Open a History entry → show its result screen again. */
  const openHistory = (entry: HistoryEntry) => {
    const k = getKnowledge(entry.objectClass)
    setKnowledge(k)
    setDetection(null)
    setPhotoUrl(entry.thumbnail ?? '')
    setScreen('result')
    void entry
  }

  const handleClearHistory = () => {
    setHistory(clearHistory())
  }

  return (
    <div className="app-shell">
      {screen === 'home' && (
        <HomeScreen
          language={language}
          onLanguageChange={setLanguage}
          onStart={goCamera}
          onSample={handleSample}
          onHistory={goHistory}
          onScience={goScience}
          onLive={goLive}
          onStats={goStats}
          scanCount={count}
        />
      )}

      {screen === 'live' && (
        <LiveDetectScreen language={language} onBack={goHome} onPhotoReady={handlePhotoReady} />
      )}

      {screen === 'stats' && (
        <StatsScreen language={language} entries={history} total={count} onClose={goHome} />
      )}

      {screen === 'science' && <ScienceScreen language={language} onClose={goHome} />}

      {screen === 'history' && (
        <HistoryScreen
          language={language}
          entries={history}
          onClose={goHome}
          onOpen={openHistory}
          onClear={handleClearHistory}
        />
      )}

      {screen === 'camera' && (
        <CameraScreen language={language} onBack={goHome} onPhotoReady={handlePhotoReady} />
      )}

      {screen === 'analyzing' && photoUrl && (
        <AnalyzingScreen language={language} photoUrl={photoUrl} />
      )}

      {screen === 'result' && knowledge && (
        <ResultScreen
          language={language}
          onLanguageChange={setLanguage}
          knowledge={knowledge}
          detection={detection}
          photoUrl={photoUrl}
          onBack={goHome}
          onRetake={goCamera}
        />
      )}

      {analysisError && screen === 'result' && (
        <p className="error-text" style={{ textAlign: 'center', margin: '8px' }}>
          ⚠️ {analysisError}
        </p>
      )}
    </div>
  )
}