import { GameCard } from './types'

interface CardProps {
  card: GameCard
  onClick: () => void
}

export default function Card({ card, onClick }: CardProps) {
  const isRevealed = card.isFlipped || card.isMatched

  return (
    <button
      onClick={onClick}
      disabled={card.isMatched}
      className={`aspect-square rounded-lg transition-all duration-300 ${
        card.isMatched
          ? 'bg-green-100 border-2 border-green-400'
          : isRevealed
          ? 'bg-white shadow-md'
          : 'bg-blue-500 hover:bg-blue-600 shadow-md'
      }`}
    >
      {isRevealed ? (
        <div className="w-full h-full flex items-center justify-center p-1 sm:p-2">
          {card.type === 'image' ? (
            <img
              src={card.content}
              alt=""
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <span className="text-base sm:text-lg md:text-xl font-medium text-center text-gray-800">
              {card.content}
            </span>
          )}
        </div>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-white text-xl sm:text-2xl md:text-3xl">?</span>
        </div>
      )}
    </button>
  )
}
