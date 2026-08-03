/**
 * TriNetra — 3D Model Builder (v2 — Professional)
 * ------------------------------------------------
 * Builds accurate, detailed procedural 3D representations of recognized
 * objects using Three.js geometry + realistic PBR materials.
 *
 * Every object is composed of multiple parts, each with its own material
 * (plastic, glass, metal, rubber, fabric...) so the models look real —
 * not like toy blocks.
 *
 * If a shape isn't defined, buildGeneric() is used — the 3D view ALWAYS
 * shows something and never crashes.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { ModelShape } from '../types'

export type ObjectGroup = THREE.Group

/* ============================================================= */
/*  Material factory — realistic PBR materials                    */
/* ============================================================= */

interface MatOpts {
  metalness?: number
  roughness?: number
  transparent?: boolean
  opacity?: number
  emissive?: string
  emissiveIntensity?: number
  clearcoat?: number
}

function mat(color: string, opts: MatOpts = {}): THREE.MeshStandardMaterial {
  const params: THREE.MeshStandardMaterialParameters = {
    color,
    metalness: opts.metalness ?? 0.1,
    roughness: opts.roughness ?? 0.45,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  }
  if (opts.clearcoat) {
    // Clearcoat is a MeshPhysicalMaterial feature — fall back to it for glossy finishes
    return new THREE.MeshPhysicalMaterial({ ...params, clearcoat: opts.clearcoat })
  }
  return new THREE.MeshStandardMaterial(params)
}

/** The primary accent color, slightly shaded per part. */
function accentMat(base: string, opts: MatOpts = {}): THREE.MeshStandardMaterial {
  return mat(base, opts)
}

/** Dark matte material (rubber, dark plastic). */
const DARK = mat('#1f2430', { roughness: 0.85, metalness: 0.05 })
/** Black glossy (screen glass). */
const SCREEN = mat('#0b0f1a', { roughness: 0.15, metalness: 0.6, clearcoat: 1 })
/** Dark screen with a hint of blue glow. */
const SCREEN_GLOW = mat('#0e1626', { roughness: 0.2, metalness: 0.5, emissive: '#1e3a8a', emissiveIntensity: 0.35 })
/** Chrome / metal. */
const METAL = mat('#cbd5e1', { metalness: 0.95, roughness: 0.25 })
/** Tire rubber. */
const TIRE = mat('#14161c', { roughness: 0.95, metalness: 0 })
/** Glass (transparent). */
const GLASS = mat('#a5d8ff', { transparent: true, opacity: 0.35, roughness: 0.08, metalness: 0.1, clearcoat: 1 })
/** Soft light for eyes/glow. */
const GLOW = mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1, roughness: 0.4 })

/* ============================================================= */
/*  Geometry helpers                                              */
/* ============================================================= */

function addMesh(g: THREE.Group, geo: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, material)
  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  g.add(mesh)
  return mesh
}

function addBox(g: THREE.Group, w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  return addMesh(g, new THREE.BoxGeometry(w, h, d), material, x, y + h / 2, z)
}

function addRounded(g: THREE.Group, w: number, h: number, d: number, r: number, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  return addMesh(g, new RoundedBoxGeometry(w, h, d, 4, r), material, x, y + h / 2, z)
}

function addCyl(g: THREE.Group, rTop: number, rBot: number, h: number, material: THREE.Material, x = 0, y = 0, z = 0, seg = 40): THREE.Mesh {
  return addMesh(g, new THREE.CylinderGeometry(rTop, rBot, h, seg), material, x, y + h / 2, z)
}

function addSphere(g: THREE.Group, r: number, material: THREE.Material, x = 0, y = 0, z = 0, seg = 40): THREE.Mesh {
  return addMesh(g, new THREE.SphereGeometry(r, seg, seg), material, x, y, z)
}

function addCone(g: THREE.Group, r: number, h: number, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  return addMesh(g, new THREE.ConeGeometry(r, h, 32), material, x, y + h / 2, z)
}

function addTorus(g: THREE.Group, r: number, tube: number, material: THREE.Material, x = 0, y = 0, z = 0, rotY = 0): THREE.Mesh {
  const m = addMesh(g, new THREE.TorusGeometry(r, tube, 16, 48), material, x, y, z)
  m.rotation.y = rotY
  return m
}

/** Lathe — for elegant curved silhouettes (bottles, vases). */
function addLathe(g: THREE.Group, profile: [number, number][], material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const pts = profile.map(([r, yv]) => new THREE.Vector2(r, yv))
  const geo = new THREE.LatheGeometry(pts, 48)
  const m = addMesh(g, geo, material, x, y, z)
  return m
}

/** Center a group horizontally and set its base ON the y=0 plane (so the
 *  object "sits" on the ground instead of floating in mid-air). */
function centerAndScale(group: THREE.Group): void {
  const box = new THREE.Box3().setFromObject(group)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  if (maxDim > 0) {
    const scale = 1.7 / maxDim
    group.scale.multiplyScalar(scale)
  }
  // Recompute after scaling
  const scaled = new THREE.Box3().setFromObject(group)
  const center = scaled.getCenter(new THREE.Vector3())
  const minY = scaled.min.y
  group.position.x -= center.x
  group.position.z -= center.z
  group.position.y -= minY // sit base on y=0
}

