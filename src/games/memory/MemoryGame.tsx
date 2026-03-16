import { useState, useEffect, useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useCardSets, loadCardSet } from './useCardSets'
import { CardSet, GameCard, GridSize, GRID_SIZES } from './types'
import CardSetSelector from './CardSetSelector'
import GameBoard from './GameBoard'
import CompletionModal from './CompletionModal'

type GameState = 'select' | 'playing' | 'completed'

export default function MemoryGame() {
  const { t } = useTranslation()
  const { cardSets, loading, error } = useCardSets()
  const [gameState, setGameState] = useState<GameState>('select')
  const [selectedSet, setSelectedSet] = useState<CardSet | null>(null)
  const [selectedSize, setSelectedSize] = useState<GridSize>('4x4')
  const [cards, setCards] = useState<GameCard[]>([])
  const [flippedCards, setFlippedCards] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [currentTime, setCurrentTime] = useState<number>(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const currentGridSize = GRID_SIZES.find((s) => s.value === selectedSize)

  const initializeGame = useCallback(async (setId: string, size: GridSize) => {
    const cardSet = await loadCardSet(setId)
    if (!cardSet) return

    setSelectedSet(cardSet)

    const gridSize = GRID_SIZES.find((s) => s.value === size)
    if (!gridSize) return

    const shuffledPairs = [...cardSet.pairs].sort(() => Math.random() - 0.5)
    const selectedPairs = shuffledPairs.slice(0, gridSize.pairs)

    const gameCards: GameCard[] = []
    selectedPairs.forEach((pair, index) => {
      gameCards.push({
        id: `img-${index}`,
        type: 'image',
        pairId: index,
        content: `/data/memory/${setId}/${pair.image}`,
        isFlipped: false,
        isMatched: false,
      })
      gameCards.push({
        id: `txt-${index}`,
        type: 'text',
        pairId: index,
        content: pair.text,
        isFlipped: false,
        isMatched: false,
      })
    })

    setCards(gameCards.sort(() => Math.random() - 0.5))
    setFlippedCards([])
    setMoves(0)
    setStartTime(Date.now())
    setEndTime(null)
    setGameState('playing')
  }, [])

  const handleCardClick = (cardId: string) => {
    if (flippedCards.length >= 2) return

    const card = cards.find((c) => c.id === cardId)
    if (!card || card.isFlipped || card.isMatched) return

    const newFlipped = [...flippedCards, cardId]
    setFlippedCards(newFlipped)

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
    )

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1)

      const [first, second] = newFlipped.map((id) =>
        cards.find((c) => c.id === id)
      )

      if (first && second && first.pairId === second.pairId) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.pairId === first.pairId ? { ...c, isMatched: true } : c
            )
          )
          setFlippedCards([])
        }, 500)
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first?.id || c.id === second?.id
                ? { ...c, isFlipped: false }
                : c
            )
          )
          setFlippedCards([])
        }, 1000)
      }
    }
  }

  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.isMatched)) {
      setEndTime(Date.now())
      setGameState('completed')
    }
  }, [cards])

  useEffect(() => {
    if (gameState === 'playing' && startTime) {
      timerRef.current = setInterval(() => {
        setCurrentTime(Date.now())
      }, 100)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [gameState, startTime])

  const handlePlayAgain = () => {
    if (selectedSet) {
      initializeGame(selectedSet.id, selectedSize)
    }
  }

  const handleBackToSelect = () => {
    setGameState('select')
    setSelectedSet(null)
    setCards([])
  }

  const handleStartGame = (setId: string, size: GridSize) => {
    initializeGame(setId, size)
  }

  if (loading) {
    return <div className="text-center py-8">{t('common.loading')}</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>
  }

  if (gameState === 'select') {
    return (
      <CardSetSelector
        cardSets={cardSets}
        selectedSize={selectedSize}
        onSizeChange={setSelectedSize}
        onStart={handleStartGame}
      />
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handleBackToSelect}
          className="text-blue-600 hover:text-blue-800"
        >
          ← {t('common.back')}
        </button>
        <div className="flex gap-4 text-sm sm:text-base">
          <span className="text-gray-700">
            {t('games.memory.moves')}: {moves}
          </span>
          {startTime && (
            <span className="text-gray-700">
              {t('games.memory.time')}:{' '}
              {endTime
                ? Math.floor((endTime - startTime) / 1000)
                : Math.floor((currentTime - startTime) / 1000)}
              s
            </span>
          )}
        </div>
      </div>

      <GameBoard
        cards={cards}
        gridSize={currentGridSize?.value || '4x4'}
        onCardClick={handleCardClick}
      />

      {gameState === 'completed' && (
        <CompletionModal
          moves={moves}
          time={endTime && startTime ? Math.floor((endTime - startTime) / 1000) : 0}
          onPlayAgain={handlePlayAgain}
          onBack={handleBackToSelect}
        />
      )}
    </div>
  )
}
