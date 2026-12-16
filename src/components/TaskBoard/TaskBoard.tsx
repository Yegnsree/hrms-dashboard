import { useState, useEffect, useRef } from 'react'
import assigned from '../../assets/icons/assigned.png'
import attachment from '../../assets/icons/attachment.svg'
import comment from '../../assets/icons/comment.svg'
import globe from '../../assets/icons/globe.svg'
import documentIcon from '../../assets/icons/document.svg'
import './TaskBoard.css'

const columns = [
  {
    category: 'To Do',
    status: 'To Do',
    background: '#FCE2B7',
    color: '#E99C00'
  },
  {
    category: 'In Progress',
    status: 'In Process',
    background: '#EFEBFF',
    color: '#8066E8'
  },
  {
    category: 'Completed',
    status: 'Completed',
    background: '#DEFBE9',
    color: '#16B85B'
  },
  {
    category: 'Incomplete Task',
    status: 'Pending',
    background: '#FFDCE8',
    color: '#F43F75'
  }
]

type Task = {
  id: string
  title: string
  status: string
}

const initialTasks: Task[] = [
  {
    id: '#U10007',
    title: 'Work Tool',
    status: 'To Do'
  },
  {
    id: '#U10003',
    title: 'Introduction to Management',
    status: 'In Progress'
  },
  {
    id: '#U10002',
    title: 'Office Tour',
    status: 'Completed'
  },
  {
    id: '#U10009',
    title: 'Incomplete Tasks',
    status: 'Incomplete Task'
  }
]

