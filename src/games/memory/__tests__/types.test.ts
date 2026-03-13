import { describe, it, expect } from 'vitest'
import { GRID_SIZES } from '../types'

describe('types', () => {
  describe('GRID_SIZES', () => {
    it('pairs count matches grid dimensions', () => {
      GRID_SIZES.forEach((option) => {
        const [rows, cols] = option.value.split('x').map(Number)
        expect(option.pairs).toBe((rows * cols) / 2)
      })
    })
  })
})
