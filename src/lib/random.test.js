import { describe, it, expect } from 'vitest'
import { pickRandom, buildSession } from './random.js'

const CONSIGNES = [
  { id: 'a', zoneId: 'eclair', title: 'A' },
  { id: 'b', zoneId: 'eclair', title: 'B' },
  { id: 'c', zoneId: 'maestro', title: 'C' },
  { id: 'd', zoneId: 'slalom', title: 'D' },
  { id: 'e', zoneId: 'slalom', title: 'E' },
]

// rng déterministe qui renvoie les valeurs fournies l'une après l'autre.
function seqRng(...values) {
  let i = 0
  return () => values[Math.min(i++, values.length - 1)]
}

describe('pickRandom', () => {
  it('tire une consigne de la liste complète', () => {
    const picked = pickRandom(CONSIGNES, { rng: seqRng(0) })
    expect(picked.id).toBe('a')
    const last = pickRandom(CONSIGNES, { rng: seqRng(0.999) })
    expect(last.id).toBe('e')
  })

  it('respecte le filtre de zone', () => {
    for (const r of [0, 0.3, 0.6, 0.99]) {
      const picked = pickRandom(CONSIGNES, { zoneId: 'slalom', rng: seqRng(r) })
      expect(['d', 'e']).toContain(picked.id)
    }
  })

  it('évite la consigne exclue quand il y a le choix (retirage)', () => {
    for (const r of [0, 0.5, 0.99]) {
      const picked = pickRandom(CONSIGNES, { zoneId: 'eclair', excludeId: 'a', rng: seqRng(r) })
      expect(picked.id).toBe('b')
    }
  })

  it('retombe sur la seule consigne dispo même si elle est exclue', () => {
    const picked = pickRandom(CONSIGNES, { zoneId: 'maestro', excludeId: 'c', rng: seqRng(0.5) })
    expect(picked.id).toBe('c')
  })

  it('renvoie null si la réserve est vide', () => {
    expect(pickRandom([], {})).toBeNull()
    expect(pickRandom(CONSIGNES, { zoneId: 'inconnue' })).toBeNull()
  })

  it('ne renvoie jamais undefined même si rng renvoie 1', () => {
    const picked = pickRandom(CONSIGNES, { rng: seqRng(1) })
    expect(picked).toBeTruthy()
  })
})

describe('buildSession', () => {
  it('construit une séance de la taille demandée sans doublon', () => {
    const session = buildSession(CONSIGNES, 4, { rng: Math.random })
    expect(session).toHaveLength(4)
    const ids = session.map((c) => c.id)
    expect(new Set(ids).size).toBe(4)
  })

  it('sait couvrir toute la réserve exactement une fois', () => {
    const session = buildSession(CONSIGNES, 5, { rng: seqRng(0, 0, 0, 0, 0) })
    expect(session.map((c) => c.id).sort()).toEqual(['a', 'b', 'c', 'd', 'e'])
  })

  it('se limite à la réserve si on demande plus que disponible', () => {
    const session = buildSession(CONSIGNES, 10, { zoneId: 'eclair' })
    expect(session).toHaveLength(2)
    expect(new Set(session.map((c) => c.id)).size).toBe(2)
  })

  it('respecte le filtre de zone', () => {
    const session = buildSession(CONSIGNES, 3, { zoneId: 'slalom' })
    expect(session.every((c) => c.zoneId === 'slalom')).toBe(true)
  })

  it('ne modifie pas la liste d\'origine', () => {
    const before = CONSIGNES.length
    buildSession(CONSIGNES, 5)
    expect(CONSIGNES).toHaveLength(before)
  })

  it('renvoie une séance vide pour une réserve vide', () => {
    expect(buildSession([], 3)).toEqual([])
  })
})
