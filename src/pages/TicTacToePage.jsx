// src/pages/TicTacToePage.jsx
import React from 'react';
import TicTacToe from '../games/tictactoe/TicTacToe'; // Ensure this path is correct

export default function TicTacToePage() {
  return (
    <div>
      {/* The h2 title can be removed as the new component has a better status display */}
      <TicTacToe />
    </div>
  );
}
