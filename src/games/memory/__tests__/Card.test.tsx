import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Card from '../Card'
import { GameCard } from '../types'

const createCard = (overrides: Partial<GameCard> = {}): GameCard => ({
  id: 'test-card',
  type: 'text',
  pairId: 0,
  content: 'Test Content',
  isFlipped: false,
  isMatched: false,
  ...overrides,
})

describe('Card', () => {
  it('shows question mark when face down', () => {
    const card = createCard()
    render(<Card card={card} onClick={() => {}} />)

    expect(screen.getByText('?')).toBeInTheDocument()
    expect(screen.queryByText('Test Content')).not.toBeInTheDocument()
  })

  it('shows content when flipped', () => {
    const card = createCard({ isFlipped: true })
    render(<Card card={card} onClick={() => {}} />)

    expect(screen.getByText('Test Content')).toBeInTheDocument()
    expect(screen.queryByText('?')).not.toBeInTheDocument()
  })

  it('shows content when matched', () => {
    const card = createCard({ isMatched: true })
    render(<Card card={card} onClick={() => {}} />)

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('renders image for image-type cards', () => {
    const card = createCard({
      type: 'image',
      content: '/images/test.png',
      isFlipped: true,
    })
    render(<Card card={card} onClick={() => {}} />)

    const img = document.querySelector('img')
    expect(img).toHaveAttribute('src', '/images/test.png')
  })

  it('renders text for text-type cards', () => {
    const card = createCard({ type: 'text', isFlipped: true })
    render(<Card card={card} onClick={() => {}} />)

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('has matched styling when matched', () => {
    const card = createCard({ isMatched: true })
    render(<Card card={card} onClick={() => {}} />)

    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gradient-success')
    expect(button).toHaveClass('border-green-400')
  })

  it('has blue gradient styling when face down', () => {
    const card = createCard()
    render(<Card card={card} onClick={() => {}} />)

    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gradient-primary')
  })

  it('has white styling when flipped but not matched', () => {
    const card = createCard({ isFlipped: true })
    render(<Card card={card} onClick={() => {}} />)

    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-white')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const card = createCard()

    render(<Card card={card} onClick={onClick} />)
    await user.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when matched', () => {
    const card = createCard({ isMatched: true })
    render(<Card card={card} onClick={() => {}} />)

    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('is not disabled when flipped but not matched', () => {
    const card = createCard({ isFlipped: true, isMatched: false })
    render(<Card card={card} onClick={() => {}} />)

    const button = screen.getByRole('button')
    expect(button).not.toBeDisabled()
  })

  it('does not call onClick when matched', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const card = createCard({ isMatched: true })

    render(<Card card={card} onClick={onClick} />)
    await user.click(screen.getByRole('button'))

    expect(onClick).not.toHaveBeenCalled()
  })
})