/* ============================================================= */
/*  Shape builders                                                */
/* ============================================================= */

function buildBottle(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.15, clearcoat: 1 })
  const cap = mat('#2b3446', { roughness: 0.3 })
  const label = mat('#ffffff', { roughness: 0.4 })
  // Elegant water-bottle silhouette via lathe
  addLathe(g, [
    [0.0, 0], [0.42, 0.02], [0.55, 0.18], [0.55, 0.9], [0.45, 1.15], [0.24, 1.35], [0.2, 1.45], [0.2, 1.6],
  ], body)
  addCyl(g, 0.22, 0.22, 0.1, cap, 0, 1.68, 0)
  addCyl(g, 0.26, 0.26, 0.05, label, 0, 0.62, 0) // label ring
  addCyl(g, 0.26, 0.26, 0.05, label, 0, 0.5, 0)
}

function buildCup(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.25, clearcoat: 0.8 })
  const coffee = mat('#5d3a1a', { roughness: 0.2 })
  addCyl(g, 0.48, 0.34, 0.95, body, 0, 0, 0) // tapered cup
  addCyl(g, 0.42, 0.42, 0.04, coffee, 0, 0.93, 0) // drink surface
  addTorus(g, 0.48, 0.035, body, 0, 0.95, 0) // rim
  addMesh(g, new THREE.TorusGeometry(0.2, 0.07, 12, 24), body, 0.6, 0.5, 0) // handle
}

function buildBowl(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.3, clearcoat: 0.7 })
  addLathe(g, [
    [0, 0], [0.2, 0.08], [0.75, 0.3], [0.9, 0.5], [0.9, 0.58],
  ], body)
  addTorus(g, 0.9, 0.05, body, 0, 0.58, 0)
}

function buildChair(g: THREE.Group, c: string): void {
  const frame = accentMat(c, { roughness: 0.5, metalness: 0.35 })
  const cushion = mat('#7c8aa8', { roughness: 0.9 })
  // 4 splayed legs
  const legGeo = new THREE.CylinderGeometry(0.05, 0.06, 0.85, 12)
  for (const [lx, lz] of [[-0.42, 0.42], [0.42, 0.42], [-0.42, -0.42], [0.42, -0.42]]) {
    const leg = new THREE.Mesh(legGeo, frame)
    leg.position.set(lx, 0.42, lz)
    leg.rotation.x = lx < 0 ? 0.06 : -0.06
    leg.rotation.z = lz < 0 ? -0.06 : 0.06
    leg.castShadow = true
    g.add(leg)
  }
  addRounded(g, 1.0, 0.1, 0.95, 0.04, frame, 0, 0.85, 0) // seat frame
  addRounded(g, 0.86, 0.09, 0.8, 0.05, cushion, 0, 0.92, 0) // cushion
  addRounded(g, 0.9, 0.08, 0.12, 0.04, frame, 0, 1.35, -0.42) // backrest frame
  addRounded(g, 0.78, 0.7, 0.1, 0.06, cushion, 0, 1.05, -0.42) // backrest cushion
}

function buildBook(g: THREE.Group, c: string): void {
  const cover = accentMat(c, { roughness: 0.55 })
  const pages = mat('#f4f4f4', { roughness: 0.85 })
  addRounded(g, 1.35, 0.16, 1.0, 0.02, cover, 0, 0.12, 0)
  addRounded(g, 1.22, 0.12, 0.92, 0.02, pages, 0, 0.12, 0.04)
  addBox(g, 0.1, 0.17, 1.02, mat('#c9a227', { metalness: 0.7, roughness: 0.4 }), -0.72, 0.12, 0) // spine
}

function buildPhone(g: THREE.Group, c: string): void {
  const frame = accentMat(c, { metalness: 0.75, roughness: 0.25 })
  const back = mat('#20232e', { roughness: 0.35 })
  addRounded(g, 0.74, 1.5, 0.09, 0.08, frame, 0, 0.02, 0) // frame
  addRounded(g, 0.66, 1.36, 0.06, 0.05, back, 0, 0.04, 0.03) // back
  addRounded(g, 0.62, 1.3, 0.02, 0.03, SCREEN_GLOW, 0, 0.04, 0.075) // screen
  addRounded(g, 0.14, 0.02, 0.02, 0.01, GLOW, 0, 0.8, 0.08) // camera lens
  addBox(g, 0.3, 0.03, 0.02, GLOW, 0, -0.66, 0.08) // speaker
}

function buildLaptop(g: THREE.Group, c: string): void {
  const body = accentMat(c, { metalness: 0.6, roughness: 0.3 })
  // Base
  addRounded(g, 1.55, 0.08, 1.05, 0.03, body, 0, 0.02, 0)
  addBox(g, 1.42, 0.02, 0.92, DARK, 0, 0.09, 0) // keyboard area
  // Screen (tilted back)
  const screen = new THREE.Group()
  const sFrame = addRounded(screen, 0.08, 1.05, 0.06, 0.02, body, 0, 0.55, -0.02)
  const sPanel = addRounded(screen, 0.06, 0.95, 0.03, 0.015, SCREEN, 0, 0.55, 0.02)
  sFrame.rotation.x = -0.25
  sPanel.rotation.x = -0.25
  screen.position.set(0, 0.1, -0.3)
  g.add(screen)
}

