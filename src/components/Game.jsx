import { useState, useEffect, useCallback, useRef } from 'react';
import {
  GRID_SIZE,
  CELL_SIZE,
  DIRECTIONS,
  SNAKE_TYPES,
  AI_SNAKE_COUNT,
  createInitialSnake,
  createFood,
  createAISnake,
  canMoveTo,
  moveSnake,
  moveAISnake,
  checkFoodCollision,
  checkSnakeCollision,
  growSnake,
  getRandomEmptyPosition,
} from '../utils/gameConstants';
import { saveScore } from '../utils/scoreStorage';

const Game = ({ snakeType, onScoreUpdate, onGameOver }) => {
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);

  const [gameState, setGameState] = useState('idle');
  const [snake, setSnake] = useState(() => createInitialSnake(snakeType || SNAKE_TYPES.CLASSIC));
  const [aiSnakes, setAiSnakes] = useState([]);
  const [food, setFood] = useState(() => createFood());
  const [score, setScore] = useState(0);
  const [pendingDirection, setPendingDirection] = useState(DIRECTIONS.RIGHT);
  const [deathAnimation, setDeathAnimation] = useState(false);
  const [scorePopup, setScorePopup] = useState(null); // For visual feedback

  // Initialize AI snakes
  const initializeAISnakes = useCallback(() => {
    const snakes = [];
    for (let i = 0; i < AI_SNAKE_COUNT; i++) {
      snakes.push(createAISnake(i));
    }
    return snakes;
  }, []);

  // Reset game
  const resetGame = useCallback(() => {
    const type = snakeType || SNAKE_TYPES.CLASSIC;
    setSnake(createInitialSnake(type));
    setAiSnakes(initializeAISnakes());
    setFood(createFood());
    setScore(0);
    setPendingDirection(DIRECTIONS.RIGHT);
    setDeathAnimation(false);
    onScoreUpdate?.(0);
  }, [snakeType, onScoreUpdate, initializeAISnakes]);

  // Draw game
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const cellSize = CELL_SIZE;
    const gridSize = GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, gridSize * cellSize, gridSize * cellSize);

    // Draw grid lines
    ctx.strokeStyle = '#16213e';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, gridSize * cellSize);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(gridSize * cellSize, i * cellSize);
      ctx.stroke();
    }

    // Get current snake type colors
    const snakeTypeObj = snakeType || SNAKE_TYPES.CLASSIC;
    const colors = snakeTypeObj.colors || SNAKE_TYPES.CLASSIC.colors;

    // Draw food with blink effect
    const time = Date.now();
    const blink = Math.sin(time / 200) > 0;
    ctx.fillStyle = blink ? '#ff6b6b' : '#ff4757';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw AI snakes first (behind player)
    aiSnakes.forEach((aiSnake) => {
      const aiColors = aiSnake.type.colors;
      aiSnake.body.forEach((segment, index) => {
        const isHead = index === 0;
        ctx.fillStyle = isHead ? aiColors.head : aiColors.body;
        ctx.strokeStyle = aiColors.border;
        ctx.lineWidth = 1;

        const x = segment.x * cellSize;
        const y = segment.y * cellSize;

        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1, cellSize - 2, cellSize - 2, 3);
        ctx.fill();
        ctx.stroke();
      });
    });

    // Draw player snake with death animation effect
    let playerColors = colors;
    if (deathAnimation) {
      // Pulsing red effect during death
      const pulse = Math.sin(time / 50) > 0;
      playerColors = {
        head: pulse ? '#ff0000' : '#ff4444',
        body: pulse ? '#cc0000' : '#aa0000',
        border: '#660000',
      };
    }

    snake.body.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? playerColors.head : playerColors.body;
      ctx.strokeStyle = playerColors.border;
      ctx.lineWidth = 1;

      const x = segment.x * cellSize;
      const y = segment.y * cellSize;

      ctx.beginPath();
      ctx.roundRect(x + 1, y + 1, cellSize - 2, cellSize - 2, 3);
      ctx.fill();
      ctx.stroke();
    });

    // Draw score popup for visual feedback
    if (scorePopup) {
      const age = time - scorePopup.timestamp;
      const opacity = Math.max(0, 1 - age / 500);
      const offsetY = age / 5;

      ctx.fillStyle = `rgba(76, 175, 80, ${opacity})`;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`+${scorePopup.value}`, scorePopup.x + cellSize / 2, scorePopup.y - offsetY);
    }
  }, [snake, aiSnakes, food, snakeType, deathAnimation, scorePopup]);

  // Game loop using requestAnimationFrame for smooth 60fps
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      draw();
      return;
    }

    let lastUpdateTime = 0;
    const GAME_SPEED = 150; // ms between updates

    const gameLoop = (timestamp) => {
      if (!lastUpdateTime) lastUpdateTime = timestamp;

      const elapsed = timestamp - lastUpdateTime;

      if (elapsed >= GAME_SPEED) {
        lastUpdateTime = timestamp;

        setSnake((prevSnake) => {
          // Apply pending direction with proper 180-degree turn prevention
          let newDirection = pendingDirection;
          if (canMoveTo(prevSnake, pendingDirection)) {
            newDirection = pendingDirection;
          } else {
            newDirection = prevSnake.direction;
          }

          const movedSnake = {
            ...prevSnake,
            direction: newDirection,
          };

          const newSnake = moveSnake(movedSnake);

          // Check food collision
          if (checkFoodCollision(newSnake, food)) {
            const grownSnake = growSnake(newSnake);
            const newScore = score + 10;
            setScore(newScore);
            onScoreUpdate?.(newScore);
            setFood(createFood());
            // Show score popup for visual feedback
            setScorePopup({ x: food.x * CELL_SIZE, y: food.y * CELL_SIZE, value: 10, timestamp: Date.now() });
            setTimeout(() => setScorePopup(null), 500);
            return grownSnake;
          }

          return newSnake;
        });

        // Move AI snakes
        setAiSnakes((prevAISnakes) => {
          return prevAISnakes.map((aiSnake) => {
            const otherAISnakes = prevAISnakes.filter(s => s.id !== aiSnake.id);
            return moveAISnake(aiSnake, snake, otherAISnakes, food);
          });
        });
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, food, score, pendingDirection, snake, aiSnakes, onScoreUpdate, draw]);

  // Check collisions after state updates
  useEffect(() => {
    if (gameState !== 'playing') return;

    const head = snake.body[0];

    // Check collision with AI snakes
    for (const aiSnake of aiSnakes) {
      if (checkSnakeCollision(snake, aiSnake)) {
        if (snake.length > aiSnake.length) {
          // Eat smaller AI snake
          const points = aiSnake.length * 20;
          const newScore = score + points;
          setScore(newScore);
          onScoreUpdate?.(newScore);

          // Remove eaten snake and create new one
          setAiSnakes((prev) => {
            const remaining = prev.filter(s => s.id !== aiSnake.id);
            return [...remaining, createAISnake(remaining.length)];
          });
        } else {
          // Die to larger or equal snake
          setDeathAnimation(true);
          setTimeout(() => {
            setGameState('gameover');
            saveScore(score);
            onGameOver?.(score);
            onScoreUpdate?.(0);
          }, 500);
          return;
        }
      }
    }

    // Check self collision
    for (let i = 1; i < snake.body.length; i++) {
      if (head.x === snake.body[i].x && head.y === snake.body[i].y) {
        setDeathAnimation(true);
        setTimeout(() => {
          setGameState('gameover');
          saveScore(score);
          onGameOver?.(score);
          onScoreUpdate?.(0);
        }, 500);
        return;
      }
    }
  }, [snake, aiSnakes, gameState, score, onGameOver, onScoreUpdate]);

  // Animation frame for smooth rendering
  useEffect(() => {
    let animationId;

    const animate = () => {
      draw();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [draw]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState === 'paused' || gameState === 'idle') {
        if (e.code === 'Space' || e.code === 'Enter') {
          if (gameState === 'idle') {
            setGameState('playing');
          } else if (gameState === 'paused') {
            setGameState('playing');
          }
        }
        return;
      }

      if (gameState !== 'playing') return;

      const keyDirections = {
        ArrowUp: DIRECTIONS.UP,
        ArrowDown: DIRECTIONS.DOWN,
        ArrowLeft: DIRECTIONS.LEFT,
        ArrowRight: DIRECTIONS.RIGHT,
      };

      const newDirection = keyDirections[e.code];
      if (newDirection) {
        e.preventDefault();
        setPendingDirection(newDirection);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const startGame = () => {
    if (gameState === 'idle' || gameState === 'gameover') {
      resetGame();
    }
    setGameState('playing');
  };

  const pauseGame = () => {
    if (gameState === 'playing') {
      setGameState('paused');
    }
  };

  const resumeGame = () => {
    if (gameState === 'paused') {
      setGameState('playing');
    }
  };

  return {
    canvasRef,
    gameState,
    score,
    snake,
    aiSnakes,
    startGame,
    pauseGame,
    resumeGame,
    resetGame,
  };
};

export default Game;