/**
 * TriNetra — 3D Model Builder
 * ---------------------------
 * Builds a procedural 3D representation of the recognized object using
 * Three.js primitive shapes (boxes, cylinders, spheres...).
 *
 * Each ModelShape gets its own build function. If a shape isn't defined,
 * buildGeneric() is used — so the 3D view ALWAYS shows something.
 */
import * as THREE from 'three'
import type { ModelShape } from '../types'

/** Group of Three.js meshes that represent one object. */
export type ObjectGroup = THREE.Group

/**
 * Build a 3D model for the given shape, colored with the accent color.
 * The model is centered at the origin and scaled to a comfortable size.
 */
export function buildModel(shape: ModelShape, color: string): ObjectGroup {
  const group = new THREE.Group()
  const builders: Record<ModelShape, (g: THREE.Group) => void> = {
    bottle: buildBottle,
    cup: buildCup,
    bowl: buildBowl,
    chair: buildChair,
    book: buildBook,
    phone: buildPhone,
    laptop: buildLaptop,
    remote: buildRemote,
    clock: buildClock,
    scissors: buildScissors,
    umbrella: buildUmbrella,
    backpack: buildBackpack,
    banana: buildBanana,
    apple: buildApple,
    orange: buildOrange,
    tv: buildTv,
    keyboard: buildKeyboard,
    mouse: buildMouse,
    'potted-plant': buildPottedPlant,
    car: buildCar,
    bicycle: buildBicycle,
    dog: buildDog,
    cat: buildCat,
    bird: buildBird,
    person: buildPerson,
    frisbee: buildFrisbee,
    ball: buildBall,
    kite: buildKite,
    vase: buildVase,
    toothbrush: buildToothbrush,
    teddy: buildTeddy,
    couch: buildCouch,
    bed: buildBed,
    table: buildTable,
    suitcase: buildSuitcase,
    handbag: buildHandbag,
    generic: buildGeneric,
  }

  const builder = builders[shape] ?? buildGeneric
  builder(group)
  applyColor(group, color)
  centerAndScale(group)
  return group
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Recursively tint all meshes in a group. */
function applyColor(group: THREE.Group, color: string): void {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.45,
    metalness: 0.1,
  })
  group.traverse((obj: THREE.Object3D) => {
    if (obj instanceof THREE.Mesh) {
      obj.material = material
    }
  })
}

/** Center the group at origin and scale it to a nice preview size. */
function centerAndScale(group: THREE.Group): void {
  const box = new THREE.Box3().setFromObject(group)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  if (maxDim > 0) {
    const scale = 1.6 / maxDim
    group.scale.multiplyScalar(scale)
  }
  const center = box.getCenter(new THREE.Vector3())
  group.position.sub(center)
}

/** Add a basic box mesh with origin at its bottom center. */
function addBox(
  g: THREE.Group,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
): void {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d))
  mesh.position.set(x, y + h / 2, z)
  g.add(mesh)
}

/** Add a cylinder (can have different top/bottom radius, e.g. cone). */
function addCylinder(
  g: THREE.Group,
  radiusTop: number,
  radiusBottom: number,
  h: number,
  x: number,
  y: number,
  z: number,
  segments = 24,
): void {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, h, segments)
  const mesh = new THREE.Mesh(geo)
  mesh.position.set(x, y + h / 2, z)
  g.add(mesh)
}

/** Add a sphere. */
function addSphere(
  g: THREE.Group,
  radius: number,
  x: number,
  y: number,
  z: number,
  segments = 24,
): void {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, segments, segments))
  mesh.position.set(x, y, z)
  g.add(mesh)
}

/** Add a torus (donut ring), rotated flat. */
function addTorus(g: THREE.Group, radius: number, tube: number, x: number, y: number, z: number): void {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 32))
  mesh.position.set(x, y, z)
  g.add(mesh)
}

/* ------------------------------------------------------------------ */
/*  Shape builders — each creates a recognizable object silhouette     */
/* ------------------------------------------------------------------ */

function buildBottle(g: THREE.Group): void {
  addCylinder(g, 0.55, 0.55, 1.6, 0, 0, 0) // body
  addCylinder(g, 0.2, 0.35, 0.35, 0, 1.6, 0) // neck
  addCylinder(g, 0.25, 0.25, 0.1, 0, 1.95, 0) // cap
}

function buildCup(g: THREE.Group): void {
  addCylinder(g, 0.45, 0.35, 0.9, 0, 0, 0) // body
  addTorus(g, 0.45, 0.05, 0, 0.9, 0) // rim
  addBox(g, 0.5, 0.12, 0.2, 0.62, 0.45, 0) // handle
}