function buildRemote(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.35 })
  const btn = mat('#2b3446', { roughness: 0.5 })
  addRounded(g, 0.55, 1.35, 0.16, 0.07, body, 0, 0, 0)
  addRounded(g, 0.3, 0.3, 0.02, 0.03, SCREEN, 0, 1.05, 0.09)
  for (let r = 0; r < 4; r++) {
    for (let cI = 0; cI < 2; cI++) {
      addRounded(g, 0.14, 0.09, 0.03, 0.02, btn, cI === 0 ? -0.13 : 0.13, 0.62 - r * 0.16, 0.09)
    }
  }
  addSphere(g, 0.05, mat('#ff5a5a', { emissive: '#ff3b3b', emissiveIntensity: 0.5 }), 0, 1.25, 0.09) // IR light
}

function buildClock(g: THREE.Group, c: string): void {
  const face = accentMat(c, { roughness: 0.3, clearcoat: 0.5 })
  const ring = METAL
  addCyl(g, 0.72, 0.72, 0.12, face, 0, 0, 0)
  addCyl(g, 0.78, 0.78, 0.06, ring, 0, 0, 0)
  addCyl(g, 0.64, 0.64, 0.02, mat('#f8fafc', { roughness: 0.1 }), 0, 0.07, 0) // clock face
  addBox(g, 0.05, 0.5, 0.02, DARK, 0, 0.22, 0.08) // hour hand
  addBox(g, 0.03, 0.75, 0.02, DARK, 0, -0.05, 0.08) // minute hand
  addSphere(g, 0.05, GLOW, 0, 0.02, 0.08) // center
}

function buildScissors(g: THREE.Group, c: string): void {
  const metal = METAL
  const handle = mat(c, { roughness: 0.3 })
  const bladeGeo = new THREE.BoxGeometry(0.05, 0.85, 0.02)
  for (const [side, rot] of [[-1, 0.4], [1, -0.4]]) {
    const b = new THREE.Mesh(bladeGeo, metal)
    b.rotation.z = rot
    b.position.set(side * 0.09, 0.3, 0)
    b.castShadow = true
    g.add(b)
  }
  for (const side of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.07, 12, 28), handle)
    h.rotation.y = Math.PI / 2
    h.position.set(side * 0.2, -0.45, 0)
    h.castShadow = true
    g.add(h)
  }
  const pivot = addSphere(g, 0.06, METAL, 0, 0.08, 0)
  pivot.scale.z = 0.4
}

function buildUmbrella(g: THREE.Group, c: string): void {
  const canopy = accentMat(c, { roughness: 0.5 })
  const pole = METAL
  // Canopy via lathe (dome)
  addLathe(g, [
    [0, 1.35], [0.25, 1.32], [0.5, 1.2], [0.75, 1.0], [0.95, 0.75], [1.1, 0.45],
  ], canopy)
  addCyl(g, 0.03, 0.03, 1.5, pole, 0, -0.7, 0)
  addCyl(g, 0.05, 0.03, 0.12, pole, 0, 1.45, 0) // tip
}

function buildBackpack(g: THREE.Group, c: string): void {
  const fabric = accentMat(c, { roughness: 0.85 })
  addRounded(g, 0.85, 1.05, 0.45, 0.12, fabric, 0, 0, 0)
  addRounded(g, 0.4, 0.25, 0.2, 0.06, mat('#e2e8f0', { roughness: 0.5 }), 0, 0.75, 0.25) // pocket
  for (const side of [-1, 1]) {
    addMesh(g, new THREE.TorusGeometry(0.14, 0.05, 8, 16), mat('#2b3446', { roughness: 0.7 }), side * 0.35, 0.85, 0.28)
  }
}

function buildBanana(g: THREE.Group, c: string): void {
  const peel = accentMat(c, { roughness: 0.35, clearcoat: 0.4 })
  const tip = mat('#a16207', { roughness: 0.4 })
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.1, -0.15, 0),
    new THREE.Vector3(-0.5, 0.3, 0),
    new THREE.Vector3(0.1, 0.45, 0),
    new THREE.Vector3(0.7, 0.25, 0),
    new THREE.Vector3(1.15, -0.2, 0),
  ])
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.22, 14, false), peel)
  tube.castShadow = true
  tube.rotation.y = 0.3
  g.add(tube)
  addCyl(g, 0.05, 0.1, 0.35, tip, -1.15, 0.1, 0, 12)
}

