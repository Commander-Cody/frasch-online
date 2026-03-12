import { useTranslation } from 'react-i18next'

interface CompletionModalProps {
  moves: number
  time: number
  onPlayAgain: () => void
  onBack: () => void
}

export default function CompletionModal({
  moves,
  time,
  onPlayAgain,
  onBack,
}: CompletionModalProps) {
  const { t } = useTranslation()

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 max-w-sm w-full text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {t('games.memory.completed')}
        </h2>
        <div className="flex justify-center gap-8 mb-6">
          <div>
            <p className="text-3xl font-bold text-blue-600">{moves}</p>
            <p className="text-sm text-gray-500">{t('games.memory.moves')}</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600">{time}s</p>
            <p className="text-sm text-gray-500">{t('games.memory.time')}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onPlayAgain}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {t('games.memory.playAgain')}
          </button>
          <button
            onClick={onBack}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            {t('games.memory.backToSets')}
          </button>
        </div>
      </div>
    </div>
  )
}