function buildBowl(g: THREE.Group): void {
  addCylinder(g, 0.9, 0.35, 0.55, 0, 0, 0) // bowl body
  addTorus(g, 0.9, 0.06, 0, 0.55, 0) // rim
}

function buildChair(g: THREE.Group): void {
  addBox(g, 1, 0.12, 1, 0, 0, 0) // seat
  addBox(g, 1, 1, 0.12, 0, 1, -0.44) // backrest
  addBox(g, 0.1, 0.5, 0.1, -0.45, -0.5, 0.45) // leg 1
  addBox(g, 0.1, 0.5, 0.1, 0.45, -0.5, 0.45) // leg 2
  addBox(g, 0.1, 0.5, 0.1, -0.45, -0.5, -0.45) // leg 3
  addBox(g, 0.1, 0.5, 0.1, 0.45, -0.5, -0.45) // leg 4
}

function buildBook(g: THREE.Group): void {
  addBox(g, 1.4, 0.22, 1.05, 0, 0, 0) // book body
  addBox(g, 0.08, 0.22, 1.05, -0.74, 0, 0) // spine
}

function buildPhone(g: THREE.Group): void {
  addBox(g, 0.7, 1.45, 0.1, 0, 0, 0) // body
  addBox(g, 0.62, 1.35, 0.02, 0, 0.05, 0.07) // screen
}

function buildLaptop(g: THREE.Group): void {
  addBox(g, 1.6, 0.1, 1.05, 0, 0, 0) // base
  addBox(g, 0.08, 1.05, 1.0, 0, 0.57, 0) // screen (thin, tilted visually)
}

function buildRemote(g: THREE.Group): void {
  addBox(g, 0.55, 1.3, 0.18, 0, 0, 0) // body
  addBox(g, 0.3, 0.3, 0.05, 0, 1.05, 0.12) // buttons area
}

function buildClock(g: THREE.Group): void {
  addCylinder(g, 0.75, 0.75, 0.15, 0, 0, 0) // face
  addBox(g, 0.06, 0.6, 0.03, 0, 0.1, 0.1) // hour hand
  addBox(g, 0.03, 0.85, 0.03, 0, -0.15, 0.1) // minute hand
}

function buildScissors(g: THREE.Group): void {
  // two crossed blades + handles
  const bladeGeo = new THREE.BoxGeometry(0.06, 0.9, 0.12)
  const b1 = new THREE.Mesh(bladeGeo)
  b1.rotation.z = 0.35
  b1.position.set(-0.08, 0.25, 0)
  const b2 = new THREE.Mesh(bladeGeo)
  b2.rotation.z = -0.35
  b2.position.set(0.08, 0.25, 0)
  const h1 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 10, 20))
  h1.rotation.y = Math.PI / 2
  h1.position.set(-0.2, -0.5, 0)
  const h2 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 10, 20))
  h2.rotation.y = Math.PI / 2
  h2.position.set(0.2, -0.5, 0)
  g.add(b1, b2, h1, h2)
}

function buildUmbrella(g: THREE.Group): void {
  addCylinder(g, 0, 1.1, 0.3, 0, 0.9, 0, 32) // canopy (cone)
  addCylinder(g, 0.03, 0.03, 1.0, 0, -0.5, 0) // pole
}

function buildBackpack(g: THREE.Group): void {
  addBox(g, 0.9, 1.1, 0.5, 0, 0, 0) // bag body
  addBox(g, 0.12, 0.7, 0.12, 0.4, 0.55, 0.3) // strap
  addBox(g, 0.12, 0.7, 0.12, -0.4, 0.55, 0.3) // strap
}

function buildBanana(g: THREE.Group): void {
  // curved banana using a torus arc approximation
  const curve = new THREE.EllipseCurve(0, 0, 1.4, 0.8, 0, Math.PI)
  const points = curve.getPoints(24)
  const vecs = points.map((p: THREE.Vector2) => new THREE.Vector3(p.x, p.y * 0.6, 0))
  const cat = new THREE.CatmullRomCurve3(vecs)
  const tubeGeo = new THREE.TubeGeometry(cat, 32, 0.22, 12, false)
  const mesh = new THREE.Mesh(tubeGeo)
  mesh.rotation.y = 0.4
  mesh.position.set(-0.4, 0.1, 0)
  g.add(mesh)
}

function buildApple(g: THREE.Group): void {
  addSphere(g, 0.8, 0, 0.3, 0) // fruit
  addBox(g, 0.08, 0.3, 0.08, 0, 1.2, 0) // stem
}

function buildOrange(g: THREE.Group): void {
  addSphere(g, 0.8, 0, 0.3, 0) // fruit
  addSphere(g, 0.04, 0, 1.15, 0) // tip
}

