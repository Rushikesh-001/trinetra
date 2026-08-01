/**
 * TriNetra — AI Object Recognition Engine
 * ---------------------------------------
 * Uses TensorFlow.js + COCO-SSD: a real machine-learning model that runs
 * ENTIRELY inside the browser. The photo never leaves the device.
 *
 * COCO-SSD can detect 80 everyday object classes (bottle, chair, phone...).
 * We return a list of Detection objects, each with a class name and
 * a confidence score between 0 and 1.
 */
import * as tf from '@tensorflow/tfjs'
import * as cocoSsd from '@tensorflow-models/coco-ssd'
import type { Detection } from '../types'
// Re-export the tiny helper so callers can use recognition OR util.
export { confidencePercent } from './util'

// The loaded model is cached here so we load it only ONCE per session.
let modelPromise: Promise<cocoSsd.ObjectDetection> | null = null

/**
 * Load (or reuse) the COCO-SSD model.
 * Using lite_mobilenet_v2 = fastest & smallest, great for any phone/PC.
 */
function loadModel(): Promise<cocoSsd.ObjectDetection> {
  if (!modelPromise) {
    modelPromise = cocoSsd.load({
      base: 'lite_mobilenet_v2',
    })
  }
  return modelPromise
}

/**
 * Start loading the AI model in the background (used by Live Detect so
 * the first frame analysis is instant). Safe to call anytime.
 */
export function preloadModel(): Promise<cocoSsd.ObjectDetection> {
  return loadModel()
}

/**
 * Analyze an image and return the objects found in it.
 * @param image  An HTMLImageElement, video frame, or canvas.
 * @returns      Sorted detections (highest confidence first).
 */
export async function detectObjects(
  image: tf.Tensor3D | ImageData | HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
): Promise<Detection[]> {
  // Make sure the ML model is ready.
  const model = await loadModel()

  // Ask the model to find objects in the image.
  const predictions = await model.detect(image)

  // Convert TensorFlow results into our clean Detection type.
  const detections: Detection[] = predictions.map((p) => ({
    className: p.class,
    score: p.score,
    bbox: [p.bbox[0], p.bbox[1], p.bbox[2], p.bbox[3]] as [number, number, number, number],
  }))

  // Best match first.
  detections.sort((a, b) => b.score - a.score)
  return detections
}
