import { useEffect, useState } from 'react'
import completed from '../../assets/icons/completed.svg'
import progress from '../../assets/icons/progress.svg'
import todo from '../../assets/icons/todo.svg'
import incomplete from '../../assets/icons/incomplete.svg'
import './Summary.css'

type Task = {
  id: string
  title: string
  status: string
}

const initialTasks = [
  { status: 'To Do' },
  { status: 'In Progress' },
  { status: 'Completed' },
  { status: 'Incomplete Task' }
]

function getTasks(): Pick<Task, 'status'>[] {
  try {
    const saved = localStorage.getItem('hrmsBoardTasksV1')

    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

function Summary() {
  const [tasks, setTasks] = useState(getTasks)

  useEffect(() => {
    function updateSummary() {
      setTasks(getTasks())
    }

    window.addEventListener('tasksUpdated', updateSummary)
    window.addEventListener('storage', updateSummary)

    return () => {
      window.removeEventListener('tasksUpdated', updateSummary)
      window.removeEventListener('storage', updateSummary)
    }
  }, [])

  const completedCount = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const progressCount = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const todoCount = tasks.filter(
    (task) => task.status === 'To Do'
  ).length

  const incompleteCount = tasks.filter(
    (task) => task.status === 'Incomplete Task'
  ).length

  const summaryItems = [
    {
      title: 'Task Completed',
      value: `${completedCount} Completed`,
      icon: completed
    },
    {
      title: 'In Progress',
      value: `${progressCount} ${
        progressCount === 1 ? 'Task' : 'Tasks'
      }`,
      icon: progress
    },
    {
      title: 'Task ToDo',
      value: `${todoCount} ${
        todoCount === 1 ? 'Task' : 'Tasks'
      }`,
      icon: todo
    },
    {
      title: 'Incomplete Task',
      value: `${incompleteCount} ${
        incompleteCount === 1 ? 'Task' : 'Tasks'
      }`,
      icon: incomplete
    }
  ]

  return (
    <section className="summary">
      <h2>Summary</h2>

      <div className="summary-grid">
        {summaryItems.map((item) => (
          <div className="summary-item" key={item.title}>
            <img src={item.icon} alt="" />

            <div className="summary-details">
              <p>{item.title}</p>
              <span>{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Summary