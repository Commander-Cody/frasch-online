import { useState, useEffect } from 'react'
import { CardSet } from './types'

const CARD_SETS_URL = '/data/memory/card-sets.json'

export function useCardSets() {
  const [cardSets, setCardSets] = useState<CardSet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCardSets() {
      try {
        const response = await fetch(CARD_SETS_URL)
        if (!response.ok) {
          throw new Error('Failed to load card sets')
        }
        const data = await response.json()
        setCardSets(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchCardSets()
  }, [])

  return { cardSets, loading, error }
}

export async function loadCardSet(setId: string): Promise<CardSet | null> {
  try {
    const response = await fetch(`/data/memory/${setId}/cards.json`)
    if (!response.ok) {
      throw new Error('Failed to load card set')
    }
    const pairs = await response.json()
    return {
      id: setId,
      name: setId,
      pairs,
      previewImage: `/data/memory/${setId}/preview.png`,
    }
  } catch {
    return null
  }
}
