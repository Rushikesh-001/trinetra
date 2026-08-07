/**
 * TriNetra — Camera Screen
 * ------------------------
 * Lets the user either take a photo with their camera OR upload one
 * from the gallery. The photo is analyzed 100% on-device.
 */
import { useEffect, useRef, useState } from 'react'
import { Camera, ImageUp, ArrowLeft, RotateCcw, ExternalLink } from 'lucide-react'
import type { LanguageCode } from '../types'

interface Props {
  language: LanguageCode
  onBack: () => void
  onPhotoReady: (image: HTMLImageElement, dataUrl: string) => void
}

/** Detect if we're inside an in-app browser (WhatsApp/Instagram/Telegram etc.)
 *  that blocks camera access. These show a "no camera" error even on phones
 *  that have a perfectly good camera. */
function isInAppBrowser(): boolean {
  const ua = navigator.userAgent || ''
  const inapp = /FBAN|FBAV|Instagram|Line\/|Twitter|Telegram|WhatsApp|MicroMessenger|Snapchat|TikTok|Kakaotalk|DingTalk/i
  // iOS Safari's WKWebView (in-app browsers) expose this:
  const wkwebview = /AppleWebKit/.test(ua) && !/Safari/.test(ua)
  return inapp.test(ua) || wkwebview
}

/** Is the page running in a secure context (HTTPS)? Camera REQUIRES this. */
function isSecureContext(): boolean {
  return typeof window !== 'undefined' && (window.isSecureContext === true || window.location.protocol === 'https:')
}

