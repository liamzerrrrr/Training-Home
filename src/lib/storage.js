// Persistance localStorage : consignes personnalisées + historique des chronos.

import { SEED_CONSIGNES } from '../data/seed.js'

const CONSIGNES_KEY = 'training-home:consignes:v1'
const HISTORY_KEY = 'training-home:history:v1'
const SETTINGS_KEY = 'training-home:settings:v1'

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed
  } catch {
    return fallback
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // stockage plein ou indisponible : on continue sans persister
  }
}

export function loadConsignes() {
  return safeRead(CONSIGNES_KEY, SEED_CONSIGNES)
}

export function saveConsignes(consignes) {
  safeWrite(CONSIGNES_KEY, consignes)
}

export function loadHistory() {
  return safeRead(HISTORY_KEY, [])
}

export function saveHistory(entries) {
  safeWrite(HISTORY_KEY, entries)
}

export function loadSettings() {
  return safeRead(SETTINGS_KEY, { soundOn: true })
}

export function saveSettings(settings) {
  safeWrite(SETTINGS_KEY, settings)
}

export function newId(prefix = 'c') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}