function buildTv(g: THREE.Group): void {
  addBox(g, 2.4, 1.4, 0.2, 0, 0.2, 0) // screen body
  addBox(g, 0.5, 0.08, 0.5, 0, -0.55, -0.3) // stand base
}

function buildKeyboard(g: THREE.Group): void {
  addBox(g, 1.9, 0.1, 0.7, 0, 0, 0) // body
  // a few key rows as small boxes
  for (let r = 0; r < 3; r++) {
    for (let c = -4; c <= 4; c++) {
      addBox(g, 0.16, 0.04, 0.14, c * 0.2, 0.08, (r - 1) * 0.2)
    }
  }
}

function buildMouse(g: THREE.Group): void {
  addSphere(g, 0.45, 0, 0.25, 0) // rounded top
  addBox(g, 0.5, 0.1, 0.9, 0, -0.25, 0) // base
}

function buildPottedPlant(g: THREE.Group): void {
  addCylinder(g, 0.5, 0.4, 0.6, 0, 0, 0) // pot
  addSphere(g, 0.65, 0, 0.9, 0) // foliage
  addBox(g, 0.06, 0.5, 0.06, 0.3, 0.6, 0.3) // stem hint
}

function buildCar(g: THREE.Group): void {
  addBox(g, 2.2, 0.7, 1.1, 0, 0, 0) // body
  addBox(g, 1.1, 0.5, 1.0, 0.25, 0.6, 0) // cabin
  addCylinder(g, 0.3, 0.3, 0.2, -0.7, -0.45, 0.55) // wheel 1
  addCylinder(g, 0.3, 0.3, 0.2, -0.7, -0.45, -0.55) // wheel 2
  addCylinder(g, 0.3, 0.3, 0.2, 0.7, -0.45, 0.55) // wheel 3
  addCylinder(g, 0.3, 0.3, 0.2, 0.7, -0.45, -0.55) // wheel 4
}

function buildBicycle(g: THREE.Group): void {
  addTorus(g, 0.55, 0.06, -0.5, 0, 0) // rear wheel
  addTorus(g, 0.55, 0.06, 0.5, 0, 0) // front wheel
  addBox(g, 0.06, 0.9, 0.06, -0.5, 0.45, 0) // frame
  addBox(g, 0.06, 0.9, 0.06, 0.5, 0.45, 0) // fork
  addBox(g, 0.1, 0.4, 0.1, 0.5, 1.1, 0) // handlebar post
  addBox(g, 0.06, 0.35, 0.06, -0.3, 0.9, 0) // seat post
}

function buildDog(g: THREE.Group): void {
  addBox(g, 1.2, 0.7, 0.55, 0, 0.3, 0) // body
  addSphere(g, 0.35, 0.7, 1.0, 0) // head
  addBox(g, 0.12, 0.5, 0.12, 0.55, 0.15, 0.35) // leg
  addBox(g, 0.12, 0.5, 0.12, -0.55, 0.15, 0.35) // leg
  addBox(g, 0.12, 0.5, 0.12, 0.55, 0.15, -0.35) // leg
  addBox(g, 0.12, 0.5, 0.12, -0.55, 0.15, -0.35) // leg
  addSphere(g, 0.12, 0.9, 0.8, 0) // nose
}

function buildCat(g: THREE.Group): void {
  addBox(g, 0.8, 0.5, 0.4, 0, 0.3, 0) // body
  addSphere(g, 0.3, 0.5, 0.8, 0) // head
  addCylinder(g, 0.0, 0.12, 0.18, 0.62, 1.15, 0.1) // ear 1
  addCylinder(g, 0.0, 0.12, 0.18, 0.38, 1.15, -0.1) // ear 2
  addBox(g, 0.08, 0.4, 0.08, 0.35, 0.15, 0.25) // leg
  addBox(g, 0.08, 0.4, 0.08, -0.35, 0.15, 0.25) // leg
  addBox(g, 0.08, 0.4, 0.08, 0.35, 0.15, -0.25) // leg
  addBox(g, 0.08, 0.4, 0.08, -0.35, 0.15, -0.25) // leg
}

function buildBird(g: THREE.Group): void {
  addSphere(g, 0.4, 0, 0.4, 0) // body
  addSphere(g, 0.25, 0.35, 0.85, 0) // head
  addCylinder(g, 0.0, 0.1, 0.3, 0.55, 0.8, 0) // beak
  addBox(g, 0.8, 0.06, 0.5, 0.05, 0.55, -0.2) // wing
  addCylinder(g, 0.02, 0.02, 0.4, 0.1, -0.1, 0.2) // leg
}

