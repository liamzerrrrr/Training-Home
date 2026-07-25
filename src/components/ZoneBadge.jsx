import { getZone } from '../data/zones.js'

export function ZoneBadge({ zoneId }) {
  const zone = getZone(zoneId)
  if (!zone) return null
  return (
    <span className="zone-badge" style={{ '--zone-color': zone.color }}>
      {zone.icon} {zone.name}
    </span>
  )
}
