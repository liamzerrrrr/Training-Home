import { useState } from 'react'
import { getZone, OBJECTIVE_BY_ID } from '../data/zones.js'
import { ZoneFilter } from './ZoneFilter.jsx'
import { ZoneBadge } from './ZoneBadge.jsx'
import { ConsigneForm } from './ConsigneForm.jsx'

// Bibliothèque : liste filtrable des consignes, création, édition, suppression.
export function Library({ consignes, addConsigne, updateConsigne, deleteConsigne }) {
  const [zoneFilter, setZoneFilter] = useState(null)
  const [creating, setCreating] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const visible = zoneFilter ? consignes.filter((c) => c.zoneId === zoneFilter) : consignes

  const handleDelete = (consigne) => {
    if (window.confirm(`Supprimer la consigne « ${consigne.title} » ?`)) {
      deleteConsigne(consigne.id)
    }
  }

  return (
    <section>
      <h2 className="section-title">📚 Bibliothèque de consignes</h2>
      <p className="hint">
        {consignes.length} consignes au total. Crée les tiennes, modifie ou supprime celles qui ne servent plus.
      </p>
      <ZoneFilter value={zoneFilter} onChange={setZoneFilter} />

      {creating ? (
        <ConsigneForm
          onSubmit={(data) => {
            addConsigne(data)
            setCreating(false)
          }}
          onCancel={() => setCreating(false)}
        />
      ) : (
        <button className="btn btn-primary" style={{ marginBottom: '1rem' }} onClick={() => setCreating(true)}>
          ＋ Nouvelle consigne
        </button>
      )}

      <div className="consigne-list" style={{ marginTop: '1rem' }}>
        {visible.map((consigne) => {
          const zone = getZone(consigne.zoneId)
          const objective = OBJECTIVE_BY_ID[consigne.objective]
          if (editingId === consigne.id) {
            return (
              <ConsigneForm
                key={consigne.id}
                initial={consigne}
                onSubmit={(data) => {
                  updateConsigne(consigne.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            )
          }
          return (
            <article
              key={consigne.id}
              className="card consigne-card"
              style={{ '--zone-color': zone?.color }}
            >
              <div className="row">
                <ZoneBadge zoneId={consigne.zoneId} />
                {objective && <span className="obj-badge">{objective.short}</span>}
              </div>
              <h3>{consigne.title}</h3>
              <p>{consigne.text}</p>
              <div className="actions">
                <button onClick={() => setEditingId(consigne.id)}>✏️ Modifier</button>
                <button onClick={() => handleDelete(consigne)}>🗑 Supprimer</button>
              </div>
            </article>
          )
        })}
      </div>
      {visible.length === 0 && <div className="empty">Aucune consigne dans cette zone pour l'instant.</div>}
    </section>
  )
}
