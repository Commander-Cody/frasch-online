import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useCardSets, loadCardSet } from '../useCardSets'
import { server } from '../../../test/setup'
import { http, HttpResponse } from 'msw'

describe('useCardSets', () => {
  describe('useCardSets hook', () => {
    it('returns loading state initially', () => {
      const { result } = renderHook(() => useCardSets())
      expect(result.current.loading).toBe(true)
      expect(result.current.cardSets).toEqual([])
      expect(result.current.error).toBeNull()
    })

    it('returns card sets after successful fetch', async () => {
      const { result } = renderHook(() => useCardSets())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.cardSets).toHaveLength(2)
      expect(result.current.cardSets[0]).toHaveProperty('id', 'fruits')
      expect(result.current.cardSets[1]).toHaveProperty('id', 'animals')
      expect(result.current.error).toBeNull()
    })

    it('returns error when fetch fails', async () => {
      server.use(
        http.get('/data/memory/card-sets.json', () => {
          return new HttpResponse(null, { status: 500 })
        })
      )

      const { result } = renderHook(() => useCardSets())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.error).toBe('Failed to load card sets')
      expect(result.current.cardSets).toEqual([])
    })
  })

  describe('loadCardSet function', () => {
    it('returns card set on successful fetch', async () => {
      const cardSet = await loadCardSet('fruits')

      expect(cardSet).not.toBeNull()
      expect(cardSet?.id).toBe('fruits')
      expect(cardSet?.pairs).toHaveLength(8)
      expect(cardSet?.previewImage).toBe('/data/memory/fruits/preview.png')
    })

    it('returns null when card set not found', async () => {
      const cardSet = await loadCardSet('nonexistent')
      expect(cardSet).toBeNull()
    })

    it('returns parsed pairs from cards.json', async () => {
      const cardSet = await loadCardSet('fruits')

      expect(cardSet?.pairs[0]).toEqual({
        image: 'apple.png',
        text: 'Apple',
      })
    })
  })
})
