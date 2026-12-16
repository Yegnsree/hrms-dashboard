import { useState, useContext } from 'react'
import { EmployeeContext } from '../../context/EmployeeContext'
import profilePhoto from '../../assets/icons/profile.svg'
import EditButton from '../EditButton/EditButton'
import EditProfile from '../EditProfile/EditProfile'
import './ProfileCard.css'

function ProfileCard() {
  const { employee } = useContext(EmployeeContext)

  const [showEdit, setShowEdit] = useState(false)

  return (
    <section className="profile-card">

      <div className="profile-header">

        <img
          src={profilePhoto}
          alt={employee.firstName}
          className="employee-photo"
        />

        <div className="employee-name">
          <h3>
            {employee.firstName} {employee.lastName}
          </h3>
          <p>{employee.role}</p>
        </div>

        <EditButton onClick={() => setShowEdit(true)} />

      </div>

      <div className="personal-info">

        <div className="info-heading">
          <h3>Personal Information</h3>

          <EditButton onClick={() => setShowEdit(true)} />
        </div>

        <div className="info-grid">

          <div className="info-item">
            <p>First Name</p>
            <span>{employee.firstName}</span>
          </div>

          <div className="info-item">
            <p>Last Name</p>
            <span>{employee.lastName}</span>
          </div>

          <div className="info-item">
            <p>Email Address</p>
            <span>{employee.email}</span>
          </div>

          <div className="info-item">
            <p>Phone</p>
            <span>{employee.phone}</span>
          </div>

          <div className="info-item">
            <p>Role</p>
            <span>{employee.role}</span>
          </div>

        </div>
      </div>

      {showEdit && (
        <EditProfile onClose={() => setShowEdit(false)} />
      )}

    </section>
  )
}

export default ProfileCard