/**
 * TriNetra — Core Type Definitions
 * ---------------------------------
 * These TypeScript types are the "blueprint" of the whole app.
 * Every part of TriNetra (AI, 3D, languages, history) uses these types,
 * so everything stays consistent and bug-free.
 */

/** The 3 languages TriNetra supports. 'en' = English, 'hi' = Hindi, 'mr' = Marathi */
export type LanguageCode = 'en' | 'hi' | 'mr'

/**
 * LocalizedText = the SAME text translated into all 3 languages.
 * Used everywhere a sentence must appear in English, Hindi and Marathi.
 */
export interface LocalizedText {
  en: string
  hi: string
  mr: string
}

/**
 * Which procedural 3D shape to build for an object.
 * modelBuilder.ts maps each shape name to a real Three.js construction.
 * 'generic' is the safe fallback so the app NEVER crashes.
 */
export type ModelShape =
  | 'bottle' | 'cup' | 'bowl' | 'chair' | 'book' | 'phone' | 'laptop'
  | 'remote' | 'clock' | 'scissors' | 'umbrella' | 'backpack' | 'banana'
  | 'apple' | 'orange' | 'tv' | 'keyboard' | 'mouse' | 'potted-plant'
  | 'car' | 'bicycle' | 'dog' | 'cat' | 'bird' | 'person' | 'frisbee'
  | 'ball' | 'kite' | 'vase' | 'toothbrush' | 'teddy' | 'couch' | 'bed'
  | 'table' | 'suitcase' | 'handbag' | 'generic'

/**
 * Everything TriNetra knows about ONE object:
 * its names, description, how to use it, safety note — all in 3 languages.
 */
export interface ObjectKnowledge {
  /** English class name — exactly the label the AI returns (e.g. "cell phone") */
  className: string
  /** The object's name in each language */
  names: LocalizedText
  /** Category used to group objects (electronics, food, furniture, animal...) */
  category: string
  /** Short "what is this?" description */
  description: LocalizedText
  /** Step-by-step "how to use" instructions */
  usage: LocalizedText[]
  /** Important safety note (always shown — builds trust) */
  safety: LocalizedText
  /** A fun fact — makes the demo impressive */
  funFact: LocalizedText
  /** Accent color of the 3D model */
  color: string
  /** Which procedural 3D shape to build */
  shape: ModelShape
}

/** A single object found by the AI in the photo */
export interface Detection {
  /** AI label, e.g. "bottle" */
  className: string
  /** Confidence from 0..1 (how sure the AI is) */
  score: number
  /** Bounding box: [x, y, width, height] in image pixels */
  bbox: [number, number, number, number]
}

/** A past scan, saved so the user can revisit it */
export interface ScanRecord {
  id: string
  timestamp: number
  className: string
  score: number
  /** Small image preview stored as a data URL */
  thumbnail: string
}

/** The main screens the app can show */
export type Screen = 'home' | 'camera' | 'analyzing' | 'result' | 'history' | 'science' | 'live' | 'stats'
