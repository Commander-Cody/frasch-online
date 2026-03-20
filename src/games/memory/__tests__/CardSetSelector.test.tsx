import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CardSetSelector from '../CardSetSelector'
import { GridSize } from '../types'
import { mockCardSets } from '../../../test/mocks/cardSets'

describe('CardSetSelector', () => {
  const defaultProps = {
    cardSets: mockCardSets,
    selectedSize: '4x4' as GridSize,
    onSizeChange: vi.fn(),
    onStart: vi.fn(),
  }

  it('renders all card sets', () => {
    render(<CardSetSelector {...defaultProps} />)

    expect(screen.getByText('games.memory.sets.fruits.name')).toBeInTheDocument()
    expect(screen.getByText('games.memory.sets.animals.name')).toBeInTheDocument()
  })

  it('shows pair count for each card set', () => {
    render(<CardSetSelector {...defaultProps} />)

    expect(screen.getByText((content) => content.includes('8') && content.includes('games.memory.pairs'))).toBeInTheDocument()
    expect(screen.getByText((content) => content.includes('12') && content.includes('games.memory.pairs'))).toBeInTheDocument()
  })

  it('renders all grid size buttons', () => {
    render(<CardSetSelector {...defaultProps} />)

    expect(screen.getByRole('button', { name: '4×4' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '4×6' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '6×6' })).toBeInTheDocument()
  })

  it('highlights selected size', () => {
    render(<CardSetSelector {...defaultProps} />)

    const selectedButton = screen.getByRole('button', { name: '4×4' })
    expect(selectedButton).toHaveClass('bg-gradient-primary')
    expect(selectedButton).toHaveClass('text-white')
  })

  it('does not highlight unselected sizes', () => {
    render(<CardSetSelector {...defaultProps} />)

    const unselectedButton = screen.getByRole('button', { name: '4×6' })
    expect(unselectedButton).not.toHaveClass('bg-gradient-primary')
    expect(unselectedButton).toHaveClass('bg-white')
  })

  it('calls onSizeChange when size button clicked', async () => {
    const user = userEvent.setup()
    const onSizeChange = vi.fn()

    render(<CardSetSelector {...defaultProps} onSizeChange={onSizeChange} />)
    await user.click(screen.getByRole('button', { name: '4×6' }))

    expect(onSizeChange).toHaveBeenCalledWith('4x6')
  })

  it('calls onStart with setId and size when card set clicked', async () => {
    const user = userEvent.setup()
    const onStart = vi.fn()

    render(<CardSetSelector {...defaultProps} onStart={onStart} />)
    await user.click(screen.getByText('games.memory.sets.fruits.name'))

    expect(onStart).toHaveBeenCalledWith('fruits', '4x4')
  })

  it('calls onStart with currently selected size', async () => {
    const user = userEvent.setup()
    const onStart = vi.fn()

    render(<CardSetSelector {...defaultProps} selectedSize="6x6" onStart={onStart} />)
    await user.click(screen.getByText('games.memory.sets.animals.name'))

    expect(onStart).toHaveBeenCalledWith('animals', '6x6')
  })

  it('shows no card sets message when empty', () => {
    render(<CardSetSelector {...defaultProps} cardSets={[]} />)

    expect(screen.getByText('games.memory.noSetsAvailable')).toBeInTheDocument()
  })

  it('renders preview images for card sets', () => {
    render(<CardSetSelector {...defaultProps} />)

    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(2)
    expect(images[0]).toHaveAttribute('src', '/data/memory/fruits/preview.png')
  })
})
