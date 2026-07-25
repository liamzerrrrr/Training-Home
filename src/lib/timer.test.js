import { describe, it, expect } from 'vitest'
import { createTimer, formatTime } from './timer.js'

// Horloge factice contrôlée par les tests.
function fakeClock(start = 0) {
  let t = start
  const now = () => t
  now.advance = (ms) => {
    t += ms
  }
  return now
}

describe('createTimer', () => {
  it('démarre à zéro et mesure le temps écoulé', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    expect(timer.status).toBe('idle')
    expect(timer.elapsed()).toBe(0)

    timer.start()
    expect(timer.status).toBe('running')
    clock.advance(1500)
    expect(timer.elapsed()).toBe(1500)
  })

  it('fige le temps en pause et cumule après reprise', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    timer.start()
    clock.advance(1000)
    timer.pause()
    expect(timer.status).toBe('paused')
    expect(timer.elapsed()).toBe(1000)

    clock.advance(5000) // le temps passe pendant la pause…
    expect(timer.elapsed()).toBe(1000) // …mais le chrono ne bouge pas

    timer.start()
    clock.advance(500)
    expect(timer.elapsed()).toBe(1500)
  })

  it('stop fige le temps final, et start après stop repart de zéro', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    timer.start()
    clock.advance(2000)
    timer.stop()
    expect(timer.status).toBe('stopped')
    expect(timer.elapsed()).toBe(2000)

    clock.advance(999)
    expect(timer.elapsed()).toBe(2000)

    timer.start()
    expect(timer.elapsed()).toBe(0)
    clock.advance(300)
    expect(timer.elapsed()).toBe(300)
  })

  it('reset remet tout à zéro', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    timer.start()
    clock.advance(1000)
    timer.split('zone 1')
    timer.reset()
    expect(timer.status).toBe('idle')
    expect(timer.elapsed()).toBe(0)
    expect(timer.getSplits()).toEqual([])
  })

  it('enregistre des temps intermédiaires pendant la course', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    timer.start()
    clock.advance(1000)
    timer.split('Zone Éclair')
    clock.advance(2500)
    timer.split('Zone Slalom')

    expect(timer.getSplits()).toEqual([
      { label: 'Zone Éclair', elapsedMs: 1000 },
      { label: 'Zone Slalom', elapsedMs: 3500 },
    ])
  })

  it('ignore split hors course et les transitions invalides', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    expect(timer.split('x')).toBeNull()
    timer.pause() // pause sans start : sans effet
    expect(timer.status).toBe('idle')
    timer.stop() // stop sans start : sans effet
    expect(timer.status).toBe('idle')

    timer.start()
    timer.start() // double start : sans effet
    clock.advance(100)
    expect(timer.elapsed()).toBe(100)
  })

  it('les temps intermédiaires ne comptent pas les pauses', () => {
    const clock = fakeClock()
    const timer = createTimer(clock)
    timer.start()
    clock.advance(1000)
    timer.pause()
    clock.advance(9999)
    timer.start()
    clock.advance(500)
    timer.split('après pause')
    expect(timer.getSplits()[0].elapsedMs).toBe(1500)
  })
})

describe('formatTime', () => {
  it('formate en minutes:secondes.dixièmes', () => {
    expect(formatTime(0)).toBe('0:00.0')
    expect(formatTime(1234)).toBe('0:01.2')
    expect(formatTime(61500)).toBe('1:01.5')
    expect(formatTime(600000)).toBe('10:00.0')
  })

  it('passe en heures au-delà de 60 minutes', () => {
    expect(formatTime(3661000)).toBe('1:01:01')
  })

  it('tolère les valeurs invalides', () => {
    expect(formatTime(-50)).toBe('0:00.0')
    expect(formatTime(NaN)).toBe('0:00.0')
  })
})