function buildApple(g: THREE.Group, c: string): void {
  const fruit = accentMat(c, { roughness: 0.25, clearcoat: 0.6 })
  const fruitG = addSphere(g, 0.78, fruit, 0, 0.35, 0, 48)
  fruitG.scale.set(1, 1.02, 1)
  // dimple
  const dimple = addMesh(g, new THREE.SphereGeometry(0.08, 16, 16), accentMat(c, { roughness: 0.3 }), 0, 1.12, 0)
  dimple.scale.set(1, 0.5, 1)
  addCyl(g, 0.04, 0.05, 0.25, mat('#6b4a2b', { roughness: 0.8 }), 0, 1.3, 0, 10)
  // leaf
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat('#3f9e4d', { roughness: 0.6 }))
  leaf.position.set(0.18, 1.42, 0)
  leaf.scale.set(1.6, 0.3, 0.5)
  leaf.rotation.z = -0.4
  leaf.castShadow = true
  g.add(leaf)
}

function buildOrange(g: THREE.Group, c: string): void {
  const fruit = accentMat(c, { roughness: 0.35, clearcoat: 0.4 })
  const fruitMesh = addSphere(g, 0.78, fruit, 0, 0.3, 0, 48)
  fruitMesh.scale.set(1, 0.95, 1)
  addSphere(g, 0.05, mat('#7a4a1f', { roughness: 0.8 }), 0.1, 1.08, 0)
}

function buildTv(g: THREE.Group, c: string): void {
  const bezel = accentMat(c, { roughness: 0.35, metalness: 0.4 })
  const stand = DARK
  addRounded(g, 2.3, 1.35, 0.08, 0.03, bezel, 0, 0.5, 0)
  addRounded(g, 2.12, 1.18, 0.02, 0.02, SCREEN_GLOW, 0, 0.5, 0.05) // screen
  addRounded(g, 0.5, 0.06, 0.35, 0.02, stand, 0, -0.1, -0.2)
  addRounded(g, 0.35, 0.4, 0.35, 0.03, stand, 0, -0.3, -0.2)
}

function buildKeyboard(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.3 })
  const key = mat('#232a3a', { roughness: 0.5 })
  addRounded(g, 1.85, 0.09, 0.68, 0.03, body, 0, 0, 0)
  for (let r = 0; r < 4; r++) {
    for (let col = -5; col <= 5; col++) {
      addRounded(g, 0.13, 0.03, 0.11, 0.01, key, col * 0.16, 0.06, (r - 1.5) * 0.15)
    }
  }
}

function buildMouse(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.25, clearcoat: 0.6 })
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), body)
  top.position.set(0, 0.28, 0)
  top.scale.set(0.8, 1.05, 1.3)
  top.castShadow = true
  g.add(top)
  addRounded(g, 0.8, 0.1, 1.25, 0.05, body, 0, 0, 0)
  addBox(g, 0.02, 0.18, 0.3, DARK, 0, 0.35, 0) // scroll wheel
}

function buildPottedPlant(g: THREE.Group, c: string): void {
  const pot = accentMat(c, { roughness: 0.4, clearcoat: 0.3 })
  const leaf = mat('#2f9e44', { roughness: 0.6 })
  addCyl(g, 0.5, 0.36, 0.6, pot, 0, 0, 0)
  addCyl(g, 0.52, 0.5, 0.05, mat('#8a6a3a', { roughness: 0.9 }), 0, 0.62, 0) // soil
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), leaf)
    l.position.set(Math.cos(ang) * 0.4, 0.95 + (i % 3) * 0.25, Math.sin(ang) * 0.4)
    l.scale.set(1.2, 1.8, 0.6)
    l.rotation.x = Math.cos(ang) * 0.3
    l.rotation.z = -Math.sin(ang) * 0.3
    l.castShadow = true
    g.add(l)
  }
}

function buildCar(g: THREE.Group, c: string): void {
  const body = accentMat(c, { clearcoat: 1, roughness: 0.1 })
  const glass = GLASS
  const lightMat = mat('#fde047', { emissive: '#fde047', emissiveIntensity: 0.8 })
  addRounded(g, 2.2, 0.55, 1.05, 0.12, body, 0, 0.28, 0) // chassis
  addRounded(g, 1.15, 0.4, 0.95, 0.1, body, 0.15, 0.7, 0) // cabin
  addRounded(g, 1.0, 0.26, 0.8, 0.08, glass, 0.12, 0.82, 0) // windows
  addRounded(g, 0.18, 0.12, 0.1, 0.04, lightMat, -1.12, 0.42, 0.35) // headlight
  addRounded(g, 0.18, 0.12, 0.1, 0.04, lightMat, -1.12, 0.42, -0.35)
  addRounded(g, 0.14, 0.1, 0.1, 0.03, mat('#f87171', { emissive: '#ef4444', emissiveIntensity: 0.6 }), 1.12, 0.42, 0.35) // taillight
  addRounded(g, 0.14, 0.1, 0.1, 0.03, mat('#f87171', { emissive: '#ef4444', emissiveIntensity: 0.6 }), 1.12, 0.42, -0.35)
  // wheels
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 24)
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.26, 16)
  for (const [wx, wz] of [[-0.7, 0.55], [-0.7, -0.55], [0.7, 0.55], [0.7, -0.55]]) {
    const w = new THREE.Mesh(wheelGeo, TIRE)
    w.rotation.z = Math.PI / 2
    w.position.set(wx, 0.34, wz)
    w.castShadow = true
    g.add(w)
    const rim = new THREE.Mesh(rimGeo, METAL)
    rim.rotation.z = Math.PI / 2
    rim.position.set(wx, 0.34, wz)
    g.add(rim)
  }
}