export default function CameraScreen({ language, onBack, onPhotoReady }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [cameraOn, setCameraOn] = useState(false)
  const [error, setError] = useState('')
  const [starting, setStarting] = useState(false)

  const L = (en: string, hi: string, mr: string) => (language === 'mr' ? mr : language === 'hi' ? hi : en)

  /** Always stop the camera stream when the component unmounts. */
  useEffect(() => {
    const stream = streamRef.current
    return () => {
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  /** Auto-open the camera as soon as the screen loads (best mobile UX). */
  useEffect(() => {
    startCamera()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Turn on the live camera preview, with graceful fallbacks. */
  const startCamera = async () => {
    if (starting) return
    setStarting(true)
    setError('')

    try {
      // 1) Guard: camera needs a secure (HTTPS) context.
      if (!isSecureContext() || !navigator.mediaDevices?.getUserMedia) {
        setError(L(
          'Camera needs a secure connection (HTTPS) to work. Open this site in Chrome or Safari.',
          'कैमरे के लिए सुरक्षित कनेक्शन (HTTPS) चाहिए। Chrome या Safari में खोलें।',
          'कॅमेर्यासाठी सुरक्षित कनेक्शन (HTTPS) आवश्यक आहे. Chrome किंवा Safari मध्ये उघडा.',
        ))
        return
      }

      // 2) Warn if opened inside WhatsApp/Instagram/etc. — they block the camera.
      if (isInAppBrowser()) {
        setError(L(
          'Your browser blocks the camera. Tap ⋮ and choose "Open in Chrome" for the camera to work.',
          'आपका ब्राउज़र कैमरा ब्लॉक करता है। ⋮ पर टैप करके "Chrome में खोलें" चुनें।',
          'तुमचा ब्राउझर कॅमेरा ब्लॉक करतो. ⋮ वर टॅप करून "Chrome मध्ये उघडा" निवडा.',
        ))
      }

      // 3) Try the ideal back camera, then fall back to any camera.
      let stream: MediaStream
      try {
        stream = await tryAttempt({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
      } catch {
        // Fallback: no facingMode, no resolution preference — works on more devices.
        stream = await tryAttempt({ video: true, audio: false })
      }

      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play().catch(() => {})
      }
      setCameraOn(true)
      setError('')
    } catch {
      setError(L(
        'Camera could not start. Allow camera permission, or upload a photo instead.',
        'कैमरा शुरू नहीं हो सका। कैमरा अनुमति दें, या फोटो अपलोड करें।',
        'कॅमेरा सुरू होऊ शकला नाही. कॅमेरा परवानगी द्या, किंवा फोटो अपलोड करा.',
      ))
    } finally {
      setStarting(false)
    }
  }

  /** Wrapper so we can try multiple constraint sets cleanly. */
  const tryAttempt = (constraints: MediaStreamConstraints): Promise<MediaStream> => {
    return navigator.mediaDevices.getUserMedia(constraints)
  }

  /** Stop the camera stream. */
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setCameraOn(false)
  }

  /** Capture the current camera frame as an image. */
  const capturePhoto = () => {
    if (!videoRef.current || videoRef.current.videoWidth === 0) return
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
    const img = new Image()
    img.onload = () => {
      stopCamera()
      onPhotoReady(img, dataUrl)
    }
    img.onerror = () => {
      setError(L('Could not read the captured photo. Please try again.', 'कैप्चर की गई फोटो पढ़ी नहीं जा सकी। कृपया फिर कोशिश करें।', 'कॅप्चर केलेला फोटो वाचता आला नाही. कृपया पुन्हा प्रयत्न करा.'))
    }
    img.src = dataUrl
  }

  /** Handle an uploaded image file. */
  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result as string
      const img = new Image()
      img.onload = () => onPhotoReady(img, dataUrl)
      img.onerror = () => {
        setError(L(
          'That image could not be read. Please try another photo.',
          'यह छवि पढ़ी नहीं जा सकी। कृपया दूसरा फोटो चुनें।',
          'ती प्रतिमा वाचता आली नाही. कृपया दुसरा फोटो निवडा.',
        ))
      }
      img.src = dataUrl
    }
    reader.onerror = () => {
      setError(L('Could not open that file. Please try another photo.', 'फ़ाइल नहीं खुल सकी। कृपया दूसरा फोटो चुनें।', 'ती फाईल उघडता आली नाही. कृपया दुसरा फोटो निवडा.'))
    }
    reader.readAsDataURL(file)
  }

  const goBack = () => {
    stopCamera()
    onBack()
  }

  return (
    <div className="camera-screen">
      <div className="camera-topbar">
        <button type="button" className="icon-btn" onClick={goBack} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <h2>{L('Capture an Object', 'वस्तु कैप्चर करें', 'वस्तू कॅप्चर करा')}</h2>
        <div className="icon-btn spacer" />
      </div>

      <div className="camera-stage">
        {cameraOn ? (
          <video ref={videoRef} className="camera-preview" playsInline muted />
        ) : (
          <div className="camera-placeholder">
            <div className="cam-glow" aria-hidden="true" />
            <div className="cam-frame">
              <div className="cam-corner tl" />
              <div className="cam-corner tr" />
              <div className="cam-corner bl" />
              <div className="cam-corner br" />
              <Camera size={64} strokeWidth={1.1} className="cam-icon" />
            </div>
            <p>{L('Camera preview will appear here', 'कैमरा पूर्वावलोकन यहां दिखेगा', 'कॅमेरा पूर्वावलोकन इथे दिसेल')}</p>
            <p className="cam-sub">
              {L('Point at any object — TriNetra identifies it instantly', 'किसी भी वस्तु पर लक्ष्य करें — TriNetra तुरंत पहचानता है', 'कोणत्याही वस्तूवर लक्ष्य ठेवा — TriNetra लगेच ओळखते')}
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="camera-error">
          <p className="error-text">{error}</p>
          {isInAppBrowser() && (
            <p className="camera-error-hint">
              <ExternalLink size={14} />
              {L('Tip: Open in Chrome or Safari for the camera to work.', 'टिप: कैमरा चलाने के लिए Chrome या Safari में खोलें।', 'टीप: कॅमेरा चालवण्यासाठी Chrome किंवा Safari मध्ये उघडा.')}
            </p>
          )}
        </div>
      )}

      <div className="camera-actions">
        {cameraOn ? (
          <>
            <button type="button" className="capture-btn" onClick={capturePhoto}>
              <span className="capture-ring" />
            </button>
            <button type="button" className="ghost-btn" onClick={stopCamera}>
              <RotateCcw size={18} /> {L('Retake', 'फिर से लें', 'पुन्हा घ्या')}
            </button>
          </>
        ) : (
          <>
            <button type="button" className="action-btn primary" onClick={startCamera} disabled={starting}>
              <Camera size={20} /> {starting
                ? L('Starting…', 'शुरू हो रहा है…', 'सुरू होत आहे…')
                : L('Open Camera', 'कैमरा खोलें', 'कॅमेरा उघडा')}
            </button>
            <button type="button" className="action-btn" onClick={() => fileRef.current?.click()}>
              <ImageUp size={20} /> {L('Upload Photo', 'फोटो अपलोड करें', 'फोटो अपलोड करा')}
            </button>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
          e.target.value = ''
        }}
      />
    </div>
  )
}
