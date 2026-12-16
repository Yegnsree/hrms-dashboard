import { useState } from 'react'
import mason from '../../assets/images/mason.svg'
import marinda from '../../assets/images/marinda.svg'
import mathew from '../../assets/images/mathew.svg'
import EditButton from '../EditButton/EditButton'
import './Team.css'

const initialMembers = [
  { name: 'Mason Morison', role: 'Human Resource' },
  { name: 'Marinda Lauren', role: 'Manager' },
  { name: 'Mathew Marshall', role: 'Lead' }
]

const photos = [
  { image: mason, className: 'mason' },
  { image: marinda, className: 'marinda' },
  { image: mathew, className: 'mathew' }
]

function Team() {
  const [members, setMembers] = useState<typeof initialMembers>(() => {
    const saved = localStorage.getItem('teamMembers')
    return saved ? JSON.parse(saved) : initialMembers
  })

  const [editMembers, setEditMembers] = useState(members)
  const [isEditing, setIsEditing] = useState(false)

  function openEdit() {
    setEditMembers(members.map(member => ({ ...member })))
    setIsEditing(true)
  }

  function handleChange(
    index: number,
    field: 'name' | 'role',
    value: string
  ) {
    setEditMembers(editMembers.map((member, i) =>
      i === index ? { ...member, [field]: value } : member
    ))
  }

  function saveTeam() {
    setMembers(editMembers)
    localStorage.setItem('teamMembers', JSON.stringify(editMembers))
    setIsEditing(false)
  }

  return (
    <section className="team">

      <div className="team-heading">
        <h2>Team</h2>
        <EditButton onClick={openEdit} />
      </div>

      <div className="team-grid">
        {members.map((member, index) => (
          <div className="team-card" key={photos[index].className}>

            <div className="team-image">
              <img
                src={photos[index].image}
                alt={member.name}
                className={photos[index].className}
              />
            </div>

            <div className="team-details">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>

          </div>
        ))}
      </div>

      {isEditing && (
        <div className="edit-overlay">
          <div
            className="edit-popup"
            role="dialog"
            aria-modal="true"
            aria-label="Edit Team"
          >

            <div className="edit-popup-heading">
              <h2>Edit Team</h2>

              <button
                className="popup-close"
                onClick={() => setIsEditing(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                saveTeam()
              }}
            >

              {editMembers.map((member, index) => (
                <div className="team-edit-row" key={index}>

                  <h3>Member {index + 1}</h3>

                  <label>
                    Employee Name
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) =>
                        handleChange(index, 'name', e.target.value)
                      }
                      required
                    />
                  </label>

                  <label>
                    Designation
                    <input
                      type="text"
                      value={member.role}
                      onChange={(e) =>
                        handleChange(index, 'role', e.target.value)
                      }
                      required
                    />
                  </label>

                </div>
              ))}

              <div className="edit-actions">

                <button
                  type="button"
                  className="cancel-edit"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-edit">
                  Save Changes
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  )
}

export default Team