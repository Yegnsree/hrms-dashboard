import { useState, useEffect, useRef } from 'react'
import notification from '../../assets/icons/notification.svg'
import './Notifications.css'

const initialNotifications = [
  {
    id: 1,
    message: 'Your leave request has been approved.',
    time: '5 minutes ago',
    isRead: false
  },
  {
    id: 2,
    message: 'A new task has been assigned to you.',
    time: '20 minutes ago',
    isRead: false
  },
  {
    id: 3,
    message: 'Team meeting scheduled for tomorrow.',
    time: '1 hour ago',
    isRead: true
  }
]

function Notifications() {
  const [isOpen, setIsOpen] = useState(false)

  const [notifications, setNotifications] =
    useState(initialNotifications)

  const notificationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

  function markAsRead(id: number) {
    setNotifications(notifications.map((item) =>
      item.id === id
        ? { ...item, isRead: true }
        : item
    ))
  }

  function markAllAsRead() {
    setNotifications(notifications.map((item) => ({
      ...item,
      isRead: true
    })))
  }

  const hasUnread = notifications.some((item) => !item.isRead)

  return (
    <div
      className="notifications-container"
      ref={notificationRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setIsOpen(false)
      }}
    >
      <button
        className="notification-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <img
          src={notification}
          alt=""
          className={!hasUnread ? 'all-read' : ''}
        />
      </button>

      {isOpen && (
        <div className="notification-dropdown">

          <div className="notification-heading">
            <h3>Notifications</h3>

            <button onClick={markAllAsRead}>
              Mark all as read
            </button>
          </div>

          {notifications.map((item) => (
            <button
              key={item.id}
              className={`notification-item ${
                item.isRead ? '' : 'unread'
              }`}
              onClick={() => markAsRead(item.id)}
            >
              <p>{item.message}</p>
              <span>{item.time}</span>
            </button>
          ))}

        </div>
      )}
    </div>
  )
}

export default Notifications