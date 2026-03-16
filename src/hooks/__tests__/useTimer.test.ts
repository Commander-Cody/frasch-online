import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useTimer } from '../useTimer'

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('starts with time 0 and not running', () => {
    const { result } = renderHook(() => useTimer())
    expect(result.current.time).toBe(0)
    expect(result.current.isRunning).toBe(false)
  })

  it('starts timer and updates time', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.start()
    })

    expect(result.current.isRunning).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.time).toBe(1)
  })

  it('stops timer', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.start()
    })

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.time).toBe(2)

    act(() => {
      result.current.stop()
    })

    expect(result.current.isRunning).toBe(false)

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.time).toBe(2)
  })

  it('resets timer', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.start()
    })

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(result.current.time).toBe(3)

    act(() => {
      result.current.reset()
    })

    expect(result.current.time).toBe(0)
    expect(result.current.isRunning).toBe(false)
  })
})
