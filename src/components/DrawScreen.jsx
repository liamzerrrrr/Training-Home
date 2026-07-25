import { useState } from 'react'
import { getZone, OBJECTIVE_BY_ID, objectiveUsesTimer } from '../data/zones.js'
import { pickRandom } from '../lib/random.js'
import { bestTimeFor } from '../lib/history.js'
import { formatTime } from '../lib/timer.js'
import { beepSuccess } from '../lib/beep.js'
import { ZoneFilter } from './ZoneFilter.jsx'
import { ZoneBadge } from './ZoneBadge.jsx'
import { TimerPanel } from './TimerPanel.jsx'

// Mode pioche : tire une consigne au hasard et l'affiche en grand,
// plein écran, lisible de loin pour l'enfant.
export function DrawScreen({ consignes, history, addHistoryEntry, soundOn }) {
  const [zoneFilter, setZoneFilter] = useState(null)
  const [drawn, setDrawn] = useState(null)
  const [drawKey, setDrawKey] = useState(0)
  const [savedNote, setSavedNote] = useState(null)

  const draw = (excludeId = null) => {
    const picked = pickRandom(consignes, { zoneId: zoneFilter, excludeId })
    setDrawn(picked)
    setDrawKey((k) => k + 1) // relance l'animation de la carte
    setSavedNote(null)
  }

  const handleFinish = (timeMs) => {
    const previousBest = bestTimeFor(history, drawn.id)
    addHistoryEntry({
      kind: 'consigne',
      consigneId: drawn.id,
      title: drawn.title,
      zoneId: drawn.zoneId,
      timeMs,
    })
    if (previousBest == null || timeMs < previousBest) {
      setSavedNote(`🏆 Nouveau record : ${formatTime(timeMs)} !`)
      if (soundOn) beepSuccess()
    } else {
      setSavedNote(`✓ Temps enregistré : ${formatTime(timeMs)}`)
    }
  }

  const zone = drawn ? getZone(drawn.zoneId) : null
  const objective = drawn ? OBJECTIVE_BY_ID[drawn.objective] : null

  return (
    <section>
      <h2 className="section-title">🎲 Pioche une consigne</h2>
      <p className="hint">Choisis une zone (ou toutes), puis appuie sur le gros bouton !</p>
      <ZoneFilter value={zoneFilter} onChange={setZoneFilter} />
      <button className="btn btn-primary btn-big" onClick={() => draw()}>
        🎲 Piocher !
      </button>

      {drawn && zone && (
        <div className="draw-overlay" style={{ '--zone-color': zone.color }}>
          <div className="draw-card" key={drawKey}>
            <div className="draw-zone-icon">{zone.icon}</div>
            <div className="badges">
              <ZoneBadge zoneId={drawn.zoneId} />
              {objective && <span className="obj-badge">{objective.short}</span>}
            </div>
            <h2>{drawn.title}</h2>
            <p className="draw-text">{drawn.text}</p>

            {objectiveUsesTimer(drawn.objective) && (
              <TimerPanel key={drawn.id} onFinish={handleFinish} soundOn={soundOn} zoneColor={zone.color} />
            )}
            {savedNote && <p className="saved-note">{savedNote}</p>}

            <div className="draw-actions">
              <div className="draw-actions-row">
                <button className="btn" onClick={() => draw(drawn.id)}>
                  🔄 Retirer
                </button>
                <button className="btn btn-primary" onClick={() => setDrawn(null)}>
                  ✔ Terminé
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
