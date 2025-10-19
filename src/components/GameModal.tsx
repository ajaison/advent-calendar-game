import React from 'react';
import WordleGame from './WordleGame';
import './GameModal.css';

interface GameModalProps {
  isOpen: boolean;
  day: number;
  onClose: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ isOpen, day, onClose }) => {
  console.log(`GameModal rendered: isOpen=${isOpen}, day=${day}`);
  if (!isOpen) return null;

  const handleGameComplete = (won: boolean) => {
    // You can add logic here to track game completion
    console.log(`Day ${day} game completed. Won: ${won}`);
  };

  const renderGame = () => {
    switch (day) {
      case 1:
        return <WordleGame onGameComplete={handleGameComplete} />;
      default:
        return (
          <div className="coming-soon">
            <h2>🎮 Game Coming Soon!</h2>
            <p>This game is still in development.</p>
            <p>Check back later for more fun!</p>
          </div>
        );
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Day {day} Game</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          {renderGame()}
        </div>
      </div>
    </div>
  );
};

export default GameModal;
