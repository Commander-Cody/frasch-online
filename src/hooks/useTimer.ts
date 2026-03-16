import { useState, useEffect, useRef } from 'react'

type Timer = {
  time: number
  isRunning: boolean
  start: () => void
  stop: () => void
  reset: () => void
}

export function useTimer(): Timer {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [running]);

  const startTimer = () => {
    setRunning(true);
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setRunning(false);
  };

  const resetTimer = () => {
    stopTimer()
    setSeconds(0)
  }

  return {
    time: seconds,
    isRunning: running,
    start: startTimer,
    stop: stopTimer,
    reset: resetTimer
  }
}
