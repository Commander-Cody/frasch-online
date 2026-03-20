import { useTranslation } from 'react-i18next'
import { CardSet, GridSize, GRID_SIZES } from './types'

interface CardSetSelectorProps {
  cardSets: CardSet[]
  selectedSize: GridSize
  onSizeChange: (size: GridSize) => void
  onStart: (setId: string, size: GridSize) => void
}

export default function CardSetSelector({
  cardSets,
  selectedSize,
  onSizeChange,
  onStart,
}: CardSetSelectorProps) {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
        {t('games.memory.title')}
      </h1>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          {t('games.memory.selectSize')}
        </h2>
        <div className="flex flex-wrap gap-3">
          {GRID_SIZES.map((size) => (
            <button
              key={size.value}
              onClick={() => onSizeChange(size.value)}
              aria-pressed={selectedSize === size.value}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200
                focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2
                ${selectedSize === size.value
                  ? 'bg-gradient-primary text-white shadow-soft'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-400 hover:text-primary-600'
                }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      <h2 className="text-lg font-semibold text-gray-700 mb-3">
        {t('games.memory.selectSet')}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardSets.map((set) => (
          <button
            key={set.id}
            onClick={() => onStart(set.id, selectedSize)}
            className="card-interactive p-4 text-left group text-inherit"
          >
            <div className="aspect-video bg-gradient-to-br from-gray-50 to-primary-50 rounded-lg mb-3 overflow-hidden flex items-center justify-center border border-gray-100">
              <img
                src={set.previewImage}
                alt={t(`games.memory.sets.${set.id}.name`)}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
            <h3 className="text-lg font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
              {t(`games.memory.sets.${set.id}.name`)}
            </h3>
            <p className="text-sm text-gray-500">
              {set.pairs.length} {t('games.memory.pairs')}
            </p>
          </button>
        ))}
      </div>

      {cardSets.length === 0 && (
        <p className="text-gray-500 text-center py-8">{t('games.memory.noSetsAvailable')}</p>
      )}
    </div>
  )
}
