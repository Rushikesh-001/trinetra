/**
 * TriNetra — 3D Model Viewer (v2 — Studio Quality)
 * -------------------------------------------------
 * A Three.js viewer with real-time environment lighting (PBR reflections),
 * soft shadows, a studio-style gradient backdrop and polished camera controls.
 * The model auto-rotates gently; drag to rotate, scroll to zoom.
 */
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { buildModel } from '../core/modelBuilder'
import type { ModelShape } from '../types'

interface Props {
  shape: ModelShape
  color: string
}

export default function ModelViewer3D({ shape, color }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // --- Scene -----------------------------------------------------------
    const scene = new THREE.Scene()

    // Premium studio backdrop: deep gradient (violet → navy → dark)
    const canvas = document.createElement('canvas')
    canvas.width = 2
    canvas.height = 256
    const ctx = canvas.getContext('2d')!
    const grad = ctx.createLinearGradient(0, 0, 0, 256)
    grad.addColorStop(0, '#191238')
    grad.addColorStop(0.45, '#101531')
    grad.addColorStop(1, '#070b18')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 2, 256)
    const bgTex = new THREE.CanvasTexture(canvas)
    scene.background = bgTex

    // --- Camera -----------------------------------------------------------
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(2.8, 1.9, 3.4)

    // --- Renderer ----------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    // --- Environment lighting — realistic PBR reflections, no HDRI needed ---
    const pmrem = new THREE.PMREMGenerator(renderer)
    pmrem.compileEquirectangularShader()
    const envScene = new RoomEnvironment()
    const envTex = pmrem.fromScene(envScene, 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.85

    // --- Lights (keys for definition, env does the reflections) -----------
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(3, 5, 4)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.radius = 6
    scene.add(key)
    const fill = new THREE.DirectionalLight(0x8b5cf6, 0.5)
    fill.position.set(-4, 1, -3)
    scene.add(fill)
    const rim = new THREE.DirectionalLight(0x3b82f6, 0.7)
    rim.position.set(0, 3, -5)
    scene.add(rim)

    // --- Ground: soft contact shadow disc ---------------------------------
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(2.2, 48),
      new THREE.ShadowMaterial({ opacity: 0.4 }),
    )
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.01
    ground.receiveShadow = true
    scene.add(ground)

    // Subtle reflective grid ring for depth
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 1.62, 64),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.14, side: THREE.DoubleSide }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -0.02
    scene.add(ring)

    // --- The object model ---------------------------------------------------
    const model = buildModel(shape, color)
    scene.add(model)

    // Dev-only verification hook (used by tests; harmless in production)
    const box = new THREE.Box3().setFromObject(model)
    let meshCount = 0
    let materialTypes = new Set<string>()
    model.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        meshCount++
        const mesh = o as THREE.Mesh
        const m = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
        if (m) materialTypes.add(m.type)
      }
    })
    ;(window as unknown as Record<string, unknown>).__triNetra3D = {
      shape,
      minY: box.min.y,
      maxY: box.max.y,
      meshCount,
      materialTypes: [...materialTypes],
    }

    // --- Controls -----------------------------------------------------------
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.minDistance = 1.6
    controls.maxDistance = 9
    controls.maxPolarAngle = Math.PI / 2.05
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.4
    controls.target.set(0, 0.6, 0)

    // --- Animation loop -----------------------------------------------------
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // --- Resize --------------------------------------------------------------
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const observer = new ResizeObserver(onResize)
    observer.observe(mount)

    // --- Cleanup -------------------------------------------------------------
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      controls.dispose()
      envTex.dispose()
      pmrem.dispose()
      bgTex.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [shape, color])

  return (
    <div
      ref={mountRef}
      className="model-viewer"
      style={{ width: '100%', height: '100%' }}
      aria-label="3D model viewer — drag to rotate"
    />
  )
}
