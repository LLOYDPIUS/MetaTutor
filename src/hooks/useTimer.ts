import { useEffect, useRef } from 'react'
import { useGameStore } from './useGameStore'

export const useTimer = () => {
  const { elapsedTime, isTimerRunning, updateTimer } = useGameStore()
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (isTimerRunning) {
      intervalRef.current = window.setInterval(() => {
        updateTimer()
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isTimerRunning, updateTimer])

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return {
    elapsedTime,
    formattedTime: formatTime(elapsedTime),
    isRunning: isTimerRunning,
  }
}
