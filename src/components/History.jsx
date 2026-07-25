import { useMemo, useState } from 'react'
import { getZone } from '../data/zones.js'
import { formatTime } from '../lib/timer.js'
import { bestTimeFor, progressByConsigne } from '../lib/history.js'
import { ZoneFilter } from './ZoneFilter.jsx'
import { Sparkline } from './Sparkline.jsx'

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) +
    ' · ' +
    d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

// Historique des performances : progrès par exercice (record + courbe),
// puis liste chronologique filtrable des chronos enregistrés.
export function History({ history, deleteHistoryEntry }) {
  const [zoneFilter, setZoneFilter] = useState(null)
  const [consigneFilter, setConsigneFilter] = useState('')

  const progress = useMemo(() => progressByConsigne(history), [history])

  const consigneOptions = useMemo(() => {
    const seen = new Map()
    for (const e of history) {
      if (e.consigneId && !seen.has(e.consigneId)) seen.set(e.consigneId, e.title)
    }
    return [...seen.entries()]
  }, [history])

  const visible = history.filter((e) => {
    if (zoneFilter && e.zoneId !== zoneFilter) return false
    if (consigneFilter && e.consigneId !== consigneFilter) return false
    return true
  })

  if (history.length === 0) {
    return (
      <section>
        <h2 className="section-title">📈 Historique & progrès</h2>
        <div className="empty">
          Aucun chrono enregistré pour l'instant.
          <br />
          Pioche une consigne chronométrée et lance le chrono : le temps s'enregistrera ici !
        </div>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">📈 Historique & progrès</h2>

      {progress.length > 0 && (
        <>
          <h3 className="section-title">Progression par exercice</h3>
          <div className="progress-grid">
            {progress.map((group) => {
              const zone = getZone(group.zoneId)
              return (
                <article key={group.consigneId} className="card progress-card" style={{ '--zone-color': zone?.color }}>
                  <div className="p-head">
                    <strong>{group.title}</strong>
                    <span className="p-best">🏆 {formatTime(group.best)}</span>
                  </div>
                  <div className="p-meta">
                    {group.entries.length} essai{group.entries.length > 1 ? 's' : ''} · dernier :{' '}
                    {formatTime(group.last.timeMs)}
                  </div>
                  <Sparkline values={group.entries.map((e) => e.timeMs)} color={zone?.color} />
                </article>
              )
            })}
          </div>
        </>
      )}

      <h3 className="section-title">Toutes les sessions</h3>
      <ZoneFilter value={zoneFilter} onChange={setZoneFilter} />
      {consigneOptions.length > 0 && (
        <select
          value={consigneFilter}
          onChange={(e) => setConsigneFilter(e.target.value)}
          style={{ maxWidth: 360, marginBottom: '1rem' }}
        >
          <option value="">Tous les exercices</option>
          {consigneOptions.map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      )}

      <div className="history-list">
        {visible.map((entry) => {
          const zone = getZone(entry.zoneId)
          const record =
            entry.kind === 'consigne' && entry.consigneId
              ? bestTimeFor(history, entry.consigneId) === entry.timeMs
              : false
          return (
            <article key={entry.id} className="card history-entry" style={{ '--zone-color': zone?.color }}>
              <div className="h-main">
                <div className="h-title">
                  {entry.kind === 'circuit' ? '🏟 ' : ''}
                  {entry.title} {record && <span className="record-star" title="Record personnel">★</span>}
                </div>
                <div className="h-date">{formatDate(entry.date)}</div>
                {entry.splits && entry.splits.length > 0 && (
                  <details>
                    <summary className="h-date">Temps intermédiaires</summary>
                    <ul className="split-list">
                      {entry.splits.map((s, i) => (
                        <li key={i}>
                          <span>{s.label}</span>
                          <span>{formatTime(s.elapsedMs)}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
              <div className="h-time">{formatTime(entry.timeMs)}</div>
              <button
                className="h-del"
                title="Supprimer cette session"
                onClick={() => {
                  if (window.confirm('Supprimer cette session de l\'historique ?')) deleteHistoryEntry(entry.id)
                }}
              >
                ✕
              </button>
            </article>
          )
        })}
        {visible.length === 0 && <div className="empty">Rien ne correspond à ce filtre.</div>}
      </div>
    </section>
  )
}
