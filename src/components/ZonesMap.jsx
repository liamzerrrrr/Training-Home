import { ZONES } from '../data/zones.js'

// Croquis SVG stylisés du matériel au sol de chaque zone.
function ZoneSketch({ zoneId }) {
  if (zoneId === 'eclair') {
    // Échelle de rythme : 10 barreaux, dégradé bleu → rouge.
    return (
      <svg viewBox="0 0 200 60" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="ladder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0055A5" />
            <stop offset="1" stopColor="#E51C24" />
          </linearGradient>
        </defs>
        <rect x="10" y="14" width="180" height="4" rx="2" fill="url(#ladder)" />
        <rect x="10" y="42" width="180" height="4" rx="2" fill="url(#ladder)" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={14 + i * 17.5} y="16" width="4" height="28" rx="2" fill="url(#ladder)" opacity="0.9" />
        ))}
      </svg>
    )
  }
  if (zoneId === 'maestro') {
    // Base de départ, flèches directionnelles, cible stop/contrôle.
    return (
      <svg viewBox="0 0 200 60" width="100%" height="100%" aria-hidden="true">
        <rect x="12" y="20" width="26" height="20" rx="4" fill="none" stroke="#2ED573" strokeWidth="3" />
        <g stroke="#2ED573" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M48 30 h28 m-8 -7 8 7 -8 7" />
          <path d="M92 30 h28 m-8 -7 8 7 -8 7" />
        </g>
        <circle cx="164" cy="30" r="16" fill="none" stroke="#2ED573" strokeWidth="3" />
        <circle cx="164" cy="30" r="8" fill="none" stroke="#2ED573" strokeWidth="2" opacity="0.7" />
        <circle cx="164" cy="30" r="2.5" fill="#2ED573" />
      </svg>
    )
  }
  if (zoneId === 'feinte') {
    // Empreintes en zigzag : bleu = pied gauche, rouge = pied droit.
    const steps = [
      { x: 20, y: 40, c: '#4D7CFF' },
      { x: 50, y: 16, c: '#E51C24' },
      { x: 80, y: 40, c: '#4D7CFF' },
      { x: 110, y: 16, c: '#E51C24' },
      { x: 140, y: 40, c: '#4D7CFF' },
      { x: 170, y: 16, c: '#E51C24' },
    ]
    return (
      <svg viewBox="0 0 200 60" width="100%" height="100%" aria-hidden="true">
        <polyline
          points={steps.map((s) => `${s.x + 6},${s.y + 4}`).join(' ')}
          fill="none"
          stroke="#3a4358"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        {steps.map((s, i) => (
          <ellipse key={i} cx={s.x + 6} cy={s.y + 4} rx="7" ry="11" fill={s.c} transform={`rotate(${i % 2 ? 15 : -15} ${s.x + 6} ${s.y + 4})`} />
        ))}
      </svg>
    )
  }
  // Slalom : 8 plots jaune / vert / violet / orange.
  const colors = ['#FFB800', '#2ED573', '#9B59FF', '#FF7A00']
  return (
    <svg viewBox="0 0 200 60" width="100%" height="100%" aria-hidden="true">
      <polyline
        points={Array.from({ length: 8 }, (_, i) => `${22 + i * 22},${i % 2 ? 16 : 44}`).join(' ')}
        fill="none"
        stroke="#3a4358"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <polygon
            points={`${22 + i * 22},${(i % 2 ? 16 : 44) - 9} ${14 + i * 22},${(i % 2 ? 16 : 44) + 6} ${30 + i * 22},${(i % 2 ? 16 : 44) + 6}`}
            fill={colors[i % 4]}
          />
        </g>
      ))}
    </svg>
  )
}

// Vue d'ensemble : les 4 zones installées dans l'appartement.
export function ZonesMap() {
  return (
    <section>
      <h2 className="section-title">🗺 Les 4 zones du parcours</h2>
      <p className="hint">
        Le parcours installé au sol de l'appartement. Chaque zone a sa couleur : repère-la d'un coup d'œil.
      </p>
      <div className="zones-grid" style={{ marginTop: '1rem' }}>
        {ZONES.map((zone) => (
          <article key={zone.id} className="card zone-card" style={{ '--zone-color': zone.color }}>
            <div className="zone-sketch">
              <ZoneSketch zoneId={zone.id} />
            </div>
            <h3>
              {zone.icon} {zone.name}
            </h3>
            <div className="theme">{zone.theme}</div>
            <p>{zone.description}</p>
            <p className="hint">Matériel : {zone.equipment}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
