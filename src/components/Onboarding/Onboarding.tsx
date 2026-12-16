import { useState, useRef } from 'react'
import calendarIcon from '../../assets/icons/calendar.svg'
import './Onboarding.css'

function Onboarding() {
  const [employeeType, setEmployeeType] = useState('New Employee')
  const [isRequired, setIsRequired] = useState(true)
  const [startDate, setStartDate] = useState('2025-10-30')
  const [endDate, setEndDate] = useState('2025-10-30')

  const dateRef = useRef<HTMLInputElement>(null)

  const progress = 35

  return (
    <section className="onboarding">

      <div className="onboarding-heading">
        <h2>Onboarding</h2>
        <span>{startDate.split('-').reverse().join('.')}</span>
      </div>

      <div className="employee-tabs">
        <button
          className={employeeType === 'New Employee' ? 'active' : ''}
          onClick={() => setEmployeeType('New Employee')}
        >
          New Employee
        </button>

        <button
          className={employeeType === 'Existing Employee' ? 'active' : ''}
          onClick={() => setEmployeeType('Existing Employee')}
        >
          Existing Employee
        </button>
      </div>

      <div className="onboarding-dates">
        <label>
          Start Date
          <input
            ref={dateRef}
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value)

              if (e.target.value > endDate) {
                setEndDate(e.target.value)
              }
            }}
          />
        </label>

        <label>
          End Date
          <input
            type="date"
            value={endDate}
            min={startDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>

        <button
          className="calendar-icon-btn"
          onClick={() => dateRef.current?.showPicker()}
          aria-label="Select start date"
        >
          <img src={calendarIcon} alt="" />
        </button>
      </div>

      <div className="onboarding-required">
        <span>Onboarding Required</span>

        <button
          className={`toggle ${isRequired ? 'on' : ''}`}
          onClick={() => setIsRequired(!isRequired)}
          role="switch"
          aria-checked={isRequired}
          aria-label="Onboarding Required"
        >
          <span></span>
        </button>
      </div>

      <div className="onboarding-status">
        <p>Onboarding Status</p>

        <div className="onboarding-progress">
          <div className="onboarding-track">
            <div
              className="onboarding-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span>{progress}%</span>
        </div>
      </div>

    </section>
  )
}

export default Onboarding