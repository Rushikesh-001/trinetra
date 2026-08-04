/**
 * TriNetra — Camera Screen
 * ------------------------
 * Lets the user either take a photo with their camera OR upload one
 * from the gallery. The photo is analyzed 100% on-device.
 */
import { useEffect, useRef, useState } from 'react'
import { Camera, ImageUp, ArrowLeft, RotateCcw } from 'lucide-react'
import type { LanguageCode } from '../types'

interface Props {
  language: LanguageCode
  onBack: () => void
  onPhotoReady: (image: HTMLImageElement, dataUrl: string) => void
}

export default function CameraScreen({ language, onBack, onPhotoReady }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [cameraOn, setCameraOn] = useState(false)
  const [error, setError] = useState('')

  const L = (en: string, hi: string, mr: string) => (language === 'mr' ? mr : language === 'hi' ? hi : en)

  /** Always stop the camera stream when the component unmounts. */
  useEffect(() => {
    const stream = streamRef.current
    return () => {
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  /** Turn on the live camera preview. */
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraOn(true)
      setError('')
    } catch {
      setError(L(
        'Camera is not available on this device. Please upload a photo instead.',
        'इस डिवाइस पर कैमरा उपलब्ध नहीं है। कृपया फोटो अपलोड करें।',
        'या डिव्हाइसवर कॅमेरा उपलब्ध नाही. कृपया फोटो अपलोड करा.',
      ))
    }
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

      {error && <p className="error-text">{error}</p>}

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
            <button type="button" className="action-btn primary" onClick={startCamera}>
              <Camera size={20} /> {L('Open Camera', 'कैमरा खोलें', 'कॅमेरा उघडा')}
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
