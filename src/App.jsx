import { useState, useCallback, useRef } from 'react';
import Game from './components/Game';
import SnakeSelector from './components/SnakeSelector';
import ScoreBoard from './components/ScoreBoard';
import GameControls from './components/GameControls';
import { SNAKE_TYPES } from './utils/gameConstants';
import './App.css';

function App() {
  const [snakeType, setSnakeType] = useState('CLASSIC');
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('idle');
  const gameRef = useRef(null);

  const handleScoreUpdate = useCallback((newScore) => {
    setScore(newScore);
  }, []);

  const handleGameOver = useCallback((finalScore) => {
    setGameState('gameover');
  }, []);

  const handleStart = () => {
    if (gameRef.current) {
      gameRef.current.startGame();
      setGameState('playing');
    }
  };

  const handlePause = () => {
    if (gameRef.current) {
      gameRef.current.pauseGame();
      setGameState('paused');
    }
  };

  const handleResume = () => {
    if (gameRef.current) {
      gameRef.current.resumeGame();
      setGameState('playing');
    }
  };

  const handleReset = () => {
    if (gameRef.current) {
      gameRef.current.resetGame();
      setScore(0);
      setGameState('idle');
    }
  };

  const gameComponent = Game({
    snakeType: SNAKE_TYPES[snakeType],
    onScoreUpdate: handleScoreUpdate,
    onGameOver: handleGameOver,
  });

  gameRef.current = gameComponent;

  return (
    <div className="app">
      <div className="game-container">
        <div className="sidebar">
          <SnakeSelector
            selectedType={snakeType}
            onSelect={setSnakeType}
          />
          <ScoreBoard currentScore={score} />
        </div>
        <div className="game-area">
          <h1 className="game-title">Snake Game</h1>
          <canvas
            ref={gameComponent.canvasRef}
            width={400}
            height={400}
            className="game-canvas"
          />
          <GameControls
            gameState={gameState}
            onStart={handleStart}
            onPause={handlePause}
            onResume={handleResume}
            onReset={handleReset}
          />
          {gameState === 'gameover' && (
            <div className="game-over-overlay">
              <h2>Game Over!</h2>
              <p>Final Score: {score}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;