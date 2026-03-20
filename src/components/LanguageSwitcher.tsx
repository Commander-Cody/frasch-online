import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const NorthFrisianFlag = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 60 40" className={className}>
    <rect y="0" width="60" height="13.33" fill="#FFD700" />
    <rect y="13.33" width="60" height="13.33" fill="#DC143C" />
    <rect y="26.66" width="60" height="13.33" fill="#003399" />
  </svg>
)

const languages = [
  { code: 'frr', name: 'Frasch', Flag: () => <NorthFrisianFlag className="w-5 h-3.5" /> },
  { code: 'en', name: 'English', Flag: () => <span className="text-lg leading-none">🇬🇧</span> },
  { code: 'de', name: 'Deutsch', Flag: () => <span className="text-lg leading-none">🇩🇪</span> },
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <currentLang.Flag />
        <span>{currentLang.name}</span>
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full border border-gray-300 rounded-md bg-white shadow-lg">
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                type="button"
                onClick={() => {
                  i18n.changeLanguage(lang.code)
                  setIsOpen(false)
                }}
                className={`flex items-center gap-2 w-full px-3 py-2 text-sm text-left hover:bg-gray-100 ${
                  lang.code === i18n.language ? 'bg-gray-50' : ''
                }`}
              >
                <lang.Flag />
                <span>{lang.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
