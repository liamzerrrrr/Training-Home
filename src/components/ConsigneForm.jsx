import { useState } from 'react'
import { ZONES, OBJECTIVE_TYPES } from '../data/zones.js'

// Formulaire de création / édition d'une consigne.
export function ConsigneForm({ initial = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [zoneId, setZoneId] = useState(initial?.zoneId || ZONES[0].id)
  const [text, setText] = useState(initial?.text || '')
  const [objective, setObjective] = useState(initial?.objective || OBJECTIVE_TYPES[0].id)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !text.trim()) return
    onSubmit({ title: title.trim(), zoneId, text: text.trim(), objective })
  }

  return (
    <form className="form-grid card" onSubmit={handleSubmit}>
      <label>
        Titre
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex : Slalom pied faible"
          required
          maxLength={60}
        />
      </label>
      <label>
        Zone
        <select value={zoneId} onChange={(e) => setZoneId(e.target.value)}>
          {ZONES.map((z) => (
            <option key={z.id} value={z.id}>
              {z.icon} {z.name} — {z.theme}
            </option>
          ))}
        </select>
      </label>
      <label>
        Consigne (lue à l'enfant)
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ex : Slalome entre les plots avec ton pied le moins fort…"
          rows={3}
          required
          maxLength={300}
        />
      </label>
      <label>
        Type d'objectif
        <select value={objective} onChange={(e) => setObjective(e.target.value)}>
          {OBJECTIVE_TYPES.map((o) => (
            <option key={o.id} value={o.id}>
              {o.short}
            </option>
          ))}
        </select>
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initial ? '💾 Enregistrer' : '＋ Créer la consigne'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  )
}
