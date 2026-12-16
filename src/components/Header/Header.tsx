import { useState } from 'react'
import searchIcon from '../../assets/icons/search.svg'
import Notifications from '../Notifications/Notifications'
import ProfileDropdown from '../ProfileDropdown/ProfileDropdown'
import './Header.css'

const searchItems = [
  {
    name: 'Employee Profile',
    keywords: 'david more personal information employee profile',
    section: '.profile-card'
  },
  {
    name: 'Calendar / Schedule',
    keywords: 'calendar schedule dates',
    section: '.calendar'
  },
  {
    name: 'Summary',
    keywords: 'summary statistics completed progress',
    section: '.summary'
  },
  {
    name: 'Team Members',
    keywords: 'team members mason marinda mathew',
    section: '.team'
  },
  {
    name: 'Task Board',
    keywords: 'tasks task board work tool office tour management',
    section: '.task-board'
  },
  {
    name: 'Onboarding',
    keywords: 'onboarding new existing employee',
    section: '.onboarding'
  },
  {
    name: 'Checklist',
    keywords: 'checklist activities responsibilities',
    section: '.checklist'
  },
  {
    name: 'Graph',
    keywords: 'graph chart total progress',
    section: '.graph-card'
  }
]

function Header() {
  const [search, setSearch] = useState('')

  const filteredItems = searchItems.filter((item) =>
    item.keywords.includes(search.trim().toLowerCase()) ||
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  function handleSearch(section: string) {
    const element = document.querySelector(section)

    element?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })

    setSearch('')
  }

  return (
    <header className="header">

      <div
        className="search-bar"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setSearch('')
          }
        }}
      >
        <img src={searchIcon} alt="" />

        <input
          type="search"
          placeholder="Search for stats"
          aria-label="Search for stats"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && filteredItems.length > 0 && search.trim()) {
              handleSearch(filteredItems[0].section)
            }

            if (e.key === 'Escape') {
              setSearch('')
            }
          }}
        />

        {search.trim() && (
          <div className="search-results">

            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleSearch(item.section)}
                >
                  {item.name}
                </button>
              ))
            ) : (
              <p>No results found</p>
            )}

          </div>
        )}

      </div>

      <div className="header-actions">
  <Notifications />
  <ProfileDropdown />
</div>
    </header>
  )
}

export default Header