function buildPerson(g: THREE.Group): void {
  addBox(g, 0.5, 1.1, 0.3, 0, 0, 0) // torso
  addSphere(g, 0.28, 0, 1.35, 0) // head
  addBox(g, 0.16, 0.7, 0.16, 0.33, 0.5, 0) // arm
  addBox(g, 0.16, 0.7, 0.16, -0.33, 0.5, 0) // arm
  addBox(g, 0.2, 0.8, 0.2, 0.15, -0.55, 0) // leg
  addBox(g, 0.2, 0.8, 0.2, -0.15, -0.55, 0) // leg
}

function buildFrisbee(g: THREE.Group): void {
  addCylinder(g, 0.9, 0.7, 0.1, 0, 0.1, 0) // disc
  addCylinder(g, 0.55, 0.4, 0.06, 0, 0.2, 0) // inner
}

function buildBall(g: THREE.Group): void {
  addSphere(g, 0.8, 0, 0.5, 0, 32) // ball
}

function buildKite(g: THREE.Group): void {
  const shape = new THREE.Shape()
  shape.moveTo(0, 1)
  shape.lineTo(0.6, 0)
  shape.lineTo(0, -0.7)
  shape.lineTo(-0.6, 0)
  shape.closePath()
  const geo = new THREE.ShapeGeometry(shape)
  const mesh = new THREE.Mesh(geo)
  mesh.rotation.y = 0.3
  g.add(mesh)
}

function buildVase(g: THREE.Group): void {
  addCylinder(g, 0.3, 0.5, 0.9, 0, 0, 0) // base
  addCylinder(g, 0.35, 0.3, 0.3, 0, 0.95, 0) // rim
}

function buildToothbrush(g: THREE.Group): void {
  addBox(g, 0.25, 0.35, 0.14, 0, 0.9, 0) // head
  addBox(g, 0.08, 0.9, 0.12, 0, 0.25, 0) // handle
}

function buildTeddy(g: THREE.Group): void {
  addSphere(g, 0.55, 0, 0.55, 0) // body
  addSphere(g, 0.38, 0, 1.25, 0) // head
  addSphere(g, 0.16, 0.4, 1.6, 0) // ear
  addSphere(g, 0.16, -0.4, 1.6, 0) // ear
  addSphere(g, 0.2, 0.6, 0.5, 0) // arm
  addSphere(g, 0.2, -0.6, 0.5, 0) // arm
  addSphere(g, 0.24, 0.25, -0.05, 0) // leg
  addSphere(g, 0.24, -0.25, -0.05, 0) // leg
}

function buildCouch(g: THREE.Group): void {
  addBox(g, 2.2, 0.5, 0.9, 0, 0.25, 0) // seat
  addBox(g, 2.2, 0.7, 0.25, 0, 0.9, -0.35) // back
  addBox(g, 0.25, 0.7, 0.9, -0.98, 0.65, 0) // armrest
  addBox(g, 0.25, 0.7, 0.9, 0.98, 0.65, 0) // armrest
}

function buildBed(g: THREE.Group): void {
  addBox(g, 2.2, 0.35, 1.4, 0, 0.2, 0) // mattress
  addBox(g, 2.3, 0.25, 1.5, 0, -0.1, 0) // frame
  addBox(g, 0.15, 0.6, 0.15, -1.05, 0.4, 0) // post
  addBox(g, 0.15, 0.6, 0.15, 1.05, 0.4, 0) // post
}

function buildTable(g: THREE.Group): void {
  addBox(g, 1.6, 0.15, 1.0, 0, 0.8, 0) // top
  addBox(g, 0.12, 0.8, 0.12, -0.7, 0, -0.4) // leg
  addBox(g, 0.12, 0.8, 0.12, 0.7, 0, -0.4) // leg
  addBox(g, 0.12, 0.8, 0.12, -0.7, 0, 0.4) // leg
  addBox(g, 0.12, 0.8, 0.12, 0.7, 0, 0.4) // leg
}

function buildSuitcase(g: THREE.Group): void {
  addBox(g, 1.6, 1.0, 0.6, 0, 0, 0) // case
  addBox(g, 0.9, 0.12, 0.1, 0, 1.05, 0) // handle
}

function buildHandbag(g: THREE.Group): void {
  addBox(g, 1.0, 0.65, 0.4, 0, 0, 0) // bag
  addTorus(g, 0.35, 0.05, 0, 0.5, 0.1) // handle arc (flattened)
}

function buildGeneric(g: THREE.Group): void {
  addSphere(g, 0.7, 0, 0.5, 0) // core
  addCylinder(g, 0.0, 0.5, 0.8, 0.5, 0.5, 0) // cone
}
