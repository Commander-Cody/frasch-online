# Architecture: Web Games Hub

## Project Structure

```
web-games/
├── public/
│   └── data/
│       └── memory/
│           └── {card-set-name}/
│               ├── cards.json      # [{"image": "img.png", "text": "..."}, ...]
│               ├── preview.png
│               └── *.png/jpg
├── src/
│   ├── components/
│   │   ├── LanguageSwitcher.tsx
│   │   ├── GameCard.tsx
│   │   └── Layout.tsx
│   ├── games/
│   │   └── memory/
│   │       ├── MemoryGame.tsx
│   │       ├── CardSetSelector.tsx
│   │       ├── GameBoard.tsx
│   │       ├── Card.tsx
│   │       ├── CompletionModal.tsx
│   │       └── types.ts
│   ├── i18n/
│   │   ├── en.json
│   │   ├── de.json
│   │   └── frr.json
│   ├── hooks/
│   │   └── useCardSets.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Technical Stack

| Concern | Choice |
|---------|--------|
| Build tool | Vite |
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| i18n | react-i18next |
| Card data format | JSON (easy to edit, no parser needed) |

## Memory Game Logic

### Grid Sizes
- 4×4 (8 pairs)
- 4×6 (12 pairs)
- 6×6 (18 pairs)

### Pair Selection
Random subset from available pairs in card set

### Gameplay Flow
1. Cards shuffled and dealt to grid
2. Player flips two cards
3. Match → stay face-up; No match → flip back
4. Track moves and time
5. Win → show stats + celebration

## cards.json Format

```json
[
  { "image": "cat.png", "text": "Cat" },
  { "image": "dog.png", "text": "Dog" }
]
```

## i18n Keys (Examples)

```json
{
  "games.memory.title": "Memory",
  "games.memory.selectSet": "Choose a card set",
  "games.memory.selectSize": "Choose grid size",
  "games.memory.moves": "Moves",
  "games.memory.time": "Time",
  "games.memory.playAgain": "Play Again"
}
```

## Implementation Order

1. Project setup (Vite + React + Tailwind + TypeScript)
2. Routing + Layout component
3. Homepage with game grid
4. i18n setup with language switcher
5. Memory game infrastructure (card set loading)
6. Card set selector UI
7. Game board + card components
8. Game logic (matching, moves, timer)
9. Completion modal
10. Sample card set for testing
11. Styling polish