function buildBicycle(g: THREE.Group, c: string): void {
  const frame = accentMat(c, { metalness: 0.6, roughness: 0.3 })
  const tire = TIRE
  const spoke = METAL
  for (const [wx, wz] of [[-0.55, 0], [0.55, 0]]) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 12, 40), tire)
    t.position.set(wx, 0.5, wz)
    t.castShadow = true
    g.add(t)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.02, 8, 32), spoke)
    rim.position.set(wx, 0.5, wz)
    g.add(rim)
  }
  // frame tubes (triangles)
  const tubeGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.05, 8)
  const t1 = new THREE.Mesh(tubeGeo, frame); t1.position.set(-0.15, 0.85, 0); t1.rotation.z = 0.5; g.add(t1)
  const t2 = new THREE.Mesh(tubeGeo, frame); t2.position.set(0.35, 0.9, 0); t2.rotation.z = -0.35; g.add(t2)
  const t3 = new THREE.Mesh(tubeGeo, frame); t3.position.set(0.15, 0.45, 0); t3.rotation.z = 0.75; g.add(t3)
  addCyl(g, 0.04, 0.04, 0.6, frame, 0.45, 1.2, 0, 8) // handlebar post
  addCyl(g, 0.04, 0.04, 0.4, frame, -0.3, 1.05, 0, 8) // seat post
  addRounded(g, 0.3, 0.05, 0.08, 0.02, DARK, -0.3, 1.28, 0) // seat
}

function buildDog(g: THREE.Group, c: string): void {
  const fur = accentMat(c, { roughness: 0.85 })
  const dark = mat('#3a2e2a', { roughness: 0.7 })
  // Body
  const body = addMesh(g, new THREE.SphereGeometry(0.6, 32, 24), fur, 0, 0.6, 0)
  body.scale.set(1.15, 0.85, 0.8)
  // Legs
  for (const [lx, lz] of [[-0.4, 0.32], [0.4, 0.32], [-0.4, -0.32], [0.4, -0.32]]) {
    const leg = addMesh(g, new THREE.CylinderGeometry(0.14, 0.16, 0.55, 16), fur, lx, 0.28, lz)
    leg.scale.x = 0.7
  }
  // Head
  const head = addMesh(g, new THREE.SphereGeometry(0.42, 32, 24), fur, 0.85, 0.95, 0)
  head.scale.set(1.05, 0.95, 0.9)
  // Snout
  const snout = addMesh(g, new THREE.SphereGeometry(0.24, 24, 16), fur, 1.2, 0.85, 0)
  snout.scale.set(1.2, 0.8, 0.85)
  addSphere(g, 0.08, dark, 1.32, 0.82, 0) // nose
  // Ears
  for (const side of [-1, 1]) {
    const ear = addMesh(g, new THREE.SphereGeometry(0.18, 16, 12), dark, 0.7, 1.3, side * 0.35)
    ear.scale.set(0.7, 1.4, 0.5)
    ear.rotation.z = side * -0.35
  }
  // Eyes
  addSphere(g, 0.035, GLOW, 0.98, 1.05, 0.2)
  addSphere(g, 0.035, GLOW, 0.98, 1.05, -0.2)
  // Tail
  const tail = addMesh(g, new THREE.CylinderGeometry(0.08, 0.12, 0.6, 12), fur, -0.85, 0.95, 0)
  tail.rotation.x = 0.9
  tail.rotation.z = 0.3
  tail.position.z = -0.1
}

function buildCat(g: THREE.Group, c: string): void {
  const fur = accentMat(c, { roughness: 0.9 })
  const body = addMesh(g, new THREE.SphereGeometry(0.55, 32, 24), fur, 0, 0.55, 0)
  body.scale.set(1.05, 0.9, 0.75)
  for (const [lx, lz] of [[-0.3, 0.28], [0.3, 0.28], [-0.3, -0.28], [0.3, -0.28]]) {
    const leg = addMesh(g, new THREE.CylinderGeometry(0.11, 0.13, 0.5, 14), fur, lx, 0.25, lz)
    leg.scale.x = 0.8
  }
  const head = addMesh(g, new THREE.SphereGeometry(0.38, 32, 24), fur, 0.7, 0.95, 0)
  head.scale.set(1.0, 0.95, 0.9)
  // Ears (cones)
  for (const side of [-1, 1]) {
    addCone(g, 0.12, 0.22, fur, 0.58, 1.38, side * 0.22)
  }
  // Inner ear
  for (const side of [-1, 1]) {
    addCone(g, 0.06, 0.12, mat('#f9a8d4', { roughness: 0.6 }), 0.58, 1.34, side * 0.22)
  }
  // Eyes
  addSphere(g, 0.045, mat('#22d3ee', { emissive: '#22d3ee', emissiveIntensity: 0.8 }), 0.82, 1.02, 0.18)
  addSphere(g, 0.045, mat('#22d3ee', { emissive: '#22d3ee', emissiveIntensity: 0.8 }), 0.82, 1.02, -0.18)
  addSphere(g, 0.05, mat('#f472b6', { roughness: 0.5 }), 0.98, 0.9, 0) // nose
  // Whiskers
  for (const side of [-1, 1]) {
    addBox(g, 0.3, 0.01, 0.01, mat('#e2e8f0', { roughness: 0.5 }), 1.0, 0.88, side * 0.28)
    addBox(g, 0.3, 0.01, 0.01, mat('#e2e8f0', { roughness: 0.5 }), 1.0, 0.78, side * 0.3)
  }
  // Tail — elegant S-curve
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.6, 0.3, 0),
    new THREE.Vector3(-1.1, 0.6, 0),
    new THREE.Vector3(-1.3, 1.1, 0),
    new THREE.Vector3(-1.1, 1.4, 0.2),
  ])
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 20, 0.07, 10, false), fur)
  tail.castShadow = true
  g.add(tail)
}

