/**
 * TriNetra — History
 * ------------------
 * Saves the last few scans to the device (localStorage) so the user can
 * review them later. This makes the app feel like a real product.
 *
 * IMPORTANT: we only save a TINY thumbnail preview (160px, ~10-20 KB), never
 * the full photo — so the user's privacy is always protected.
 */
import type { LanguageCode } from '../types'

export interface HistoryEntry {
  id: string
  objectClass: string
  names: { en: string; hi: string; mr: string }
  category: string
  date: number // epoch ms
  /** Small thumbnail data URL (160px) — empty string if unavailable */
  thumbnail?: string
}

const KEY = 'trinetra-history'
const MAX_ENTRIES = 12

/** Counter of every scan ever made (including ones later cleared). */
const COUNT_KEY = 'trinetra-scan-count'

/** Safe localStorage getter — never throws on blocked/private storage. */
function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Safe localStorage setter — never throws on blocked/private storage. */
function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* storage full or blocked — skip silently */
  }
}

/** Total number of objects scanned since the app was first used. */
export function scanCount(): number {
  if (typeof localStorage === 'undefined') return 0
  const raw = safeGet(COUNT_KEY)
  const n = raw ? parseInt(raw, 10) : 0
  return Number.isFinite(n) ? n : 0
}

/** Increment the lifetime scan counter. Returns the new total. */
export function bumpCount(): number {
  const next = scanCount() + 1
  safeSet(COUNT_KEY, String(next))
  return next
}

function safeParse(raw: string | null): HistoryEntry[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function loadHistory(): HistoryEntry[] {
  if (typeof localStorage === 'undefined') return []
  return safeParse(safeGet(KEY))
}

/**
 * Save a scan to history. NOTE: does NOT bump the scan counter — callers
 * must call bumpCount() explicitly only for REAL (confident) scans, so
 * failed/empty scans never inflate the stats.
 */
export function saveToHistory(entry: Omit<HistoryEntry, 'id' | 'date'>): HistoryEntry[] {
  if (typeof localStorage === 'undefined') return []
  const list = loadHistory()
  const full: HistoryEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: Date.now(),
  }
  const next = [full, ...list].slice(0, MAX_ENTRIES)
  safeSet(KEY, JSON.stringify(next))
  return next
}

export function clearHistory(): HistoryEntry[] {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  return []
}

export function historyName(entry: HistoryEntry, lang: LanguageCode): string {
  return entry.names[lang] || entry.names.en || entry.objectClass
}

export function formatDate(ms: number, lang: LanguageCode): string {
  const d = new Date(ms)
  const date = d.toLocaleDateString(lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN')
  const time = d.toLocaleTimeString(lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return `${date} · ${time}`
}

/**
 * Per-object counts across ALL history entries.
 * @returns e.g. [{ className: 'bottle', count: 3 }, ...] sorted desc.
 */
export function classCounts(entries: HistoryEntry[]): { className: string; count: number }[] {
  const map = new Map<string, number>()
  for (const e of entries) {
    map.set(e.objectClass, (map.get(e.objectClass) ?? 0) + 1)
  }
  return Array.from(map.entries())
    .map(([className, count]) => ({ className, count }))
    .sort((a, b) => b.count - a.count)
}

/** Most-detected object (by name in the chosen language) or null. */
export function topClass(entries: HistoryEntry[], _lang: LanguageCode): HistoryEntry | null {
  if (entries.length === 0) return null
  const counts = classCounts(entries)
  const top = counts[0]
  return entries.find((e) => e.objectClass === top?.className) ?? entries[0]
}