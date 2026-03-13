import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GameBoard from '../GameBoard'
import { GameCard } from '../types'

const createCards = (count: number): GameCard[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `card-${i}`,
    type: i % 2 === 0 ? 'image' : 'text',
    pairId: Math.floor(i / 2),
    content: `Content ${i}`,
    isFlipped: false,
    isMatched: false,
  }))

describe('GameBoard', () => {
  it('renders all cards', () => {
    const cards = createCards(16)
    render(<GameBoard cards={cards} gridSize="4x4" onCardClick={() => {}} />)

    expect(screen.getAllByRole('button')).toHaveLength(16)
  })

  it('calls onCardClick with correct card id', async () => {
    const user = userEvent.setup()
    const onCardClick = vi.fn()
    const cards = createCards(4)

    render(<GameBoard cards={cards} gridSize="4x4" onCardClick={onCardClick} />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[0])

    expect(onCardClick).toHaveBeenCalledWith('card-0')
  })

  describe('grid classes', () => {
    it('applies grid-cols-4 for 4x4', () => {
      const cards = createCards(16)
      const { container } = render(
        <GameBoard cards={cards} gridSize="4x4" onCardClick={() => {}} />
      )

      const grid = container.querySelector('.grid')
      expect(grid).toHaveClass('grid-cols-4')
    })

    it('applies correct classes for 4x6', () => {
      const cards = createCards(24)
      const { container } = render(
        <GameBoard cards={cards} gridSize="4x6" onCardClick={() => {}} />
      )

      const grid = container.querySelector('.grid')
      expect(grid).toHaveClass('grid-cols-4')
      expect(grid).toHaveClass('sm:grid-cols-6')
    })

    it('applies correct classes for 6x6', () => {
      const cards = createCards(36)
      const { container } = render(
        <GameBoard cards={cards} gridSize="6x6" onCardClick={() => {}} />
      )

      const grid = container.querySelector('.grid')
      expect(grid).toHaveClass('grid-cols-4')
      expect(grid).toHaveClass('sm:grid-cols-6')
    })
  })
})
