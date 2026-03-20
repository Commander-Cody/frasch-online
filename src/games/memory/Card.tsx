import { useTranslation } from 'react-i18next'
import { GameCard } from './types'

interface CardProps {
  card: GameCard
  onClick: () => void
}

export default function Card({ card, onClick }: CardProps) {
  const { t } = useTranslation()
  const isRevealed = card.isFlipped || card.isMatched

  const getAriaLabel = () => {
    if (card.isMatched) {
      return t('games.memory.cardMatched', { content: card.content })
    }
    if (card.isFlipped) {
      return t('games.memory.cardFlipped', { content: card.content })
    }
    return t('games.memory.cardHidden')
  }

  return (
    <button
      onClick={onClick}
      disabled={card.isMatched}
      aria-label={getAriaLabel()}
      aria-pressed={card.isFlipped || card.isMatched}
      className={`
        aspect-square rounded-lg transition-all duration-200 transform
        focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2
        ${card.isMatched
          ? 'bg-gradient-success border-2 border-green-400 cursor-default scale-95'
          : isRevealed
            ? 'bg-white shadow-card'
            : 'bg-gradient-primary hover:bg-gradient-primary-dark shadow-card hover:shadow-card-hover hover:scale-[1.02] active:scale-[0.98]'
        }
      `}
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
          <span className="text-white text-xl sm:text-2xl md:text-3xl font-bold">?</span>
        </div>
      )}
    </button>
  )
}
