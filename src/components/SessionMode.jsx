import { useState } from 'react'
import { getZone, OBJECTIVE_BY_ID } from '../data/zones.js'
import { buildSession, pickRandom } from '../lib/random.js'
import { formatTime } from '../lib/timer.js'
import { useTimer } from '../hooks/useTimer.js'
import { beepShort, beepEnd, beepSuccess } from '../lib/beep.js'
import { ZoneFilter } from './ZoneFilter.jsx'
import { ZoneBadge } from './ZoneBadge.jsx'

const COUNTS = [3, 5, 7, 10]

// Mode séance : enchaîne plusieurs consignes tirées au hasard, avec
// chrono de circuit optionnel (temps intermédiaire à chaque consigne).
export function SessionMode({ consignes, addHistoryEntry, soundOn }) {
  const [phase, setPhase] = useState('setup') // setup | run | recap
  const [count, setCount] = useState(5)
  const [zoneFilter, setZoneFilter] = useState(null)
  const [withCircuitTimer, setWithCircuitTimer] = useState(true)
  const [session, setSession] = useState([])
  const [index, setIndex] = useState(0)
  const [recap, setRecap] = useState(null)
  const timer = useTimer()

  const startSession = () => {
    const drawn = buildSession(consignes, count, { zoneId: zoneFilter })
    if (drawn.length === 0) return
    setSession(drawn)
    setIndex(0)
    setRecap(null)
    timer.reset()
    setPhase('run')
  }

  const redrawCurrent = () => {
    const usedIds = new Set(session.map((c) => c.id))
    const pool = consignes.filter((c) => !usedIds.has(c.id))
    const replacement = pickRandom(pool, { zoneId: zoneFilter })
    if (!replacement) return // plus rien d'autre à piocher : on garde
    setSession((prev) => prev.map((c, i) => (i === index ? replacement : c)))
  }

  const startCircuit = () => {
    timer.start()
    if (soundOn) beepShort()
  }

  const nextConsigne = () => {
    const current = session[index]
    const isLast = index === session.length - 1
    if (timer.status === 'running') {
      timer.split(`${index + 1}. ${current.title}`)
      if (soundOn && !isLast) beepShort()
    }
    if (isLast) {
      finishSession()
    } else {
      setIndex(index + 1)
    }
  }

  const finishSession = () => {
    let totalMs = 0
    if (timer.status === 'running' || timer.status === 'paused') {
      totalMs = timer.stop()
    }
    const finalSplits = timer.readSplits()
    if (totalMs > 0) {
      const zoneName = zoneFilter ? getZone(zoneFilter).name : 'toutes zones'
      addHistoryEntry({
        kind: 'circuit',
        title: `Circuit ${session.length} consignes (${zoneName})`,
        zoneId: zoneFilter,
        timeMs: totalMs,
        splits: finalSplits,
      })
      if (soundOn) beepSuccess()
    } else if (soundOn) {
      beepEnd()
    }
    setRecap({ totalMs, session })
    setPhase('recap')
  }

  const quitSession = () => {
    timer.reset()
    setPhase('setup')
  }

  // ─── Écran de préparation ───
  if (phase === 'setup') {
    return (
      <section>
        <h2 className="section-title">🏟 Mode séance</h2>
        <p className="hint">
          Prépare un parcours complet en un clic : l'appli tire plusieurs consignes à la suite, sans doublon.
        </p>
        <h3 className="section-title">Nombre de consignes</h3>
        <div className="count-picker">
          {COUNTS.map((n) => (
            <button key={n} className={count === n ? 'active' : ''} onClick={() => setCount(n)}>
              {n}
            </button>
          ))}
        </div>
        <h3 className="section-title">Zone</h3>
        <ZoneFilter value={zoneFilter} onChange={setZoneFilter} />
        <label className="checkbox-row" style={{ marginBottom: '1rem' }}>
          <input
            type="checkbox"
            checked={withCircuitTimer}
            onChange={(e) => setWithCircuitTimer(e.target.checked)}
          />
          ⏱ Chronométrer le circuit (temps intermédiaire à chaque consigne)
        </label>
        <button className="btn btn-primary btn-big" onClick={startSession}>
          🚀 Lancer la séance
        </button>
      </section>
    )
  }

  // ─── Récapitulatif ───
  if (phase === 'recap') {
    return (
      <section>
        <h2 className="section-title">🏁 Séance terminée !</h2>
        {recap.totalMs > 0 && (
          <>
            <div className="recap-total">{formatTime(recap.totalMs)}</div>
            {timer.splits.length > 0 && (
              <ul className="split-list card">
                {timer.splits.map((s, i) => (
                  <li key={i}>
                    <span>{s.label}</span>
                    <span>{formatTime(s.elapsedMs)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="saved-note">✓ Circuit enregistré dans l'historique</p>
          </>
        )}
        <div className="draw-actions" style={{ maxWidth: 480 }}>
          <button className="btn btn-primary btn-big" onClick={quitSession}>
            🔁 Nouvelle séance
          </button>
        </div>
      </section>
    )
  }

  // ─── Séance en cours : consigne courante plein écran ───
  const current = session[index]
  const zone = getZone(current.zoneId)
  const objective = OBJECTIVE_BY_ID[current.objective]
  const isLast = index === session.length - 1

  return (
    <div className="draw-overlay" style={{ '--zone-color': zone.color }}>
      <div className="draw-card" key={current.id}>
        <div className="draw-step">
          Consigne {index + 1} / {session.length}
        </div>
        <div className="draw-zone-icon">{zone.icon}</div>
        <div className="badges">
          <ZoneBadge zoneId={current.zoneId} />
          {objective && <span className="obj-badge">{objective.short}</span>}
        </div>
        <h2>{current.title}</h2>
        <p className="draw-text">{current.text}</p>

        {withCircuitTimer && (
          <div className="timer-panel">
            <div className={`timer-display ${timer.status === 'running' ? 'running' : ''}`}>
              {formatTime(timer.elapsed)}
            </div>
            <div className="timer-controls">
              {timer.status === 'idle' && (
                <button className="btn btn-primary" onClick={startCircuit}>
                  ▶ Départ circuit
                </button>
              )}
              {timer.status === 'running' && (
                <button className="btn" onClick={() => timer.pause()}>
                  ⏸ Pause
                </button>
              )}
              {timer.status === 'paused' && (
                <button className="btn btn-primary" onClick={() => timer.start()}>
                  ▶ Reprendre
                </button>
              )}
            </div>
          </div>
        )}

        <div className="draw-actions">
          <div className="draw-actions-row">
            <button className="btn" onClick={redrawCurrent}>
              🔄 Retirer
            </button>
            <button className="btn btn-primary" onClick={nextConsigne}>
              {isLast ? '🏁 Terminer' : '➡ Consigne suivante'}
            </button>
          </div>
          <button className="btn btn-ghost" onClick={quitSession}>
            ✖ Abandonner la séance
          </button>
        </div>
      </div>
    </div>
  )
}