function buildBird(g: THREE.Group, c: string): void {
  const feather = accentMat(c, { roughness: 0.7 })
  const body = addMesh(g, new THREE.SphereGeometry(0.45, 32, 24), feather, 0, 0.5, 0)
  body.scale.set(1.0, 0.9, 1.1)
  addMesh(g, new THREE.SphereGeometry(0.28, 24, 18), feather, 0, 0.95, 0.5)
  // beak
  addCone(g, 0.08, 0.25, mat('#f59e0b', { roughness: 0.5 }), 0.08, 0.95, 0.85)
  // wings
  for (const side of [-1, 1]) {
    const wing = addMesh(g, new THREE.SphereGeometry(0.3, 20, 14), feather, side * 0.45, 0.6, -0.15)
    wing.scale.set(0.35, 0.15, 1.3)
  }
  // tail fan
  const tail = addMesh(g, new THREE.SphereGeometry(0.25, 16, 12), feather, 0, 0.45, -0.7)
  tail.scale.set(1.0, 0.4, 0.3)
  // eye
  addSphere(g, 0.035, GLOW, 0.12, 1.02, 0.62)
  // legs
  for (const side of [-1, 1]) {
    addCyl(g, 0.02, 0.02, 0.25, mat('#f59e0b', { roughness: 0.5 }), side * 0.12, -0.12, 0.15, 8)
  }
}

function buildPerson(g: THREE.Group, c: string): void {
  const skin = mat('#d9a066', { roughness: 0.6 })
  const shirt = accentMat(c, { roughness: 0.8 })
  const pants = mat('#2b3446', { roughness: 0.85 })
  // torso
  addRounded(g, 0.55, 0.95, 0.32, 0.1, shirt, 0, 0.75, 0)
  // head
  addMesh(g, new THREE.SphereGeometry(0.3, 32, 24), skin, 0, 1.7, 0)
  // hair
  const hair = addMesh(g, new THREE.SphereGeometry(0.31, 24, 16), mat('#2b2118', { roughness: 0.9 }), 0, 1.82, -0.03)
  hair.scale.set(1, 0.75, 1)
  // eyes
  addSphere(g, 0.03, GLOW, 0.11, 1.72, 0.22)
  addSphere(g, 0.03, GLOW, -0.11, 1.72, 0.22)
  // arms
  addRounded(g, 0.14, 0.75, 0.14, 0.06, shirt, 0.42, 0.95, 0)
  addRounded(g, 0.14, 0.75, 0.14, 0.06, shirt, -0.42, 0.95, 0)
  // legs
  addRounded(g, 0.2, 0.8, 0.2, 0.07, pants, 0.16, -0.25, 0)
  addRounded(g, 0.2, 0.8, 0.2, 0.07, pants, -0.16, -0.25, 0)
  // shoes
  addRounded(g, 0.24, 0.12, 0.36, 0.05, mat('#1f2937', { roughness: 0.7 }), 0.16, -0.6, 0.05)
  addRounded(g, 0.24, 0.12, 0.36, 0.05, mat('#1f2937', { roughness: 0.7 }), -0.16, -0.6, 0.05)
}

function buildFrisbee(g: THREE.Group, c: string): void {
  const body = accentMat(c, { roughness: 0.35, clearcoat: 0.8 })
  addCyl(g, 0.95, 0.75, 0.09, body, 0, 0.08, 0)
  addCyl(g, 0.6, 0.55, 0.04, body, 0, 0.16, 0)
  addTorus(g, 0.85, 0.05, body, 0, 0.13, 0)
}

function buildBall(g: THREE.Group, c: string): void {
  const ballMat = accentMat(c, { roughness: 0.2, clearcoat: 0.9 })
  addSphere(g, 0.8, ballMat, 0, 0, 0, 48)
}

