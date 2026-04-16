const GameControls = ({ gameState, onStart, onPause, onResume, onReset }) => {
  return (
    <div className="game-controls">
      {gameState === 'idle' && (
        <button className="control-btn start-btn" onClick={onStart}>
          Start Game
        </button>
      )}
      {gameState === 'playing' && (
        <button className="control-btn pause-btn" onClick={onPause}>
          Pause
        </button>
      )}
      {gameState === 'paused' && (
        <>
          <button className="control-btn resume-btn" onClick={onResume}>
            Resume
          </button>
          <button className="control-btn reset-btn" onClick={onReset}>
            Restart
          </button>
        </>
      )}
      {gameState === 'gameover' && (
        <>
          <button className="control-btn start-btn" onClick={onStart}>
            Play Again
          </button>
          <button className="control-btn reset-btn" onClick={onReset}>
            New Game
          </button>
        </>
      )}
    </div>
  );
};

export default GameControls;