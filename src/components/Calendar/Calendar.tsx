import { useState } from 'react'
import './Calendar.css'

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
]

function Calendar() {
  const [selectedDay, setSelectedDay] = useState(3)

  function nextDay() {
    setSelectedDay((prev) => (prev + 1) % days.length)
  }

  function previousDay() {
    setSelectedDay((prev) => (prev - 1 + days.length) % days.length)
  }

  return (
    <section className="calendar">
      <div className="calendar-heading">
        <h2>Calendar / Schedule</h2>

        <div className="calendar-controls">
          <button onClick={previousDay} aria-label="Previous day">
            ‹
          </button>

          <button onClick={nextDay} aria-label="Next day">
            ›
          </button>
        </div>
      </div>

      <div className="calendar-days">
        {days.map((day, index) => (
          <button
            key={day}
            className={`day-card ${
              selectedDay === index ? 'selected' : ''
            }`}
            onClick={() => setSelectedDay(index)}
            aria-pressed={selectedDay === index}
          >
            <span className="day-name">{day}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Calendar