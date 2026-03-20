import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import MemoryGame from '../MemoryGame'
import { server } from '../../../test/setup'
import { http, HttpResponse } from 'msw'

const renderWithRouter = () =>
  render(
    <MemoryRouter>
      <MemoryGame />
    </MemoryRouter>
  )

const startGame = async (user: ReturnType<typeof userEvent.setup>) => {
  await waitFor(() => {
    expect(screen.getByText('games.memory.sets.fruits.name')).toBeInTheDocument()
  })
  await user.click(screen.getByText('games.memory.sets.fruits.name'))
}

describe('MemoryGame', () => {
  it('shows loading state initially', () => {
    renderWithRouter()
    expect(screen.getByText('common.loading')).toBeInTheDocument()
  })

  it('shows card set selector when loaded', async () => {
    renderWithRouter()

    await waitFor(() => {
      expect(screen.getByText('games.memory.title')).toBeInTheDocument()
    })

    expect(screen.getByText('games.memory.sets.fruits.name')).toBeInTheDocument()
    expect(screen.getByText('games.memory.sets.animals.name')).toBeInTheDocument()
  })

  it('shows error message when fetch fails', async () => {
    server.use(
      http.get('/data/memory/card-sets.json', () => {
        return new HttpResponse(null, { status: 500 })
      })
    )

    renderWithRouter()

    await waitFor(() => {
      expect(screen.getByText('Failed to load card sets')).toBeInTheDocument()
    })
  })
})

describe('MemoryGame - Game Flow', () => {
  it('initializes game with correct number of cards for 4x4', async () => {
    const user = userEvent.setup()
    renderWithRouter()
    await startGame(user)

    await waitFor(() => {
      const cards = screen.getAllByRole('button')
      const playableCards = cards.filter((c) => c.textContent === '?')
      expect(playableCards).toHaveLength(16)
    })
  })

  it('shows game board after selecting card set', async () => {
    const user = userEvent.setup()
    renderWithRouter()
    await startGame(user)

    await waitFor(() => {
      const backButton = screen.getByRole('button', { name: /common\.back/ })
      expect(backButton).toBeInTheDocument()
    })
  })

  it('flips card on click', async () => {
    const user = userEvent.setup()
    renderWithRouter()
    await startGame(user)

    await waitFor(() => {
      expect(screen.getAllByRole('button').filter((c) => c.textContent === '?')).toHaveLength(16)
    })

    const cards = screen.getAllByRole('button').filter((c) => c.textContent === '?')
    await user.click(cards[0])

    await waitFor(() => {
      const revealedCards = screen.getAllByRole('button').filter(
        (c) => !c.textContent?.includes('?')
      )
      expect(revealedCards.length).toBeGreaterThanOrEqual(1)
    })
  })

  it('increments moves counter when two cards flipped', async () => {
    const user = userEvent.setup()
    renderWithRouter()
    await startGame(user)

    await waitFor(() => {
      expect(screen.getAllByRole('button').filter((c) => c.textContent === '?')).toHaveLength(16)
    })

    const cards = screen.getAllByRole('button').filter((c) => c.textContent === '?')
    await user.click(cards[0])
    await user.click(cards[1])

    await waitFor(() => {
      const movesLabel = screen.getByText('games.memory.moves')
      const movesContainer = movesLabel.closest('div')
      const movesValue = movesContainer?.querySelector('p')
      expect(movesValue?.textContent).toBe('1')
    })
  })

  it('returns to selector on back button click', async () => {
    const user = userEvent.setup()
    renderWithRouter()
    await startGame(user)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /common\.back/ })).toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: /common\.back/ }))

    await waitFor(() => {
      expect(screen.getByText('games.memory.selectSet')).toBeInTheDocument()
    })
  })
})

describe('MemoryGame - Completion', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows completion modal when all cards matched', async () => {
    server.use(
      http.get('/data/memory/fruits/cards.json', () => {
        return HttpResponse.json([
          { image: 'a.png', text: 'A' },
          { image: 'b.png', text: 'B' },
        ])
      })
    )

    vi.spyOn(Math, 'random').mockReturnValue(0.5)

    const user = userEvent.setup()
    renderWithRouter()

    await waitFor(() => {
      expect(screen.getByText('games.memory.sets.fruits.name')).toBeInTheDocument()
    })

    await user.click(screen.getByText('games.memory.sets.fruits.name'))

    await waitFor(() => {
      const questionCards = screen.getAllByRole('button').filter((c) => c.textContent === '?')
      expect(questionCards).toHaveLength(4)
    })

    const cards = screen.getAllByRole('button').filter((c) => 
      c.className.includes('aspect-square')
    )

    await user.click(cards[0])
    await user.click(cards[1])
    await new Promise((r) => setTimeout(r, 600))

    await user.click(cards[2])
    await user.click(cards[3])
    await new Promise((r) => setTimeout(r, 600))

    await waitFor(() => {
      expect(screen.getByText('games.memory.completed')).toBeInTheDocument()
    })
  }, 10000)
})
