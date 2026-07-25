// Logique de tirage aléatoire, pure et testable (rng injectable).

// Tire une consigne au hasard, éventuellement filtrée par zone,
// en évitant si possible de retomber sur `excludeId` (le "retirage").
export function pickRandom(consignes, { zoneId = null, excludeId = null, rng = Math.random } = {}) {
  let pool = zoneId ? consignes.filter((c) => c.zoneId === zoneId) : consignes.slice()
  if (pool.length === 0) return null
  if (excludeId && pool.length > 1) {
    pool = pool.filter((c) => c.id !== excludeId)
  }
  const index = Math.floor(rng() * pool.length)
  return pool[Math.min(index, pool.length - 1)]
}

// Construit une séance de `count` consignes sans doublon tant que la
// réserve le permet (si count > taille de la réserve, on s'arrête là).
export function buildSession(consignes, count, { zoneId = null, rng = Math.random } = {}) {
  const pool = zoneId ? consignes.filter((c) => c.zoneId === zoneId) : consignes.slice()
  const session = []
  while (session.length < count && pool.length > 0) {
    const index = Math.floor(rng() * pool.length)
    session.push(pool.splice(Math.min(index, pool.length - 1), 1)[0])
  }
  return session
}
