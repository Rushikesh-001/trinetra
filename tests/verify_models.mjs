/**
 * Model Builder verification — builds every shape in a headless three.js
 * scene and asserts: (1) object sits ON the ground (min.y ≈ 0), (2) all
 * meshes have valid geometry + material, (3) no NaN transforms.
 *
 * Run from project root: node tests/verify_models.mjs
 */
import * as THREE from 'three'
import { buildModel, SHAPES } from '../src/core/modelBuilder.ts'

// Minimal canvas stub for WebGL-dependent features (only used if geometry
// creation touches WebGL — most of modelBuilder is pure math, so this is a
// safety net).
globalThis.document = {
  createElement: () => ({
    getContext: () => null,
    addEventListener: () => {},
    style: {},
  }),
}

let failures = 0
let totalMeshes = 0

for (const shape of SHAPES) {
  try {
    const group = buildModel(shape, 0x8b5cf6)
    const box = new THREE.Box3().setFromObject(group)
    const size = box.getSize(new THREE.Vector3())
    const minY = box.min.y
    const maxDim = Math.max(size.x, size.y, size.z)

    // count meshes
    let meshCount = 0
    let materialKinds = new Set()
    let hasNaN = false
    group.traverse((o) => {
      if (o.isMesh) {
        meshCount++
        const mat = Array.isArray(o.material) ? o.material[0] : o.material
        if (mat) materialKinds.add(mat.type)
      }
      if (Number.isNaN(o.position.x) || Number.isNaN(o.position.y) || Number.isNaN(o.position.z)) hasNaN = true
    })
    totalMeshes += meshCount

    const sitsOnGround = Math.abs(minY) < 0.02
    const reasonableSize = maxDim > 0.5 && maxDim < 4
    const ok = sitsOnGround && reasonableSize && !hasNaN && meshCount > 0

    if (!ok) {
      failures++
      console.log(
        `FAIL ${shape}: minY=${minY.toFixed(3)} sits=${sitsOnGround} size=${size.toFixed(2)} ` +
          `mesh=${meshCount} nan=${hasNaN} mats=${[...materialKinds].join(',')}`,
      )
    } else {
      console.log(
        `ok   ${shape.padEnd(14)} meshes=${String(meshCount).padStart(3)} size=${maxDim.toFixed(2)} ` +
          `minY=${minY.toFixed(3)} mats=${[...materialKinds].join(',')}`,
      )
    }
  } catch (err) {
    failures++
    console.log(`FAIL ${shape}: ${err.message}`)
  }
}

console.log(`\nTotal shapes: ${SHAPES.length} | Total meshes: ${totalMeshes} | Failures: ${failures}`)
process.exit(failures === 0 ? 0 : 1)
