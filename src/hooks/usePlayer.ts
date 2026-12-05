import { useCallback, useEffect, useState } from 'react'

// Speed 1…10 -> delay between frames.
// The scale is non-linear, otherwise high speeds feel the same.
export function speedToDelay(speed: number): number {
  return Math.round(900 / Math.pow(1.6, speed - 1))
}

export function usePlayer(totalSteps: number, speed: number) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  const lastIndex = Math.max(totalSteps - 1, 0)
  const finished = index >= lastIndex
  // reaching the last step means playback is over
  const isPlaying = playing && !finished

  useEffect(() => {
    if (!isPlaying) return
    const timer = setTimeout(() => setIndex((i) => i + 1), speedToDelay(speed))
    return () => clearTimeout(timer)
  }, [isPlaying, index, speed])

  const play = useCallback(() => {
    if (finished) setIndex(0)
    setPlaying(true)
  }, [finished])

  const pause = useCallback(() => setPlaying(false), [])

  const reset = useCallback(() => {
    setPlaying(false)
    setIndex(0)
  }, [])

  const stepForward = useCallback(() => {
    setPlaying(false)
    setIndex((i) => Math.min(i + 1, lastIndex))
  }, [lastIndex])

  const stepBack = useCallback(() => {
    setPlaying(false)
    setIndex((i) => Math.max(i - 1, 0))
  }, [])

  return { index, playing: isPlaying, finished, play, pause, reset, stepForward, stepBack }
}
