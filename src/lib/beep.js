// Bips sonores via Web Audio (aucun fichier audio nécessaire).

let ctx = null

function audioContext() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(frequency, startDelay, duration) {
  const ac = audioContext()
  if (!ac) return
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'square'
  osc.frequency.value = frequency
  const t0 = ac.currentTime + startDelay
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(t0)
  osc.stop(t0 + duration + 0.05)
}

// Bip court : départ du chrono ou temps intermédiaire.
export function beepShort() {
  tone(880, 0, 0.12)
}

// Double bip descendant : fin de chrono.
export function beepEnd() {
  tone(880, 0, 0.15)
  tone(587, 0.18, 0.3)
}

// Petite fanfare : nouveau record ou fin de séance.
export function beepSuccess() {
  tone(659, 0, 0.12)
  tone(784, 0.14, 0.12)
  tone(1047, 0.28, 0.3)
}
