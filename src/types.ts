// TypeScript interfaces for our app
// This teaches you about type safety and data structure definitions

export interface CalendarDay {
  day: number;
  isOpened: boolean;
  gameType?: string; // Optional property for future games
}

export interface Game {
  id: string;
  name: string;
  description: string;
  component: React.ComponentType;
}

// This interface defines what props our DayButton component expects
export interface DayButtonProps {
  day: number;
  isOpened: boolean;
  onDayClick: (day: number) => void;
}
