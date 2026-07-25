import { useTimer } from '../hooks/useTimer.js'
import { formatTime } from '../lib/timer.js'
import { beepShort, beepEnd } from '../lib/beep.js'

// Chronomètre avec gros contrôles : démarrer / pause / stop / réinitialiser.
// `onFinish(timeMs, splits)` est appelé au stop (temps > 0) pour enregistrer.
// `splitLabel` (optionnel) active le bouton de temps intermédiaire.
export function TimerPanel({ onFinish, splitLabel = null, soundOn = true, zoneColor }) {
  const { status, elapsed, splits, start, pause, stop, reset, split } = useTimer()

  const handleStart = () => {
    start()
    if (soundOn) beepShort()
  }

  const handleStop = () => {
    const finalMs = stop()
    if (soundOn) beepEnd()
    if (finalMs > 0 && onFinish) onFinish(finalMs, splits)
  }

  const handleSplit = () => {
    split(splitLabel || `Temps ${splits.length + 1}`)
    if (soundOn) beepShort()
  }

  return (
    <div className="timer-panel" style={zoneColor ? { '--zone-color': zoneColor } : undefined}>
      <div className={`timer-display ${status === 'running' ? 'running' : ''}`}>{formatTime(elapsed)}</div>
      <div className="timer-controls">
        {status === 'running' ? (
          <button className="btn" onClick={pause}>
            ⏸ Pause
          </button>
        ) : (
          <button className="btn btn-primary" onClick={handleStart}>
            ▶ {status === 'paused' ? 'Reprendre' : 'Démarrer'}
          </button>
        )}
        {splitLabel != null && status === 'running' && (
          <button className="btn" onClick={handleSplit}>
            ⚑ Intermédiaire
          </button>
        )}
        {(status === 'running' || status === 'paused') && (
          <button className="btn" onClick={handleStop}>
            ⏹ Stop
          </button>
        )}
        {status !== 'idle' && (
          <button className="btn btn-ghost" onClick={reset}>
            ↺ Réinitialiser
          </button>
        )}
      </div>
      {splits.length > 0 && (
        <ul className="split-list">
          {splits.map((s, i) => (
            <li key={i}>
              <span>{s.label}</span>
              <span>{formatTime(s.elapsedMs)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
