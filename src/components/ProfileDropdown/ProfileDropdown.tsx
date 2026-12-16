import { useState, useContext } from 'react'
import { EmployeeContext } from '../../context/EmployeeContext'
import profilePhoto from '../../assets/icons/profile.svg'
import './ProfileDropdown.css'

function ProfileDropdown() {
  const { employee } = useContext(EmployeeContext)
  const [isOpen, setIsOpen] = useState(false)

  function navigateTo(section: string) {
    document.querySelector(section)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })

    setIsOpen(false)
  }

  return (
    <div
      className="profile-dropdown-container"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false)
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setIsOpen(false)
      }}
    >
      <button
        className="profile-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Profile menu"
        aria-expanded={isOpen}
      >
        <img
          src={profilePhoto}
          alt="User profile"
          className="header-profile"
        />
      </button>

      {isOpen && (
        <div className="profile-dropdown">

          <div className="dropdown-user">
            <img src={profilePhoto} alt="" />

            <div>
              <h3>
                {employee.firstName} {employee.lastName}
              </h3>
              <p>{employee.role}</p>
            </div>
          </div>

          <button onClick={() => navigateTo('.profile-card')}>
            My Profile
          </button>

          <button onClick={() => navigateTo('.team')}>
            My Team
          </button>

          <button onClick={() => navigateTo('.task-board')}>
            My Tasks
          </button>

        </div>
      )}
    </div>
  )
}

export default ProfileDropdown