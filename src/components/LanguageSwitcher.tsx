import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const NorthFrisianFlag = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
    <rect y="0" width="60" height="13.33" fill="#FFD700" />
    <rect y="13.33" width="60" height="13.33" fill="#DC143C" />
    <rect y="26.66" width="60" height="13.33" fill="#003399" />
  </svg>
)

const languages = [
  { code: 'frr', name: 'Frasch', Flag: () => <NorthFrisianFlag className="w-5 h-3.5" /> },
  { code: 'en', name: 'English', Flag: () => <span className="text-lg leading-none" aria-hidden="true">🇬🇧</span> },
  { code: 'de', name: 'Deutsch', Flag: () => <span className="text-lg leading-none" aria-hidden="true">🇩🇪</span> },
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen && listRefs.current[focusedIndex]) {
      listRefs.current[focusedIndex]?.focus()
    }
  }, [isOpen, focusedIndex])

  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0]

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (isOpen) {
          i18n.changeLanguage(languages[focusedIndex].code)
          setIsOpen(false)
          buttonRef.current?.focus()
        } else {
          setIsOpen(true)
          setFocusedIndex(languages.findIndex((l) => l.code === i18n.language))
        }
        break
      case 'ArrowDown':
        e.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          setFocusedIndex(0)
        } else {
          setFocusedIndex((prev) => (prev + 1) % languages.length)
        }
        break
      case 'ArrowUp':
        e.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          setFocusedIndex(languages.length - 1)
        } else {
          setFocusedIndex((prev) => (prev - 1 + languages.length) % languages.length)
        }
        break
      case 'Escape':
        setIsOpen(false)
        buttonRef.current?.focus()
        break
    }
  }

  const selectLanguage = (code: string) => {
    i18n.changeLanguage(code)
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setIsOpen(!isOpen)
          setFocusedIndex(languages.findIndex((l) => l.code === i18n.language))
        }}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Current language: ${currentLang.name}. Select language.`}
        className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg bg-white text-sm
                   hover:border-primary-400 hover:bg-primary-50 transition-all duration-200
                   focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      >
        <currentLang.Flag />
        <span>{currentLang.name}</span>
        <svg className="w-4 h-4 ml-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute z-10 mt-1 w-full border border-gray-200 rounded-lg bg-white shadow-lg overflow-hidden"
        >
          {languages.map((lang, index) => (
            <li key={lang.code}>
              <button
                ref={(el) => { listRefs.current[index] = el }}
                type="button"
                role="option"
                aria-selected={lang.code === i18n.language}
                onClick={() => selectLanguage(lang.code)}
                className={`flex items-center gap-2 w-full px-3 py-2.5 text-sm text-left transition-colors
                           ${lang.code === i18n.language 
                             ? 'bg-primary-50 text-primary-700' 
                             : 'hover:bg-gray-50'
                           }
                           focus:bg-primary-50 focus:text-primary-700 focus:outline-none`}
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
