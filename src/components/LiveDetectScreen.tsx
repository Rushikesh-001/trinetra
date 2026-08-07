/**
 * TriNetra — Live Detect Screen (REAL-TIME AI vision)
 * ---------------------------------------------------
 * The camera feed runs through the AI model continuously. Every ~700ms
 * a frame is analyzed and boxes are drawn around every object the AI sees.
 * This is the most impressive demo feature: point the camera at anything
 * and watch the app recognize it live.
 */
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ScanLine, Camera } from 'lucide-react'
import type { Detection, LanguageCode } from '../types'
import { getKnowledge } from '../core/knowledgeBase'
import { t } from '../core/i18n'
import { confidencePercent } from '../core/util'

interface Props {
  language: LanguageCode
  onBack: () => void
  onPhotoReady: (image: HTMLImageElement, dataUrl: string) => void
}

export default function LiveDetectScreen({ language, onBack, onPhotoReady }: Props) {
  const L = (en: string, hi: string, mr: string) =>
    language === 'mr' ? mr : language === 'hi' ? hi : en

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const rafRef = useRef<number>(0)
  const runningRef = useRef(false)
  const lastRunRef = useRef(0)
  const busyRef = useRef(false)

  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [boxes, setBoxes] = useState<Detection[]>([])
  const [topName, setTopName] = useState('')

  /** Load the AI model lazily and start the live loop. */
  useEffect(() => {
    let cancelled = false

    const boot = async () => {
      try {
        let stream: MediaStream
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: false,
          })
        } catch {
          // Fallback: any camera, no fancy constraints — works on more phones.
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        }
        if (cancelled) {
          stream.getTracks().forEach((tr) => tr.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }

        // Load the model NOW (so the first detection is instant).
        const recognition = await import('../core/recognition')
        await recognition.preloadModel()

        setReady(true)
        runningRef.current = true
        lastRunRef.current = 0
        loop()
      } catch {
        if (!cancelled) {
          setError(
            L(
              'Camera not available. Please use the photo mode instead.',
              'कैमरा उपलब्ध नहीं है। कृपया फोटो मोड का उपयोग करें।',
              'कॅमेरा उपलब्ध नाही. कृपया फोटो मोड वापरा.',
            ),
          )
        }
      }
    }

    const loop = () => {
      if (!runningRef.current) return
      const now = performance.now()
      if (now - lastRunRef.current > 700) {
        lastRunRef.current = now
        void runDetection()
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const runDetection = async () => {
      // Guard: never run overlapping inferences — on slow devices this would
      // queue up and burn CPU while showing stale, flickering boxes.
      if (busyRef.current) return
      busyRef.current = true
      try {
        const video = videoRef.current
        const canvas = canvasRef.current
        if (!video || !canvas || video.videoWidth === 0) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Draw the video into the canvas using the SAME cover-crop the CSS
        // applies to the <video> element, so boxes align with what the user
        // sees. We render at the canvas element's displayed size.
        const vw = video.videoWidth
        const vh = video.videoHeight
        const stage = canvas.parentElement
        const cw = stage ? stage.clientWidth : vw
        const ch = stage ? stage.clientHeight : vh
        canvas.width = cw
        canvas.height = ch

        // cover math: scale so the video fills the canvas, cropping overflow
        const scale = Math.max(cw / vw, ch / vh)
        const dw = vw * scale
        const dh = vh * scale
        const dx = (cw - dw) / 2
        const dy = (ch - dh) / 2
        ctx.drawImage(video, dx, dy, dw, dh)

        const recognition = await import('../core/recognition')
        const detections = await recognition.detectObjects(canvas)
        // Bail out if we unmounted / stopped while the inference was running.
        if (!runningRef.current) return
        // Redraw the frame + boxes (same cover transform).
        ctx.drawImage(video, dx, dy, dw, dh)
        ctx.lineWidth = 4
        for (const d of detections) {
          // Map detection bbox (in analyzed-image pixels) into canvas coords.
          const bx = dx + d.bbox[0] * scale
          const by = dy + d.bbox[1] * scale
          const bw = d.bbox[2] * scale
          const bh = d.bbox[3] * scale
          ctx.strokeStyle = '#f87171'
          ctx.fillStyle = '#f87171'
          ctx.strokeRect(bx, by, bw, bh)
          const conf = confidencePercent(d)
          ctx.font = 'bold 20px sans-serif'
          const labelText = `${d.className} ${conf}%`
          const w = ctx.measureText(labelText).width + 12
          const labelY = Math.max(by - 26, 0)
          ctx.fillRect(bx, labelY, w, 24)
          ctx.fillStyle = '#fff'
          ctx.fillText(labelText, bx + 6, labelY + 17)
          ctx.fillStyle = '#f87171'
        }
        setBoxes(detections)
        const top = detections[0]
        setTopName(top ? t(getKnowledge(top.className).names, language) : '')
      } catch {
        /* next frame will retry */
      } finally {
        busyRef.current = false
      }
    }

    void boot()

    return () => {
      cancelled = true
      runningRef.current = false
      cancelAnimationFrame(rafRef.current)
      streamRef.current?.getTracks().forEach((tr) => tr.stop())
      streamRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  /** Capture the current frame and hand it to the normal pipeline. */
  const capture = () => {
    const video = videoRef.current
    if (!video || video.videoWidth === 0) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
    const img = new Image()
    img.onload = () => {
      runningRef.current = false
      cancelAnimationFrame(rafRef.current)
      streamRef.current?.getTracks().forEach((tr) => tr.stop())
      streamRef.current = null
      onPhotoReady(img, dataUrl)
    }
    img.src = dataUrl
  }

  return (
    <div className="live-screen">
      <div className="camera-topbar">
        <button type="button" className="icon-btn" onClick={() => { runningRef.current = false; cancelAnimationFrame(rafRef.current); streamRef.current?.getTracks().forEach((tr) => tr.stop()); onBack() }} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <h2>
          <ScanLine size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
          {L('Live AI Detection', 'लाइव AI पहचान', 'लाइव्ह AI ओळख')}
        </h2>
        <div className="icon-btn spacer" />
      </div>

      {error ? (
        <div className="empty-state">
          <p>{error}</p>
          <button type="button" className="action-btn primary" onClick={onBack}>
            {L('Back', 'वापस', 'मागे')}
          </button>
        </div>
      ) : (
        <>
          <div className="live-stage">
            <video ref={videoRef} className="live-video" playsInline muted />
            <canvas ref={canvasRef} className="live-canvas" />
            {!ready && <div className="live-loading">{L('Loading AI…', 'AI लोड हो रहा है…', 'AI लोड होत आहे…')}</div>}
            {ready && (
              <div className="live-status">
                <span className="live-dot" />
                {topName
                  ? `${L('Now seeing', 'अभी देख रहा है', 'आत्ता पाहत आहे')}: ${topName}`
                  : L('Point at an object…', 'किसी वस्तु की ओर इंगित करें…', 'एखाद्या वस्तूकडे निर्देशित करा…')}
              </div>
            )}
            {ready && boxes.length > 0 && (
              <div className="live-count">
                {L('Objects', 'वस्तुएं', 'वस्तू')}: {boxes.length}
              </div>
            )}
          </div>

          <div className="camera-actions">
            <button type="button" className="capture-btn" onClick={capture} disabled={!ready} aria-label="Capture">
              <span className="capture-ring" />
            </button>
            <button type="button" className="ghost-btn" onClick={() => { runningRef.current = false; cancelAnimationFrame(rafRef.current); streamRef.current?.getTracks().forEach((tr) => tr.stop()); onBack() }}>
              <Camera size={18} /> {L('Back', 'वापस', 'मागे')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
