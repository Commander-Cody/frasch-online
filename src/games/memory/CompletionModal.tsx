import { useEffect, useRef } from 'react'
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
  const modalRef = useRef<HTMLDivElement>(null)
  const playAgainRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    playAgainRef.current?.focus()

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPlayAgain()
      }
    }
    document.addEventListener('keydown', handleEscape)

    const previousActiveElement = document.activeElement as HTMLElement
    return () => {
      document.removeEventListener('keydown', handleEscape)
      previousActiveElement?.focus()
    }
  }, [onPlayAgain])

  useEffect(() => {
    const modal = modalRef.current
    if (!modal) return

    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement?.focus()
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement?.focus()
      }
    }

    modal.addEventListener('keydown', handleTab)
    return () => modal.removeEventListener('keydown', handleTab)
  }, [])

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm w-full text-center"
      >
        <div className="text-5xl mb-4" aria-hidden="true">🎉</div>
        <h2
          id="completion-title"
          className="text-2xl font-bold text-gray-800 mb-6"
        >
          {t('games.memory.completed')}
        </h2>
        <div className="flex justify-center gap-8 mb-8">
          <div className="bg-primary-50 rounded-xl px-4 py-3">
            <p className="text-3xl font-bold text-primary-600">{moves}</p>
            <p className="text-sm text-gray-500 mt-1">{t('games.memory.moves')}</p>
          </div>
          <div className="bg-primary-50 rounded-xl px-4 py-3">
            <p className="text-3xl font-bold text-primary-600">{time}s</p>
            <p className="text-sm text-gray-500 mt-1">{t('games.memory.time')}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            ref={playAgainRef}
            onClick={onPlayAgain}
            className="btn-primary"
          >
            {t('games.memory.playAgain')}
          </button>
          <button
            onClick={onBack}
            className="btn-secondary"
          >
            {t('games.memory.backToSets')}
          </button>
        </div>
      </div>
    </div>
  )
}
