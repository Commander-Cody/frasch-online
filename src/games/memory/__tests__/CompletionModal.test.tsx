import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CompletionModal from '../CompletionModal'

describe('CompletionModal', () => {
  const defaultProps = {
    moves: 12,
    time: 45,
    onPlayAgain: vi.fn(),
    onBack: vi.fn(),
  }

  it('renders moves stat', () => {
    render(<CompletionModal {...defaultProps} />)

    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('games.memory.moves')).toBeInTheDocument()
  })

  it('renders time stat', () => {
    render(<CompletionModal {...defaultProps} />)

    expect(screen.getByText('45s')).toBeInTheDocument()
    expect(screen.getByText('games.memory.time')).toBeInTheDocument()
  })

  it('renders completion title', () => {
    render(<CompletionModal {...defaultProps} />)

    expect(screen.getByText('games.memory.completed')).toBeInTheDocument()
  })

  it('calls onPlayAgain when Play Again clicked', async () => {
    const user = userEvent.setup()
    const onPlayAgain = vi.fn()

    render(<CompletionModal {...defaultProps} onPlayAgain={onPlayAgain} />)
    await user.click(screen.getByText('games.memory.playAgain'))

    expect(onPlayAgain).toHaveBeenCalledTimes(1)
  })

  it('calls onBack when Back button clicked', async () => {
    const user = userEvent.setup()
    const onBack = vi.fn()

    render(<CompletionModal {...defaultProps} onBack={onBack} />)
    await user.click(screen.getByText('games.memory.backToSets'))

    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('renders celebration emoji', () => {
    render(<CompletionModal {...defaultProps} />)

    expect(screen.getByText('🎉')).toBeInTheDocument()
  })

  it('renders with zero values', () => {
    render(<CompletionModal {...defaultProps} moves={0} time={0} />)

    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('0s')).toBeInTheDocument()
  })
})
