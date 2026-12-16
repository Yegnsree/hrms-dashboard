import { useContext, useState } from 'react'
import type { FormEvent } from 'react'
import { EmployeeContext } from '../../context/EmployeeContext'
import './EditProfile.css'

type EditProfileProps = {
  onClose: () => void
}

function EditProfile({ onClose }: EditProfileProps) {
  const { employee, updateEmployee } = useContext(EmployeeContext)

  const [formData, setFormData] = useState({ ...employee })

  function handleChange(field: keyof typeof formData, value: string) {
    setFormData({
      ...formData,
      [field]: value
    })
  }

  function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    updateEmployee(formData)
    onClose()
  }

  return (
    <div className="edit-overlay">
      <div
        className="edit-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Edit Profile"
      >
        <div className="edit-popup-heading">
          <h2>Edit Profile</h2>

          <button
            className="popup-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSave}>

          <label>
            First Name
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) =>
                handleChange('firstName', e.target.value)
              }
              required
            />
          </label>

          <label>
            Last Name
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) =>
                handleChange('lastName', e.target.value)
              }
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                handleChange('email', e.target.value)
              }
              required
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                handleChange('phone', e.target.value)
              }
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </label>

          <label>
            Role
            <input
              type="text"
              value={formData.role}
              onChange={(e) =>
                handleChange('role', e.target.value)
              }
              required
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

export default EditProfile