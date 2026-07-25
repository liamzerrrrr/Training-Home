// Machine à états du chronomètre, pure et testable.
// L'horloge est injectable (now) pour que les tests contrôlent le temps.

export function createTimer(now = () => Date.now()) {
  let status = 'idle' // idle | running | paused | stopped
  let startedAt = null // instant du dernier démarrage/reprise
  let accumulated = 0 // temps cumulé avant la pause en cours
  let splits = [] // temps intermédiaires { label, elapsedMs }

  function elapsed() {
    if (status === 'running') return accumulated + (now() - startedAt)
    return accumulated
  }

  return {
    get status() {
      return status
    },
    elapsed,
    getSplits() {
      return splits.slice()
    },
    start() {
      if (status === 'running') return
      if (status === 'stopped') {
        // repartir de zéro après un stop
        accumulated = 0
        splits = []
      }
      startedAt = now()
      status = 'running'
    },
    pause() {
      if (status !== 'running') return
      accumulated += now() - startedAt
      startedAt = null
      status = 'paused'
    },
    stop() {
      if (status === 'running') {
        accumulated += now() - startedAt
        startedAt = null
      }
      if (status === 'running' || status === 'paused') {
        status = 'stopped'
      }
    },
    reset() {
      status = 'idle'
      startedAt = null
      accumulated = 0
      splits = []
    },
    split(label = '') {
      if (status !== 'running') return null
      const entry = { label, elapsedMs: elapsed() }
      splits.push(entry)
      return entry
    },
  }
}

// Formate des millisecondes en "M:SS.d" (ou "H:MM:SS" au-delà d'une heure).
export function formatTime(ms) {
  if (!Number.isFinite(ms) || ms < 0) ms = 0
  const totalSeconds = Math.floor(ms / 1000)
  const tenths = Math.floor((ms % 1000) / 100)
  const seconds = totalSeconds % 60
  const minutes = Math.floor(totalSeconds / 60) % 60
  const hours = Math.floor(totalSeconds / 3600)
  const pad = (n) => String(n).padStart(2, '0')
  if (hours > 0) return `${hours}:${pad(minutes)}:${pad(seconds)}`
  return `${minutes}:${pad(seconds)}.${tenths}`
}
