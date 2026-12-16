import { useState } from 'react'
import './EditProject.css'

type EditProjectProps = {
  name: string
  color: string
  onClose: () => void
  onSave: (name: string, color: string) => void
}

function EditProject({
  name,
  color,
  onClose,
  onSave
}: EditProjectProps) {

  const [projectName, setProjectName] = useState(name)
  const [projectColor, setProjectColor] = useState(color)

  function handleSave() {
    if (!projectName.trim()) return

    onSave(projectName.trim(), projectColor)
    onClose()
  }

  return (
    <div className="edit-overlay">

      <div className="edit-popup">

        <div className="edit-popup-heading">
          <h2>Edit Project</h2>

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
            handleSave()
          }}
        >

          <label>
            Project Name

            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              maxLength={35}
              required
            />
          </label>

          <label>
            Project Colour

            <input
              type="color"
              className="edit-project-color"
              value={projectColor}
              onChange={(e) => setProjectColor(e.target.value)}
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
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default EditProject