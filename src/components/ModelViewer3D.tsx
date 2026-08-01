/**
 * TriNetra — 3D Model Viewer
 * --------------------------
 * A Three.js viewer that shows the procedural 3D model of the recognized
 * object. The model auto-rotates gently, and the user can drag to rotate
 * and scroll to zoom.
 */
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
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

    // --- Scene setup ----------------------------------------------------
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0b1020)

    // Camera
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(2.6, 2.0, 3.2)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambient)
    const key = new THREE.DirectionalLight(0xffffff, 1.4)
    key.position.set(3, 4, 3)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x8b5cf6, 0.6)
    rim.position.set(-3, -1, -3)
    scene.add(rim)

    // A subtle ground grid makes the 3D look polished
    const grid = new THREE.GridHelper(4, 12, 0x3b82f6, 0x1e3a5f)
    grid.position.y = -1.15
    scene.add(grid)

    // The object model
    const model = buildModel(shape, color)
    scene.add(model)

    // Controls: drag to rotate, wheel to zoom
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.minDistance = 1.5
    controls.maxDistance = 8
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.6

    // --- Animation loop ------------------------------------------------
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // --- Resize handling ------------------------------------------------
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const observer = new ResizeObserver(onResize)
    observer.observe(mount)

    // --- Cleanup --------------------------------------------------------
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      controls.dispose()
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
