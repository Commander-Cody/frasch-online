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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {t('games.memory.title')}
      </h1>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          {t('games.memory.selectSize')}
        </h2>
        <div className="flex gap-3">
          {GRID_SIZES.map((size) => (
            <button
              key={size.value}
              onClick={() => onSizeChange(size.value)}
              className={`px-4 py-2 rounded-md border ${
                selectedSize === size.value
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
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
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 text-left"
          >
            <div className="aspect-video bg-gray-100 rounded-md mb-3 overflow-hidden flex items-center justify-center">
              <img
                src={set.previewImage}
                alt={t(`games.memory.sets.${set.id}.name`)}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
            <h3 className="text-lg font-medium text-gray-800">{t(`games.memory.sets.${set.id}.name`)}</h3>
            <p className="text-sm text-gray-500">{set.pairs.length} {t('games.memory.pairs')}</p>
          </button>
        ))}
      </div>

      {cardSets.length === 0 && (
        <p className="text-gray-500 text-center py-8">{t('games.memory.noSetsAvailable')}</p>
      )}
    </div>
  )
}
