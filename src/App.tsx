import { useEffect, useState } from 'react'
import './App.css'

import Sidebar from './components/Sidebar/Sidebar'
import Header from './components/Header/Header'
import Dashboard from './components/Dashboard/Dashboard'

import {
  EmployeeContext,
  initialEmployee
} from './context/EmployeeContext'

import type { Employee } from './context/EmployeeContext'

function App() {

  // Employee data
  const [employee, setEmployee] = useState<Employee>(() => {
    const savedEmployee = localStorage.getItem('employee')

    return savedEmployee
      ? JSON.parse(savedEmployee)
      : initialEmployee
  })

  // Update and save employee details
  function updateEmployee(data: Employee) {
    setEmployee(data)
    localStorage.setItem('employee', JSON.stringify(data))
  }

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(
    window.matchMedia(
      '(min-width: 1280px), (min-width: 1024px) and (orientation: landscape)'
    ).matches
  )

  // Responsive sidebar
  useEffect(() => {
    const media = window.matchMedia(
      '(min-width: 1280px), (min-width: 1024px) and (orientation: landscape)'
    )

    function handleResize() {
      setSidebarOpen(media.matches)
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
      }
    }

    media.addEventListener('change', handleResize)
    window.addEventListener('keydown', handleEscape)

    return () => {
      media.removeEventListener('change', handleResize)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <EmployeeContext.Provider value={{ employee, updateEmployee }}>

      <div className="layout">

        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div
          id="sidebar-panel"
          className={`sidebar-container ${
            sidebarOpen ? 'open' : ''
          }`}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} />

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        <main className="main-content">

          {!sidebarOpen && (
            <button
              className="hamburger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              aria-controls="sidebar-panel"
              aria-expanded={sidebarOpen}
            >
              ☰
            </button>
          )}

          <Header />
          <Dashboard />

        </main>

      </div>

    </EmployeeContext.Provider>
  )
}

export default App