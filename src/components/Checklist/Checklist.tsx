import { useState } from 'react'
import './Checklist.css'

const initialTasks = [
  { id: 1, name: 'Office Tour', progress: 100, active: true, color: '#29E000' },
  { id: 2, name: 'Introduction to management', progress: 50, active: true, color: '#5B0CFA' },
  { id: 3, name: 'Work Tool', progress: 20, active: true, color: '#FFC300' },
  { id: 4, name: 'Intro to Colleagues', progress: 0, active: false, color: '#5B0CFA' },
  { id: 5, name: 'Job Responsibilities', progress: 0, active: false, color: '#5B0CFA' },
  { id: 6, name: 'Request Handling', progress: 0, active: false, color: '#5B0CFA' },
  { id: 7, name: 'Activities Tracking', progress: 0, active: false, color: '#5B0CFA' }
]

function Checklist() {
  const [tasks, setTasks] = useState(initialTasks)
  const [deleteMode, setDeleteMode] = useState(false)

  function toggleTask(id: number) {
    setTasks(tasks.map((task) =>
      task.id === id
        ? { ...task, active: !task.active }
        : task
    ))
  }

  function addTask() {
    const name = window.prompt('Enter task name')

    if (!name?.trim()) return

    const newTask = {
      id: Date.now(),
      name: name.trim(),
      progress: 0,
      active: false,
      color: '#5B0CFA'
    }

    setTasks([...tasks, newTask])
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id))
    setDeleteMode(false)
  }

  return (
    <section className="checklist">

      <div className="checklist-heading">
        <h2>Checklist</h2>
        <span>30.10.2025</span>
      </div>

      <div className="checklist-items">
        {tasks.map((task) => (
          <div className="checklist-item" key={task.id}>

            <span className="checklist-name">
              {task.name}
            </span>

            {task.progress > 0 && (
              <span
                className="checklist-percentage"
                style={{
                  background: `linear-gradient(
                    to right,
                    ${task.color}80 ${task.progress}%,
                    ${task.color}20 ${task.progress}%
                  )`
                }}
              >
                {task.progress}%
              </span>
            )}

            {deleteMode ? (
              <button
                className="remove-task"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.name}`}
              >
                ×
              </button>
            ) : (
              <button
                className={`checklist-toggle ${
                  task.active ? 'enabled' : ''
                }`}
                style={{
                  backgroundColor: task.active
                    ? task.color
                    : '#e1e1e1'
                }}
                onClick={() => toggleTask(task.id)}
                role="switch"
                aria-checked={task.active}
                aria-label={task.name}
              >
                <span></span>
              </button>
            )}

          </div>
        ))}
      </div>

      <div className="checklist-actions">
        <button onClick={addTask}>
          Add +
        </button>

        <button
          className="delete-button"
          onClick={() => setDeleteMode(!deleteMode)}
        >
          {deleteMode ? 'Cancel' : 'Delete −'}
        </button>
      </div>

    </section>
  )
}

export default Checklist