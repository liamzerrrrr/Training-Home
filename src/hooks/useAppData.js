import { useCallback, useEffect, useState } from 'react'
import {
  loadConsignes,
  saveConsignes,
  loadHistory,
  saveHistory,
  loadSettings,
  saveSettings,
  newId,
} from '../lib/storage.js'

// Source de vérité de l'application : consignes, historique et réglages,
// persistés en localStorage à chaque changement.
export function useAppData() {
  const [consignes, setConsignes] = useState(loadConsignes)
  const [history, setHistory] = useState(loadHistory)
  const [settings, setSettings] = useState(loadSettings)

  useEffect(() => {
    saveConsignes(consignes)
  }, [consignes])
  useEffect(() => {
    saveHistory(history)
  }, [history])
  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const addConsigne = useCallback((data) => {
    const consigne = { ...data, id: newId('c') }
    setConsignes((prev) => [consigne, ...prev])
    return consigne
  }, [])

  const updateConsigne = useCallback((id, data) => {
    setConsignes((prev) => prev.map((c) => (c.id === id ? { ...c, ...data, id } : c)))
  }, [])

  const deleteConsigne = useCallback((id) => {
    setConsignes((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const addHistoryEntry = useCallback((data) => {
    const entry = { ...data, id: newId('h'), date: new Date().toISOString() }
    setHistory((prev) => [entry, ...prev])
    return entry
  }, [])

  const deleteHistoryEntry = useCallback((id) => {
    setHistory((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const toggleSound = useCallback(() => {
    setSettings((prev) => ({ ...prev, soundOn: !prev.soundOn }))
  }, [])

  return {
    consignes,
    addConsigne,
    updateConsigne,
    deleteConsigne,
    history,
    addHistoryEntry,
    deleteHistoryEntry,
    settings,
    toggleSound,
  }
}