function buildKite(g: THREE.Group, c: string): void {
  const paper = accentMat(c, { roughness: 0.7 })
  const shape = new THREE.Shape()
  shape.moveTo(0, 1)
  shape.lineTo(0.65, 0.2)
  shape.lineTo(0.4, -0.7)
  shape.lineTo(-0.4, -0.7)
  shape.lineTo(-0.65, 0.2)
  shape.closePath()
  const geo = new THREE.ShapeGeometry(shape)
  const mesh = addMesh(g, geo, paper, 0, 0, 0)
  mesh.rotation.y = 0.35
  mesh.rotation.x = -0.1
  // tail
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.7, 0),
    new THREE.Vector3(0.2, -1.2, 0.1),
    new THREE.Vector3(-0.1, -1.6, 0),
  ])
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 0.03, 8, false), accentMat(c, { roughness: 0.7 }))
  tail.rotation.y = 0.35
  g.add(tail)
}

function buildVase(g: THREE.Group, c: string): void {
  const ceramic = accentMat(c, { roughness: 0.15, clearcoat: 1 })
  addLathe(g, [
    [0.05, 0], [0.3, 0.05], [0.42, 0.25], [0.4, 0.5], [0.32, 0.7], [0.28, 0.85], [0.3, 0.95], [0.34, 1.05], [0.3, 1.08],
  ], ceramic)
}

function buildToothbrush(g: THREE.Group, c: string): void {
  const handle = accentMat(c, { roughness: 0.35, clearcoat: 0.6 })
  const bristles = mat('#f1f5f9', { roughness: 0.7 })
  addRounded(g, 0.16, 0.1, 0.55, 0.04, handle, 0, 0.9, 0)
  addRounded(g, 0.2, 0.04, 0.4, 0.02, bristles, 0, 0.97, 0)
  addRounded(g, 0.12, 0.1, 0.85, 0.05, handle, 0, 0.45, 0)
  addRounded(g, 0.1, 0.08, 0.3, 0.04, handle, 0, 0.05, 0)
}

function buildTeddy(g: THREE.Group, c: string): void {
  const fur = accentMat(c, { roughness: 0.9 })
  const muzzle = mat('#f3e8d2', { roughness: 0.8 })
  // body
  addMesh(g, new THREE.SphereGeometry(0.55, 32, 24), fur, 0, 0.55, 0).scale.set(1, 1.1, 0.85)
  // head
  addMesh(g, new THREE.SphereGeometry(0.42, 32, 24), fur, 0, 1.35, 0).scale.set(1, 0.95, 0.95)
  // muzzle
  addMesh(g, new THREE.SphereGeometry(0.22, 24, 16), muzzle, 0, 1.3, 0.32).scale.set(1, 0.8, 0.7)
  // ears
  addMesh(g, new THREE.SphereGeometry(0.16, 20, 14), fur, 0.35, 1.75, 0).scale.set(1, 1, 0.5)
  addMesh(g, new THREE.SphereGeometry(0.16, 20, 14), fur, -0.35, 1.75, 0).scale.set(1, 1, 0.5)
  // eyes
  addSphere(g, 0.05, DARK, 0.16, 1.42, 0.3)
  addSphere(g, 0.05, DARK, -0.16, 1.42, 0.3)
  // nose
  addSphere(g, 0.06, DARK, 0, 1.3, 0.5)
  // arms
  addMesh(g, new THREE.SphereGeometry(0.2, 20, 14), fur, 0.6, 0.85, 0).scale.set(0.6, 1.4, 0.7)
  addMesh(g, new THREE.SphereGeometry(0.2, 20, 14), fur, -0.6, 0.85, 0).scale.set(0.6, 1.4, 0.7)
  // legs
  addMesh(g, new THREE.SphereGeometry(0.24, 20, 14), fur, 0.28, -0.05, 0).scale.set(0.7, 0.9, 1.1)
  addMesh(g, new THREE.SphereGeometry(0.24, 20, 14), fur, -0.28, -0.05, 0).scale.set(0.7, 0.9, 1.1)
}

function buildCouch(g: THREE.Group, c: string): void {
  const fabric = accentMat(c, { roughness: 0.95 })
  const cushion = mat('#8b9bb8', { roughness: 0.95 })
  addRounded(g, 2.1, 0.4, 0.85, 0.1, fabric, 0, 0.3, 0) // base
  addRounded(g, 2.1, 0.75, 0.2, 0.08, fabric, 0, 0.85, -0.32) // back
  addRounded(g, 0.28, 0.75, 0.85, 0.09, fabric, -0.96, 0.6, 0) // armrest L
  addRounded(g, 0.28, 0.75, 0.85, 0.09, fabric, 0.96, 0.6, 0) // armrest R
  addRounded(g, 1.85, 0.12, 0.55, 0.05, cushion, 0, 0.5, 0.05) // seat cushion
  for (const side of [-1, 1]) {
    addRounded(g, 0.15, 0.15, 0.15, 0.04, DARK, side * 0.85, 0, 0.3)
    addRounded(g, 0.15, 0.15, 0.15, 0.04, DARK, side * 0.85, 0, -0.3)
  }
}

