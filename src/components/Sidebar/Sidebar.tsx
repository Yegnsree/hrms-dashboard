import { useState } from 'react'
import { createPortal } from 'react-dom'
import logo from '../../assets/Logo.svg'
import './Sidebar.css'

import dashboard from '../../assets/icons/dashboard.svg'
import tasks from '../../assets/icons/tasks.svg'
import profiles from '../../assets/icons/profiles.svg'
import permission from '../../assets/icons/permission.svg'
import settings from '../../assets/icons/settings.svg'
import chat from '../../assets/icons/chat.svg'
import messages from '../../assets/icons/messages.svg'
import profilePhoto from '../../assets/icons/profile.svg'
import logout from '../../assets/icons/logout.svg'

import AddProject from '../AddProject/AddProject'
import EditProject from '../EditProject/EditProject'

const menuItems = [
  { name: 'Dashboard', icon: dashboard },
  { name: 'Tasks', icon: tasks },
  { name: 'Profiles', icon: profiles },
  { name: 'Roll And Permission', icon: permission },
  { name: 'Admin Settings', icon: settings },
  { name: 'Chat', icon: chat },
  { name: 'Messages', icon: messages }
]

const initialProjects = [
  { name: 'Additional Calendar', color: '#3A0FFD' },
  { name: 'User Research', color: '#FF0000' },
  { name: 'New Project Template', color: '#FCAA11' }
]

type SidebarProps = {
  onClose: () => void
}

function Sidebar({ onClose }: SidebarProps) {
  const [activeMenu, setActiveMenu] = useState('Profiles')

  const [showAddProject, setShowAddProject] = useState(false)

  const [editingIndex, setEditingIndex] = useState<number | null>(
    null
  )

  const [projects, setProjects] = useState<typeof initialProjects>(
    () => {
      const saved = localStorage.getItem('hrmsProjects')
      return saved ? JSON.parse(saved) : initialProjects
    }
  )

  const selectedProject =
    editingIndex === null ? undefined : projects[editingIndex]

  function handleNavigation(name: string) {
    setActiveMenu(name)

    const sections: Record<string, string> = {
      Dashboard: '.header',
      Tasks: '.task-board',
      Profiles: '.profile-card',
      'Additional Calendar': '.calendar'
    }

    const section = sections[name]

    if (section) {
      document.querySelector(section)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })

      const isMobile = window.matchMedia(
        '(max-width: 1023px), (max-width: 1279px) and (orientation: portrait)'
      ).matches

      if (isMobile) onClose()
    }
  }

  function saveProjects(updatedProjects: typeof initialProjects) {
    setProjects(updatedProjects)

    localStorage.setItem(
      'hrmsProjects',
      JSON.stringify(updatedProjects)
    )
  }

  // Add project
  function handleAddProject(name: string, color: string) {
    saveProjects([...projects, { name, color }])
  }

  // Edit project
  function handleEditProject(name: string, color: string) {
    if (editingIndex === null) return

    const updatedProjects = projects.map((project, index) =>
      index === editingIndex
        ? { name, color }
        : project
    )

    saveProjects(updatedProjects)
    setEditingIndex(null)
  }

  // Delete project
  function deleteProject(index: number) {
    if (index < initialProjects.length) return

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${projects[index].name}"?`
    )

    if (confirmDelete) {
      const updatedProjects = projects.filter(
        (_, i) => i !== index
      )

      saveProjects(updatedProjects)
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={logo} alt="HUB Logo" />
        <span>HUB</span>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`menu-item ${
              activeMenu === item.name ? 'active' : ''
            }`}
            onClick={() => handleNavigation(item.name)}
          >
            <span
              className="menu-icon"
              style={{
                WebkitMaskImage: `url("${item.icon}")`,
                maskImage: `url("${item.icon}")`
              }}
            />

            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      <section className="projects">
        <h2>P R O J E C T S</h2>

        <div className="project-list">
          {projects.map((project, index) => (
            <div
              className="project-row"
              key={`${project.name}-${index}`}
            >
              <button
                className="project-item"
                onClick={() => {
                  if (index === 0) {
                    handleNavigation('Additional Calendar')
                  } else {
                    setEditingIndex(index)
                  }
                }}
              >
                <span
                  className="project-dot"
                  style={{ backgroundColor: project.color }}
                />

                <span>{project.name}</span>
              </button>

              {index >= initialProjects.length && (
                <button
                  className="delete-project"
                  onClick={() => deleteProject(index)}
                  aria-label={`Delete ${project.name}`}
                  title="Delete Project"
                >
                  ×
                </button>
              )}
            </div>
          ))}

          <button
            className="project-item"
            onClick={() => setShowAddProject(true)}
          >
            <span
              className="project-dot"
              style={{ backgroundColor: '#00DA2F' }}
            />

            <span>Add Project</span>
          </button>
        </div>
      </section>

      <div className="sidebar-footer">
        <img
          src={profilePhoto}
          alt="User profile"
          className="profile-photo"
        />

        <button className="logout-button">
          <img src={logout} alt="" />
          <span>Log Out</span>
        </button>
      </div>

      {showAddProject &&
        createPortal(
          <AddProject
            onClose={() => setShowAddProject(false)}
            onAdd={handleAddProject}
          />,
          document.body
        )}

      {selectedProject &&
        createPortal(
          <EditProject
            name={selectedProject.name}
            color={selectedProject.color}
            onClose={() => setEditingIndex(null)}
            onSave={handleEditProject}
          />,
          document.body
        )}
    </aside>
  )
}

export default Sidebar