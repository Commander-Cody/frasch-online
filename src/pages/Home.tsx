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
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
        {t('home.welcome')}
      </h1>
      <p className="text-gray-600 mb-8 text-lg">{t('home.selectGame')}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <Link
            key={game.id}
            to={game.path}
            className="card-interactive p-6 flex flex-col items-center text-center group"
          >
            <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">
              {game.icon}
            </span>
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">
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