function buildBed(g: THREE.Group, c: string): void {
  const frame = accentMat(c, { roughness: 0.5 })
  const mattress = mat('#e8ecf4', { roughness: 0.95 })
  const pillow = mat('#f8fafc', { roughness: 0.95 })
  addRounded(g, 2.2, 0.2, 1.45, 0.05, frame, 0, 0.15, 0)
  addRounded(g, 2.1, 0.3, 1.35, 0.08, mattress, 0, 0.4, 0)
  addRounded(g, 0.85, 0.16, 0.4, 0.07, pillow, 0, 0.62, 0.35)
  addRounded(g, 2.25, 0.35, 1.5, 0.06, frame, 0, -0.05, 0) // base frame
  // headboard
  addRounded(g, 2.25, 0.55, 0.15, 0.05, frame, 0, 0.65, -0.7)
}

function buildTable(g: THREE.Group, c: string): void {
  const top = accentMat(c, { roughness: 0.3, clearcoat: 0.6 })
  const leg = mat('#4a5468', { metalness: 0.6, roughness: 0.35 })
  addRounded(g, 1.6, 0.12, 1.0, 0.04, top, 0, 0.75, 0)
  for (const [lx, lz] of [[-0.68, -0.4], [0.68, -0.4], [-0.68, 0.4], [0.68, 0.4]]) {
    const l = addMesh(g, new THREE.CylinderGeometry(0.07, 0.07, 0.75, 12), leg, lx, 0.375, lz)
    l.scale.x = 0.6
  }
}

function buildSuitcase(g: THREE.Group, c: string): void {
  const shell = accentMat(c, { roughness: 0.25, clearcoat: 0.8 })
  addRounded(g, 1.55, 1.0, 0.55, 0.12, shell, 0, 0, 0)
  addRounded(g, 1.6, 0.12, 0.6, 0.05, shell, 0, 0.55, 0) // top rim
  addMesh(g, new THREE.TorusGeometry(0.22, 0.04, 8, 20), DARK, 0, 1.08, 0.1).rotation.x = Math.PI / 2
  // wheels
  for (const [wx, wz] of [[-0.65, 0.3], [0.65, 0.3], [-0.65, -0.3], [0.65, -0.3]]) {
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), TIRE)
    w.position.set(wx, -0.08, wz)
    g.add(w)
  }
}

function buildHandbag(g: THREE.Group, c: string): void {
  const leather = accentMat(c, { roughness: 0.4, clearcoat: 0.5 })
  const hardware = METAL
  addRounded(g, 1.0, 0.7, 0.4, 0.15, leather, 0, 0, 0)
  addRounded(g, 0.98, 0.12, 0.38, 0.04, leather, 0, 0.72, 0) // top flap
  // handle
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 12, 24), hardware)
  handle.position.set(0, 0.85, 0.1)
  handle.rotation.x = Math.PI / 2
  handle.scale.y = 0.4
  g.add(handle)
  // clasp
  addRounded(g, 0.1, 0.08, 0.05, 0.02, hardware, 0, 0.7, 0.22)
}

function buildGeneric(g: THREE.Group, c: string): void {
  const core = accentMat(c, { roughness: 0.35, clearcoat: 0.5 })
  addMesh(g, new THREE.SphereGeometry(0.7, 32, 24), core, 0, 0.6, 0)
  addMesh(g, new THREE.SphereGeometry(0.3, 20, 14), core, 0.5, 1.5, 0)
}

/* ============================================================= */
/*  Main entry                                                     */
/* ============================================================= */

export function buildModel(shape: ModelShape, color: string): ObjectGroup {
  const group = new THREE.Group()

  switch (shape) {
    case 'bottle': buildBottle(group, color); break
    case 'cup': buildCup(group, color); break
    case 'bowl': buildBowl(group, color); break
    case 'chair': buildChair(group, color); break
    case 'book': buildBook(group, color); break
    case 'phone': buildPhone(group, color); break
    case 'laptop': buildLaptop(group, color); break
    case 'remote': buildRemote(group, color); break
    case 'clock': buildClock(group, color); break
    case 'scissors': buildScissors(group, color); break
    case 'umbrella': buildUmbrella(group, color); break
    case 'backpack': buildBackpack(group, color); break
    case 'banana': buildBanana(group, color); break
    case 'apple': buildApple(group, color); break
    case 'orange': buildOrange(group, color); break
    case 'tv': buildTv(group, color); break
    case 'keyboard': buildKeyboard(group, color); break
    case 'mouse': buildMouse(group, color); break
    case 'potted-plant': buildPottedPlant(group, color); break
    case 'car': buildCar(group, color); break
    case 'bicycle': buildBicycle(group, color); break
    case 'dog': buildDog(group, color); break
    case 'cat': buildCat(group, color); break
    case 'bird': buildBird(group, color); break
    case 'person': buildPerson(group, color); break
    case 'frisbee': buildFrisbee(group, color); break
    case 'ball': buildBall(group, color); break
    case 'kite': buildKite(group, color); break
    case 'vase': buildVase(group, color); break
    case 'toothbrush': buildToothbrush(group, color); break
    case 'teddy': buildTeddy(group, color); break
    case 'couch': buildCouch(group, color); break
    case 'bed': buildBed(group, color); break
    case 'table': buildTable(group, color); break
    case 'suitcase': buildSuitcase(group, color); break
    case 'handbag': buildHandbag(group, color); break
    default: buildGeneric(group, color)
  }

  centerAndScale(group)
  return group
}
