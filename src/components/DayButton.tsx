import React from 'react';
import { DayButtonProps } from '../types';
import './DayButton.css';

// This is a separate component for each day button
// Learning: Component composition, props, and TypeScript interfaces
const DayButton: React.FC<DayButtonProps> = ({ day, isOpened, onDayClick }) => {
  return (
    <button
      className={`calendar-day ${isOpened ? 'opened' : 'closed'}`}
      onClick={() => onDayClick(day)}
      disabled={isOpened}
      aria-label={`Day ${day} ${isOpened ? 'opened' : 'closed'}`}
      role="gridcell"
    >
      <span className="day-number">{day}</span>
      {isOpened && <span className="day-status">🎮</span>}
    </button>
  );
};

export default DayButton;
