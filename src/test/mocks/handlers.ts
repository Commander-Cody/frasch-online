import { http, HttpResponse, delay } from 'msw'
import { mockCardSets, mockPairs, smallMockPairs } from './cardSets'

export const handlers = [
  http.get('/data/memory/card-sets.json', async () => {
    await delay(50)
    return HttpResponse.json(mockCardSets)
  }),

  http.get('/data/memory/fruits/cards.json', async () => {
    await delay(30)
    return HttpResponse.json(mockPairs.slice(0, 8))
  }),

  http.get('/data/memory/animals/cards.json', async () => {
    await delay(30)
    return HttpResponse.json(mockPairs.slice(0, 12))
  }),

  http.get('/data/memory/small/cards.json', async () => {
    await delay(30)
    return HttpResponse.json(smallMockPairs)
  }),

  http.get('/data/memory/nonexistent/cards.json', () => {
    return new HttpResponse(null, { status: 404 })
  }),
]
