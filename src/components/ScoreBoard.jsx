import { useState, useEffect } from 'react';
import { loadScoreHistory, getHighestScore } from '../utils/scoreStorage';

const ScoreBoard = ({ currentScore }) => {
  const [history, setHistory] = useState([]);
  const [highestScore, setHighestScore] = useState(0);

  useEffect(() => {
    setHistory(loadScoreHistory());
    setHighestScore(getHighestScore());
  }, [currentScore]);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="score-board">
      <div className="current-score">
        <span className="label">Score</span>
        <span className="value">{currentScore}</span>
      </div>
      <div className="high-score">
        <span className="label">Best</span>
        <span className="value">{highestScore}</span>
      </div>
      <div className="score-history">
        <h4>History</h4>
        {history.length === 0 ? (
          <p className="no-records">No records yet</p>
        ) : (
          <ul>
            {history.slice(0, 10).map((record, index) => (
              <li key={index}>
                <span className="history-score">{record.score}</span>
                <span className="history-date">{formatDate(record.date)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ScoreBoard;