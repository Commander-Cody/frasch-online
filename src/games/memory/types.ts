export interface CardPair {
  image: string
  text: string
}

export interface CardSet {
  id: string
  name: string
  pairs: CardPair[]
  previewImage: string
}

export interface GameCard {
  id: string
  type: 'image' | 'text'
  pairId: number
  content: string
  isFlipped: boolean
  isMatched: boolean
}

export type GridSize = '4x4' | '4x6' | '6x6'

export interface GridSizeOption {
  value: GridSize
  label: string
  pairs: number
}

export const GRID_SIZES: GridSizeOption[] = [
  { value: '4x4', label: '4×4', pairs: 8 },
  { value: '4x6', label: '4×6', pairs: 12 },
  { value: '6x6', label: '6×6', pairs: 18 },
]
