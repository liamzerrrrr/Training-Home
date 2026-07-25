import { useCallback, useEffect, useRef, useState } from 'react'
import { createTimer } from '../lib/timer.js'

// Enrobe la machine à états pure dans un hook React : l'affichage est
// rafraîchi toutes les 100 ms tant que le chrono tourne.
export function useTimer() {
  const timerRef = useRef(null)
  if (!timerRef.current) timerRef.current = createTimer()
  const timer = timerRef.current

  const [status, setStatus] = useState(timer.status)
  const [elapsed, setElapsed] = useState(0)
  const [splits, setSplits] = useState([])

  const sync = useCallback(() => {
    setStatus(timer.status)
    setElapsed(timer.elapsed())
    setSplits(timer.getSplits())
  }, [timer])

  useEffect(() => {
    if (status !== 'running') return
    const id = setInterval(() => setElapsed(timer.elapsed()), 100)
    return () => clearInterval(id)
  }, [status, timer])

  const start = useCallback(() => {
    timer.start()
    sync()
  }, [timer, sync])
  const pause = useCallback(() => {
    timer.pause()
    sync()
  }, [timer, sync])
  const stop = useCallback(() => {
    timer.stop()
    sync()
    return timer.elapsed()
  }, [timer, sync])
  const reset = useCallback(() => {
    timer.reset()
    sync()
  }, [timer, sync])
  const split = useCallback(
    (label) => {
      const entry = timer.split(label)
      sync()
      return entry
    },
    [timer, sync],
  )

  // Lecture synchrone des splits (l'état React `splits` peut avoir un
  // rendu de retard dans le gestionnaire d'événement qui vient d'en poser un).
  const readSplits = useCallback(() => timer.getSplits(), [timer])

  return { status, elapsed, splits, start, pause, stop, reset, split, readSplits }
}
