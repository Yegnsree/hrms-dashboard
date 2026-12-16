import { useContext } from 'react'
import { EmployeeContext } from '../../context/EmployeeContext'
import './Welcome.css'

function Welcome() {
  const { employee } = useContext(EmployeeContext)

  const progress = 35

  return (
    <section className="welcome">
      <h1>{employee.firstName}, today you have to work</h1>

      <div className="task-progress">
        <span>On 3rd task</span>

        <div className="progress-box">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span>{progress}%</span>
        </div>
      </div>
    </section>
  )
}

export default Welcome