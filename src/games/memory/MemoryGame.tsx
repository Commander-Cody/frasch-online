import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useCardSets, loadCardSet } from './useCardSets'
import { CardSet, GameCard, GridSize, GRID_SIZES } from './types'
import CardSetSelector from './CardSetSelector'
import GameBoard from './GameBoard'
import CompletionModal from './CompletionModal'
import { useTimer } from '../../hooks/useTimer'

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
  const timer = useTimer()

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
    timer.reset()
    timer.start()
    setGameState('playing')
  }, [timer])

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
      timer.stop()
      setGameState('completed')
    }
  }, [cards, timer])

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
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary-200 border-t-primary-600" />
        <p className="mt-4 text-gray-600">{t('common.loading')}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    )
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <button
          onClick={handleBackToSelect}
          className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium transition-colors
                     focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded px-1"
        >
          <span aria-hidden="true">←</span> {t('common.back')}
        </button>
        <div className="flex gap-4">
          <div className="bg-white rounded-lg px-4 py-2 shadow-card border border-gray-100">
            <span className="text-gray-500 text-sm">{t('games.memory.moves')}</span>
            <p className="text-xl font-bold text-gray-800">{moves}</p>
          </div>
          {(gameState === 'playing' || gameState === 'completed') && (
            <div className="bg-white rounded-lg px-4 py-2 shadow-card border border-gray-100">
              <span className="text-gray-500 text-sm">{t('games.memory.time')}</span>
              <p className="text-xl font-bold text-gray-800">{timer.time}s</p>
            </div>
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
          time={timer.time}
          onPlayAgain={handlePlayAgain}
          onBack={handleBackToSelect}
        />
      )}
    </div>
  )
}
