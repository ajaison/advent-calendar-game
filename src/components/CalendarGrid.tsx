import React from 'react';
import DayButton from './DayButton';

// Props interface for CalendarGrid component
interface CalendarGridProps {
  totalDays: number;
  openedDays: number[];
  onDayClick: (day: number) => void;
}

// This component handles the grid layout and renders all day buttons
// Learning: Component composition and prop drilling
const CalendarGrid: React.FC<CalendarGridProps> = ({ 
  totalDays, 
  openedDays, 
  onDayClick 
}) => {
  return (
    <div className="calendar-grid" role="grid" aria-label={`Calendar days 1-${totalDays}`}>
      {Array.from({ length: totalDays }, (_, index) => {
        const day = index + 1;
        const isOpened = openedDays.includes(day);
        
        return (
          <DayButton
            key={day}
            day={day}
            isOpened={isOpened}
            onDayClick={onDayClick}
          />
        );
      })}
    </div>
  );
};

export default CalendarGrid;
