// Mini graphique SVG de progression : un point par essai, du plus ancien
// au plus récent. Plus la courbe descend, plus l'enfant progresse.
export function Sparkline({ values, color = '#e51c24' }) {
  if (!values || values.length < 2) return null
  const w = 260
  const h = 48
  const pad = 6
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const points = values.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (values.length - 1)
    const y = pad + ((v - min) * (h - pad * 2)) / range
    return [x, y]
  })
  const path = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const bestIndex = values.indexOf(min)

  return (
    <svg className="sparkline" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.9" />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === bestIndex ? 4 : 2.5} fill={i === bestIndex ? '#FFB800' : color} />
      ))}
    </svg>
  )
}
