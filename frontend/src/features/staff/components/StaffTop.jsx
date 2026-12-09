import { Icon } from '../../../components/ui/index'

export function StaffTop({ title, role, toggleNav, onOpenNotifications, unreadCount = 0 }) {
  return (
    <header className="staff-top">
      <button className="mobile-menu" onClick={toggleNav}>
        <Icon name="menu" />
      </button>
      <div>
        <span className="eyebrow">{role === 'admin' ? 'PUCÀO ADMIN' : 'PUCÀO STAFF'}</span>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">
        <button className="icon-btn" aria-label="Notifications" onClick={onOpenNotifications}>
          <Icon name="bell" />
          {unreadCount > 0 && <i className="dot" />}
        </button>
      </div>
    </header>
  )
}
