import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-page">
      <header className="bg-white/80 backdrop-blur-sm border-b border-primary-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link 
            to="/" 
            className="text-xl font-bold text-gray-800 hover:text-primary-600 transition-colors focus-visible:rounded"
          >
            Frasch Game Hub
          </Link>
          <LanguageSwitcher />
        </div>
        <div className="h-1 bg-gradient-primary" />
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
    </div>
  )
}
