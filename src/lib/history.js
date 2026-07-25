// Aide à l'analyse de l'historique : records et courbes de progression.

// Une entrée d'historique :
// { id, date (ISO), kind: 'consigne' | 'circuit', consigneId?, title,
//   zoneId?, timeMs, splits?: [{ label, elapsedMs }] }

export function bestTimeFor(entries, consigneId) {
  const times = entries
    .filter((e) => e.kind === 'consigne' && e.consigneId === consigneId)
    .map((e) => e.timeMs)
  if (times.length === 0) return null
  return Math.min(...times)
}

export function isRecord(entries, entry) {
  if (entry.kind !== 'consigne' || !entry.consigneId) return false
  const best = bestTimeFor(entries, entry.consigneId)
  return best != null && entry.timeMs === best
}

// Regroupe les entrées "consigne" par exercice, avec record et série de
// temps triée par date (pour le mini graphique de progression).
export function progressByConsigne(entries) {
  const groups = new Map()
  for (const e of entries) {
    if (e.kind !== 'consigne' || !e.consigneId) continue
    if (!groups.has(e.consigneId)) {
      groups.set(e.consigneId, { consigneId: e.consigneId, title: e.title, zoneId: e.zoneId, entries: [] })
    }
    groups.get(e.consigneId).entries.push(e)
  }
  const result = []
  for (const group of groups.values()) {
    group.entries.sort((a, b) => new Date(a.date) - new Date(b.date))
    group.best = Math.min(...group.entries.map((e) => e.timeMs))
    group.last = group.entries[group.entries.length - 1]
    result.push(group)
  }
  result.sort((a, b) => new Date(b.last.date) - new Date(a.last.date))
  return result
}
