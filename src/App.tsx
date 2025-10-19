import { useState, useEffect, useRef } from 'react'
import WordleGame from './components/WordleGame'
import './App.css'

function App() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [openedDays, setOpenedDays] = useState<number[]>([])
  const modalRef = useRef<HTMLDivElement>(null)

  const handleDayClick = (day: number) => {
    console.log(`Day ${day} clicked!`);
    setSelectedDay(day)
  }

  // Load opened days from localStorage on first render
  useEffect(() => {
    try {
      const stored = localStorage.getItem('openedDays')
      if (stored) {
        const parsed = JSON.parse(stored) as number[]
        if (Array.isArray(parsed)) setOpenedDays(parsed)
      }
    } catch (_) {
      // ignore parse errors
    }
  }, [])

  // Persist opened days whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('openedDays', JSON.stringify(openedDays))
    } catch (_) {
      // ignore storage errors
    }
  }, [openedDays])

  const markDayOpened = (day: number) => {
    setOpenedDays(prev => (prev.includes(day) ? prev : [...prev, day]))
  }

  // Focus the modal when it opens
  useEffect(() => {
    if (selectedDay && modalRef.current) {
      modalRef.current.focus()
    }
  }, [selectedDay])

  return (
    <main className="app">
      <header className="app-header">
        <h1>🎄 Advent Calendar Game</h1>
        <p>Click on a day to play a mini-game!</p>
      </header>
      
      <section className="calendar-section" aria-label="Advent Calendar">
        <div className="calendar-grid" role="grid" aria-label="Calendar days 1-32">
          {Array.from({ length: 32 }, (_, index) => {
            const day = index + 1;
            const isOpened = openedDays.includes(day)
            return (
              <button
                key={day}
                className={`calendar-day ${isOpened ? 'opened' : 'closed'}`}
                onClick={() => handleDayClick(day)}
                disabled={isOpened}
                aria-label={`Day ${day} ${isOpened ? 'opened' : 'closed'}`}
                role="gridcell"
              >
                <span className="day-number">{day}</span>
                {isOpened && <span className="day-status">🎮</span>}
              </button>
            );
          })}
        </div>
      </section>

      {selectedDay && (
        <div 
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            background: 'rgba(0,0,0,0.8)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedDay(null);
            }
          }}
        >
          <div 
            ref={modalRef}
            tabIndex={-1}
            style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '10px',
              color: 'black',
              maxWidth: '90vw',
              maxHeight: '90vh',
              overflow: 'auto',
              outline: 'none'
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '1rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #eee'
            }}>
              <h2 style={{ margin: 0 }}>Day {selectedDay} Game</h2>
              <button 
                onClick={() => setSelectedDay(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>
            </div>
            
            {selectedDay === 1 ? (
              <WordleGame 
                onGameComplete={(won) => {
                  console.log(`Game completed. Won: ${won}`)
                  if (won) {
                    markDayOpened(1)
                  }
                }} 
              />
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3>🎮 Game Coming Soon!</h3>
                <p>This game is still in development.</p>
                <p>Check back later for more fun!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default App
