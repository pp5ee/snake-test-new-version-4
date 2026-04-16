// Game constants
export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const GAME_SPEED = 150;
export const AI_SNAKE_COUNT = 2;

export const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const SNAKE_TYPES = {
  CLASSIC: {
    name: 'Classic',
    colors: {
      head: '#4CAF50',
      body: '#81C784',
      border: '#2E7D32',
    },
  },
  NEON: {
    name: 'Neon',
    colors: {
      head: '#E040FB',
      body: '#EA80FC',
      border: '#AA00FF',
    },
  },
  PIXEL: {
    name: 'Pixel',
    colors: {
      head: '#FF5722',
      body: '#FF8A65',
      border: '#BF360C',
    },
  },
};

export const AI_SNAKE_STYLES = [
  {
    name: 'Red AI',
    colors: { head: '#f44336', body: '#ef5350', border: '#c62828' },
  },
  {
    name: 'Blue AI',
    colors: { head: '#2196F3', body: '#42A5F5', border: '#1565C0' },
  },
  {
    name: 'Purple AI',
    colors: { head: '#9C27B0', body: '#BA68C8', border: '#6A1B9A' },
  },
];

export const createInitialSnake = (type = SNAKE_TYPES.CLASSIC) => ({
  x: 10,
  y: 10,
  direction: DIRECTIONS.RIGHT,
  body: [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ],
  length: 3,
  type,
});

export const createAISnake = (index = 0) => {
  const style = AI_SNAKE_STYLES[index % AI_SNAKE_STYLES.length];
  // Random starting position away from center
  const startX = Math.random() > 0.5 ? 2 : GRID_SIZE - 3;
  const startY = Math.floor(Math.random() * GRID_SIZE);
  const direction = startX === 2 ? DIRECTIONS.RIGHT : DIRECTIONS.LEFT;

  return {
    x: startX,
    y: startY,
    direction,
    body: [
      { x: startX, y: startY },
      { x: startX - direction.x, y: startY - direction.y },
      { x: startX - direction.x * 2, y: startY - direction.y * 2 },
    ],
    length: 3,
    type: { colors: style },
    isAI: true,
    id: index,
  };
};

export const createFood = () => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

export const canMoveTo = (snake, direction, newHead) => {
  const oppositeDirection = {
    UP: 'DOWN',
    DOWN: 'UP',
    LEFT: 'RIGHT',
    RIGHT: 'LEFT',
  };

  const currentDir = Object.entries(DIRECTIONS).find(
    ([, val]) => val.x === snake.direction.x && val.y === snake.direction.y
  )?.[0];

  const newDir = Object.entries(DIRECTIONS).find(
    ([, val]) => val.x === direction.x && val.y === direction.y
  )?.[0];

  return currentDir !== oppositeDirection[newDir];
};

export const moveSnake = (snake) => {
  const newHead = {
    x: snake.x + snake.direction.x,
    y: snake.y + snake.direction.y,
  };

  // Wrap around the grid
  if (newHead.x < 0) newHead.x = GRID_SIZE - 1;
  if (newHead.x >= GRID_SIZE) newHead.x = 0;
  if (newHead.y < 0) newHead.y = GRID_SIZE - 1;
  if (newHead.y >= GRID_SIZE) newHead.y = 0;

  const newBody = [newHead, ...snake.body.slice(0, snake.length - 1)];

  return {
    ...snake,
    x: newHead.x,
    y: newHead.y,
    body: newBody,
  };
};

export const moveAISnake = (snake, playerSnake, otherAISnakes, food) => {
  // Simple AI: move toward food, avoid walls and other snakes
  const possibleDirections = [DIRECTIONS.UP, DIRECTIONS.DOWN, DIRECTIONS.LEFT, DIRECTIONS.RIGHT];

  // Filter out opposite direction (can't do 180 turn)
  const validDirections = possibleDirections.filter(dir =>
    canMoveTo(snake, dir, null)
  );

  // Score each direction
  let bestDir = snake.direction;
  let bestScore = -Infinity;

  for (const dir of validDirections) {
    const nextX = snake.x + dir.x;
    const nextY = snake.y + dir.y;

    // Wrap coordinates
    const wrappedX = nextX < 0 ? GRID_SIZE - 1 : nextX >= GRID_SIZE ? 0 : nextX;
    const wrappedY = nextY < 0 ? GRID_SIZE - 1 : nextY >= GRID_SIZE ? 0 : nextY;

    let score = 0;

    // Prefer direction toward food
    const distToFood = Math.abs(wrappedX - food.x) + Math.abs(wrappedY - food.y);
    score -= distToFood * 2;

    // Avoid player head if player is larger
    if (playerSnake.length > snake.length) {
      const distToPlayer = Math.abs(wrappedX - playerSnake.x) + Math.abs(wrappedY - playerSnake.y);
      if (distToPlayer < 3) {
        score -= 100; // Avoid larger player
      }
    }

    // Avoid other AI snakes
    for (const other of otherAISnakes) {
      if (other.id === snake.id) continue;
      for (const seg of other.body) {
        if (wrappedX === seg.x && wrappedY === seg.y) {
          score -= 50;
        }
      }
    }

    // Random factor for variety
    score += Math.random() * 10;

    if (score > bestScore) {
      bestScore = score;
      bestDir = dir;
    }
  }

  const newSnake = {
    ...snake,
    direction: bestDir,
  };

  return moveSnake(newSnake);
};

export const checkFoodCollision = (snake, food) => {
  return snake.x === food.x && snake.y === food.y;
};

export const checkSnakeCollision = (snake1, snake2) => {
  const head1 = snake1.body[0];
  for (const seg of snake2.body) {
    if (head1.x === seg.x && head1.y === seg.y) {
      return true;
    }
  }
  return false;
};

export const growSnake = (snake) => {
  const newBody = [...snake.body, { ...snake.body[snake.body.length - 1] }];
  return {
    ...snake,
    length: snake.length + 1,
    body: newBody,
  };
};

export const checkPositionOccupied = (x, y, snakes, food) => {
  // Check against all snakes
  for (const snake of snakes) {
    for (const seg of snake.body) {
      if (seg.x === x && seg.y === y) return true;
    }
  }
  // Check against food
  if (food && food.x === x && food.y === y) return true;
  return false;
};

export const getRandomEmptyPosition = (snakes, food) => {
  let x, y;
  let attempts = 0;
  do {
    x = Math.floor(Math.random() * GRID_SIZE);
    y = Math.floor(Math.random() * GRID_SIZE);
    attempts++;
  } while (checkPositionOccupied(x, y, snakes, food) && attempts < 100);
  return { x, y };
};