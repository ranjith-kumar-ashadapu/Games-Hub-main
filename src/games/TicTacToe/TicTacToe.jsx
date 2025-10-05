import React, { useState, useEffect } from 'react';
import './TicTacToe.css';

// Helper component for each square
const Square = ({ value, onClick, isWinning }) => (
  <button className={`cell ${isWinning ? 'winning' : ''}`} onClick={onClick}>
    {value}
  </button>
);

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winnerInfo, setWinnerInfo] = useState(null);

  // Function to calculate the winner
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  useEffect(() => {
    setWinnerInfo(calculateWinner(board));
  }, [board]);

  // Handle click on a square
  const handleClick = (i) => {
    if (winnerInfo || board[i]) return;
    const newBoard = board.slice();
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Reset the game
  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinnerInfo(null);
  };

  // Determine game status
  let status;
  if (winnerInfo) {
    status = `Winner: ${winnerInfo.winner}`;
  } else if (board.every(Boolean)) {
    status = 'It\'s a Draw!';
  } else {
    status = `Next Player: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="tic-tac-toe-container" aria-label="Tic Tac Toe Game">
      <div className="game-header">
        <h1 className="game-title">Tic Tac Toe</h1>
        <div className="status" aria-live="polite">{status}</div>
      </div>
      <div className="board">
        {board.map((_, i) => (
          <Square
            key={i}
            value={board[i]}
            onClick={() => handleClick(i)}
            isWinning={winnerInfo?.line.includes(i)}
          />
        ))}
      </div>
      <button className="reset-btn" onClick={handleReset}>
        New Game
      </button>
    </div>
  );
};

export default TicTacToe;
