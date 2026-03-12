# Specification: Web Games Hub

## Site Overview
- **Purpose**: Hub linking to browser games, starting with Memory
- **Tech**: React + Tailwind CSS, mobile-first responsive design
- **Languages**: English, German, North Frisian
- **Style**: Modern/minimal
- **Hosting**: Self-hosted
- **Accounts**: None required

## Homepage
- Grid of game cards, each linking to a game
- Language switcher (EN/DE/Frisian)
- Simple, clean navigation

## Memory Game

### Pair format
- Image ↔ Text (text is card set content, not translated)

### Card set selection
- Grid view before game starts

### Difficulty
- Card count options (e.g., 4×4, 6×6 grid)

### Completion
- Stats display (time, moves) + celebration animation

### Card images
- Raster (PNG/JPG)

## Content Management

### Card sets location
- Stored in separate `data/` folder
- Loaded dynamically, no rebuild needed when adding sets

### Each card set folder contains
```
data/
  card-set-name/
    cards.yaml       # pairs of image filename + text
    preview.png      # thumbnail for set selection
    image1.png       # individual image files
    image2.jpg
    ...
```

### cards.yaml format
```yaml
pairs:
  - image: image1.png
    text: "Example text"
  - image: image2.png
    text: "Another text"
```

### Adding new card sets
- Drop new folder into `data/`
- No code changes required

## Future Games
- Quiz/trivia games
- Word games
