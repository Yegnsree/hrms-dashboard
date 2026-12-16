import { useState } from 'react'
import './AddProject.css'

type AddProjectProps = {
  onClose: () => void
  onAdd: (name: string, color: string) => void
}

function AddProject({ onClose, onAdd }: AddProjectProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#5631fa')

  function handleAdd() {
    if (!name.trim()) return

    onAdd(name.trim(), color)
    onClose()
  }

  return (
    <div className="edit-overlay">
      <div className="edit-popup">

        <div className="edit-popup-heading">
          <h2>Add Project</h2>

          <button
            className="popup-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleAdd()
          }}
        >
          <label>
            Project Name
            <input
              type="text"
              placeholder="Enter project name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={35}
              required
            />
          </label>

          <label>
            Project Colour
            <input
              type="color"
              className="project-color-input"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </label>

          <div className="edit-actions">
            <button
              type="button"
              className="cancel-edit"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-edit"
            >
              Add Project
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}

export default AddProject