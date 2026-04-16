# Snake Game

A modern React-based Snake game with multiplayer arena mechanics, score persistence, and visual effects.

## Features

- **Canvas-based rendering**: Smooth 60fps gameplay using HTML5 Canvas
- **Multiple snake types**: Choose from Classic, Neon, or Pixel style snakes
- **Score persistence**: LocalStorage stores your top 10 scores
- **Multi-snake arena**: Face off against AI snakes - eat smaller ones for points, avoid larger ones
- **Game controls**: Start, Pause, Resume, and Restart functionality
- **Visual effects**: Food blink animation, death animation, score feedback

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

### Controls

- **Arrow Keys**: Move the snake
- **Space / Enter**: Start game / Resume from pause
- **Pause Button**: Pause the game

### Game Rules

1. Use arrow keys to control your snake
2. Eat food (red dots) to grow and earn points
3. In the arena:
   - Eat AI snakes smaller than you for bonus points
   - Avoid AI snakes larger than or equal to your size
   - Equal-sized collision results in death
4. Don't hit the walls (you'll wrap around) or yourself
5. Your score is saved automatically when the game ends

## Project Structure

```
src/
├── components/
│   ├── Game.jsx         # Main game component with Canvas
│   ├── GameControls.jsx # Start/Pause/Resume buttons
│   ├── ScoreBoard.jsx   # Score display and history
│   └── SnakeSelector.jsx # Snake type selection
├── utils/
│   ├── gameConstants.js # Game config, snake types, AI logic
│   └── scoreStorage.js  # localStorage utilities
├── App.jsx              # Main app component
├── App.css              # Game styles
└── main.jsx             # Entry point
```

## Configuration

### Snake Types

The game includes three snake types with distinct visual styles:

- **Classic**: Green snake with dark green border
- **Neon**: Purple/pink neon style
- **Pixel**: Orange/red pixel art style

### AI Snakes

The arena contains 2 AI snakes that:
- Move autonomously toward food
- Avoid larger snakes
- Have different colors (Red, Blue, Purple)

## Technologies

- React 19
- Vite 8
- HTML5 Canvas API
- localStorage for persistence

## License

MIT