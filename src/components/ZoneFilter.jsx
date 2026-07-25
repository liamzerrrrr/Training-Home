import { ZONES } from '../data/zones.js'

// Rangée de puces : "Toutes" + une puce par zone, colorée à sa couleur.
export function ZoneFilter({ value, onChange, allLabel = 'Toutes les zones' }) {
  return (
    <div className="zone-chips">
      <button type="button" className={value === null ? 'active' : ''} onClick={() => onChange(null)}>
        {allLabel}
      </button>
      {ZONES.map((zone) => (
        <button
          key={zone.id}
          type="button"
          className={value === zone.id ? 'active' : ''}
          style={{ '--zone-color': zone.color }}
          onClick={() => onChange(zone.id)}
        >
          {zone.icon} {zone.name}
        </button>
      ))}
    </div>
  )
}
