import React, { useState, useEffect, useCallback } from 'react';
import './WordleGame.css';

// TypeScript interfaces for the Wordle game
interface Letter {
  letter: string;
  status: 'correct' | 'present' | 'absent' | 'empty';
}

interface WordleGameProps {
  onGameComplete: (won: boolean) => void;
}

// The target word (you can make this random later)
const TARGET_WORD = 'REACT';
const MAX_ATTEMPTS = 6;

const WordleGame: React.FC<WordleGameProps> = ({ onGameComplete }) => {
  // Game state
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState<Letter[][]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  // Initialize empty grid
  const initializeGrid = (): Letter[][] => {
    return Array(MAX_ATTEMPTS).fill(null).map(() => 
      Array(5).fill(null).map(() => ({ letter: '', status: 'empty' }))
    );
  };

  const [grid, setGrid] = useState<Letter[][]>(initializeGrid());

  // Submit a guess
  const submitGuess = useCallback(() => {
    if (currentGuess.length !== 5) return;

    const newGuess: Letter[] = currentGuess.split('').map((letter, index) => {
      let status: Letter['status'] = 'absent';
      
      if (TARGET_WORD[index] === letter) {
        status = 'correct';
      } else if (TARGET_WORD.includes(letter)) {
        status = 'present';
      }
      
      return { letter, status };
    });

    const newGuesses = [...guesses, newGuess];
    setGuesses(newGuesses);

    // Update grid
    const newGrid = [...grid];
    newGrid[guesses.length] = newGuess;
    setGrid(newGrid);

    // Check win condition
    if (currentGuess === TARGET_WORD) {
      setGameStatus('won');
      onGameComplete(true);
    } else if (newGuesses.length >= MAX_ATTEMPTS) {
      setGameStatus('lost');
      onGameComplete(false);
    }

    setCurrentGuess('');
  }, [currentGuess, guesses, grid, onGameComplete]);

  // Handle keyboard input
  const handleKeyPress = useCallback((key: string) => {
    console.log(`Key pressed: ${key}, gameStatus: ${gameStatus}, currentGuess: ${currentGuess}`);
    if (gameStatus !== 'playing') return;

    if (key === 'Enter' && currentGuess.length === 5) {
      submitGuess();
    } else if (key === 'Backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (key.length === 1 && key.match(/[A-Za-z]/) && currentGuess.length < 5) {
      setCurrentGuess(prev => prev + key.toUpperCase());
    }
  }, [gameStatus, currentGuess, submitGuess]);

  // Keyboard event listener
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      handleKeyPress(event.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  return (
    <div className="wordle-game">
      <div className="wordle-header">
        <h2>🎯 Wordle Clone</h2>
        <p>Guess the 5-letter word!</p>
        {gameStatus === 'won' && <p className="game-message won">🎉 You won!</p>}
        {gameStatus === 'lost' && <p className="game-message lost">😞 The word was: {TARGET_WORD}</p>}
      </div>

      <div className="wordle-grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="wordle-row">
            {row.map((cell, cellIndex) => (
              <div
                key={cellIndex}
                className={`wordle-cell ${cell.status} ${
                  rowIndex === guesses.length && cellIndex < currentGuess.length ? 'typing' : ''
                }`}
              >
                {rowIndex === guesses.length && cellIndex < currentGuess.length
                  ? currentGuess[cellIndex]
                  : cell.letter
                }
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="wordle-keyboard">
        <p>Type your guess and press Enter</p>
        <div className="current-guess">
          Current: {currentGuess.padEnd(5, '_')}
        </div>
      </div>
    </div>
  );
};

export default WordleGame;
