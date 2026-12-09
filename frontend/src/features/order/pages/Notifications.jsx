import { Button, Icon } from '../../../components/ui/index'

export function Notifications({ notifications, onMarkRead, onMarkAllRead }) {
  const hasUnread = notifications.some((n) => !n.isRead)

  return (
    <div className="customer-page content-page narrow-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">UPDATES</span>
          <h1>Notifications</h1>
          <p>Order and payment updates appear here.</p>
        </div>
        {hasUnread && onMarkAllRead && (
          <Button variant="outline" onClick={onMarkAllRead}>
            Mark all as read
          </Button>
        )}
      </div>
      {!notifications.length ? (
        <div className="empty">
          <span className="round-icon">
            <Icon name="bell" />
          </span>
          <h2>No notifications yet</h2>
          <p>Updates about orders and payments will appear here.</p>
        </div>
      ) : (
        <section className="panel notification-list">
          {notifications.map((n, i) => (
            <article
              className={!n.isRead ? 'unread' : ''}
              key={n.notificationID || i}
              onClick={() => !n.isRead && onMarkRead?.(n.notificationID)}
              style={{ cursor: !n.isRead && onMarkRead ? 'pointer' : 'default' }}
            >
              <span className="round-icon">
                <Icon name="bell" size={18} />
              </span>
              <div>
                <h3>{n.title}</h3>
                <p>{n.message}</p>
                <small>{n.createdAt ? new Date(n.createdAt).toLocaleString() : 'Just now'}</small>
              </div>
              {!n.isRead && <i />}
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
