import { CardSet, CardPair } from '../../games/memory/types'

export const mockPairs: CardPair[] = [
  { image: 'apple.png', text: 'Apple' },
  { image: 'banana.png', text: 'Banana' },
  { image: 'cherry.png', text: 'Cherry' },
  { image: 'dog.png', text: 'Dog' },
  { image: 'elephant.png', text: 'Elephant' },
  { image: 'flower.png', text: 'Flower' },
  { image: 'guitar.png', text: 'Guitar' },
  { image: 'house.png', text: 'House' },
  { image: 'icecream.png', text: 'Ice Cream' },
  { image: 'jungle.png', text: 'Jungle' },
  { image: 'kite.png', text: 'Kite' },
  { image: 'lemon.png', text: 'Lemon' },
  { image: 'moon.png', text: 'Moon' },
  { image: 'nest.png', text: 'Nest' },
  { image: 'orange.png', text: 'Orange' },
  { image: 'piano.png', text: 'Piano' },
  { image: 'queen.png', text: 'Queen' },
  { image: 'rainbow.png', text: 'Rainbow' },
]

export const mockCardSets: CardSet[] = [
  {
    id: 'fruits',
    name: 'Fruits',
    pairs: mockPairs.slice(0, 8),
    previewImage: '/data/memory/fruits/preview.png',
  },
  {
    id: 'animals',
    name: 'Animals',
    pairs: mockPairs.slice(0, 12),
    previewImage: '/data/memory/animals/preview.png',
  },
]

export const smallMockPairs: CardPair[] = [
  { image: 'one.png', text: 'One' },
  { image: 'two.png', text: 'Two' },
  { image: 'three.png', text: 'Three' },
  { image: 'four.png', text: 'Four' },
]
