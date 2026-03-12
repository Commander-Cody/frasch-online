import { GameCard, GridSize } from './types'
import Card from './Card'

interface GameBoardProps {
  cards: GameCard[]
  gridSize: GridSize
  onCardClick: (cardId: string) => void
}

const gridCols: Record<GridSize, string> = {
  '4x4': 'grid-cols-4',
  '4x6': 'grid-cols-4 sm:grid-cols-6',
  '6x6': 'grid-cols-4 sm:grid-cols-6',
}

export default function GameBoard({
  cards,
  gridSize,
  onCardClick,
}: GameBoardProps) {
  return (
    <div className={`grid ${gridCols[gridSize]} gap-2 sm:gap-3`}>
      {cards.map((card) => (
        <Card key={card.id} card={card} onClick={() => onCardClick(card.id)} />
      ))}
    </div>
  )
}
