import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const games = [
  {
    id: 'memory',
    path: '/memory',
    icon: '🃏',
  },
]

export default function Home() {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        {t('home.welcome')}
      </h1>
      <p className="text-gray-600 mb-8">{t('home.selectGame')}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <Link
            key={game.id}
            to={game.path}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 flex flex-col items-center text-center"
          >
            <span className="text-5xl mb-4">{game.icon}</span>
            <h2 className="text-xl font-semibold text-gray-800">
              {t(`games.${game.id}.title`)}
            </h2>
            <p className="text-gray-600 mt-2">
              {t(`games.${game.id}.description`)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