function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('hrmsBoardTasksV1')
      return saved ? JSON.parse(saved) : initialTasks
    } catch {
      return initialTasks
    }
  })

  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const [action, setAction] = useState('')

  const [category, setCategory] = useState('')

  const [taskName, setTaskName] = useState('')

  const [selectedTask, setSelectedTask] = useState('')

  const [newStatus, setNewStatus] = useState('')

  const dialogRef = useRef<HTMLDialogElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest('.task-menu-wrapper')
      ) {
        setOpenMenu(null)
      }
    }

    document.addEventListener('click', handleOutsideClick)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [])

  
  function saveTasks(updatedTasks: Task[]) {
  setTasks(updatedTasks)

  localStorage.setItem(
    'hrmsBoardTasksV1',
    JSON.stringify(updatedTasks)
  )

  window.dispatchEvent(new Event('tasksUpdated'))
}

  // Open popup
  function openPopup(type: string, column: string) {
    const columnTasks = tasks.filter(
      (task) => task.status === column
    )

    setAction(type)
    setCategory(column)
    setOpenMenu(null)

    setSelectedTask(columnTasks[0]?.id || '')

    setTaskName(
      type === 'Edit Task'
        ? columnTasks[0]?.title || ''
        : ''
    )

    setNewStatus(column)

    dialogRef.current?.showModal()
  }

  // Close popup
  function closePopup() {
    dialogRef.current?.close()
    setAction('')
    setTaskName('')
    setSelectedTask('')
  }

  // Select a task
  function handleTaskSelection(id: string) {
    setSelectedTask(id)

    const task = tasks.find((item) => item.id === id)

    if (task) {
      setTaskName(task.title)
    }
  }

  // Handle all task actions
  function handleSave() {
    if (action === 'Add Task') {
      if (!taskName.trim()) return

      const nextId =
        Math.max(
          10009,
          ...tasks.map((task) => Number(task.id.slice(2)))
        ) + 1

      const newTask: Task = {
        id: `#U${nextId}`,
        title: taskName.trim(),
        status: category
      }

      saveTasks([...tasks, newTask])
    }

    if (action === 'Edit Task') {
      if (!taskName.trim()) return

      const updatedTasks = tasks.map((task) =>
        task.id === selectedTask
          ? { ...task, title: taskName.trim() }
          : task
      )

      saveTasks(updatedTasks)
    }

    if (action === 'Delete Task') {
      const updatedTasks = tasks.filter(
        (task) => task.id !== selectedTask
      )

      saveTasks(updatedTasks)
    }

    if (action === 'Change Status') {
      const updatedTasks = tasks.map((task) =>
        task.id === selectedTask
          ? { ...task, status: newStatus }
          : task
      )

      saveTasks(updatedTasks)
    }

    closePopup()
  }

  return (
    <section className="task-board">
      <h2>Task Board</h2>

      <div className="task-grid">
        {columns.map((column) => {
          const columnTasks = tasks.filter(
            (task) => task.status === column.category
          )

          return (
            <div
              className="task-column"
              key={column.category}
            >
              <div className="task-heading">
                <h3>{column.category}</h3>

                <span
                  className="task-count"
                  style={{
                    backgroundColor: column.background
                  }}
                >
                  {columnTasks.length}
                </span>

                <div className="task-menu-wrapper">
                  <button
                    className="task-options"
                    aria-label={`${column.category} options`}
                    aria-expanded={openMenu === column.category}
                    onClick={() =>
                      setOpenMenu(
                        openMenu === column.category
                          ? null
                          : column.category
                      )
                    }
                  >
                    •••
                  </button>

                  {openMenu === column.category && (
                    <div className="task-dropdown">
                      <button
                        onClick={() =>
                          openPopup('Add Task', column.category)
                        }
                      >
                        Add Task
                      </button>

                      <button
                        disabled={columnTasks.length === 0}
                        onClick={() =>
                          openPopup('Edit Task', column.category)
                        }
                      >
                        Edit Task
                      </button>

                      <button
                        disabled={columnTasks.length === 0}
                        onClick={() =>
                          openPopup(
                            'Change Status',
                            column.category
                          )
                        }
                      >
                        Change Status
                      </button>

                      <button
                        className="task-delete-option"
                        disabled={columnTasks.length === 0}
                        onClick={() =>
                          openPopup(
                            'Delete Task',
                            column.category
                          )
                        }
                      >
                        Delete Task
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {columnTasks.map((task) => (
                <div className="task-card" key={task.id}>
                  <div className="task-title">
                    <h4>{task.title}</h4>

                    <img
                      src={documentIcon}
                      alt="Document"
                      className={
                        column.category === 'Completed'
                          ? 'document-icon completed-icon'
                          : 'document-icon'
                      }
                    />
                  </div>

                  <div className="task-status">
                    <span className="task-id">
                      {task.id}
                    </span>

                    <span
                      className="status-badge"
                      style={{
                        backgroundColor: column.background,
                        color: column.color
                      }}
                    >
                      {column.status}
                    </span>
                  </div>

                  <div className="task-footer">
                    <img
                      src={assigned}
                      alt="Assigned employees"
                    />

                    <img src={globe} alt="Globe" />

                    <div className="task-tools">
                      <img
                        src={attachment}
                        alt="Attachment"
                      />

                      <img
                        src={comment}
                        alt="Comments"
                      />

                      <div className="task-arrows">
                        <span className="arrow-up"></span>
                        <span className="arrow-down"></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* Task popup */}

      <dialog
        ref={dialogRef}
        className="task-popup"
        aria-label={action || 'Task'}
        onCancel={() => setAction('')}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault()
            handleSave()
          }}
        >
          <div className="task-popup-heading">
            <h3>{action}</h3>

            <button
              type="button"
              className="task-popup-close"
              onClick={closePopup}
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {action === 'Add Task' && (
            <p className="task-popup-category">
              {category}
            </p>
          )}

          {action !== 'Add Task' && (
            <label className="task-field">
              Select Task

              <select
                value={selectedTask}
                onChange={(event) =>
                  handleTaskSelection(event.target.value)
                }
              >
                {tasks
                  .filter((task) => task.status === category)
                  .map((task) => (
                    <option
                      key={task.id}
                      value={task.id}
                    >
                      {task.title} ({task.id})
                    </option>
                  ))}
              </select>
            </label>
          )}

          {(action === 'Add Task' ||
            action === 'Edit Task') && (
            <label className="task-field">
              Task Name

              <input
                type="text"
                placeholder="Enter task name"
                value={taskName}
                maxLength={80}
                required
                onChange={(event) =>
                  setTaskName(event.target.value)
                }
              />
            </label>
          )}

          {action === 'Change Status' && (
            <label className="task-field">
              Change Status

              <select
                value={newStatus}
                onChange={(event) =>
                  setNewStatus(event.target.value)
                }
              >
                {columns.map((column) => (
                  <option
                    key={column.category}
                    value={column.category}
                  >
                    {column.category}
                  </option>
                ))}
              </select>
            </label>
          )}

          {action === 'Delete Task' && (
            <p className="task-delete-message">
              Are you sure you want to delete this task?
            </p>
          )}

          <div className="task-popup-actions">
            <button
              type="button"
              className="task-cancel-btn"
              onClick={closePopup}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={
                action === 'Delete Task'
                  ? 'task-confirm-delete'
                  : 'task-save-btn'
              }
              disabled={
                action === 'Change Status'
                  ? newStatus === category
                  : action !== 'Delete Task' &&
                    !taskName.trim()
              }
            >
              {action === 'Delete Task'
                ? 'Delete'
                : 'Save'}
            </button>
          </div>
        </form>
      </dialog>
    </section>
  )
}

export default TaskBoard