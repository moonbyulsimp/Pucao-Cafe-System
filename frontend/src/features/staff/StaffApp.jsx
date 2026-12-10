import { useState } from 'react'
import { NotFound } from '../../components/ui/index'
import { SideNav } from './components/SideNav'
import { StaffTop } from './components/StaffTop'
import { Dashboard } from './pages/Dashboard'
import { StaffOrders } from './pages/StaffOrders'
import { ScheduleList } from './pages/ScheduleList'
import { Availability } from './pages/Availability'
import { Payments } from './pages/Payments'
import { MenuManagement } from './pages/MenuManagement'
import { Settings } from './pages/Settings'
import { Reports } from './pages/Reports'
import { Accounts } from './pages/Accounts'
import { Notifications } from '../order/pages/Notifications'
import { adminNav, staffNav } from './constants'
import { useHistoryPage } from '../../hooks/useHistoryPage'

// Staff pages that the browser Back button can return to
const STAFF_PAGES = [...staffNav, ...adminNav].map(([key]) => key).concat('notifications')

export function StaffApp({
  role,
  user,
  products,
  categories,
  orders,
  payments,
  zones,
  staffAccounts,
  notifications = [],
  unreadCount = 0,
  onToggleAvailability,
  onSaveProduct,
  onArchiveProduct,
  onCreateCategory,
  onUpdateOrderStatus,
  onVerifyPayment,
  onRefundPayment,
  onSaveZone,
  onToggleZone,
  onCreateStaff,
  onToggleStaff,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  logout,
}) {
  const [page, setPage] = useHistoryPage('dashboard', { validPages: STAFF_PAGES })
  const [navOpen, setNavOpen] = useState(false)
  const title = page === 'notifications'
    ? 'Notifications'
    : [...staffNav, ...adminNav].find((x) => x[0] === page)?.[1] || 'Dashboard'

  const content = {
    dashboard: <Dashboard role={role} go={setPage} orders={orders} payments={payments} />,
    'staff-orders': <StaffOrders orders={orders} payments={payments} onUpdateStatus={onUpdateOrderStatus} onVerifyPayment={onVerifyPayment} />,
    pickups: <ScheduleList kind="Pickup" orders={orders} onUpdateStatus={onUpdateOrderStatus} onVerifyPayment={onVerifyPayment} />,
    deliveries: <ScheduleList kind="Delivery" orders={orders} onUpdateStatus={onUpdateOrderStatus} onVerifyPayment={onVerifyPayment} />,
    availability: <Availability products={products} categories={categories} onToggleAvailability={onToggleAvailability} />,
    payments: <Payments payments={payments} orders={orders} onVerifyPayment={onVerifyPayment} onRefundPayment={onRefundPayment} />,
    'menu-management': (
      <MenuManagement
        products={products}
        categories={categories}
        onSaveProduct={onSaveProduct}
        onArchiveProduct={onArchiveProduct}
        onCreateCategory={onCreateCategory}
      />
    ),
    settings: <Settings zones={zones} onSaveZone={onSaveZone} onToggleZone={onToggleZone} />,
    reports: <Reports orders={orders} />,
    accounts: <Accounts staffAccounts={staffAccounts} onCreateStaff={onCreateStaff} onToggleStaff={onToggleStaff} />,
    notifications: (
      <Notifications
        notifications={notifications}
        onMarkRead={onMarkNotificationRead}
        onMarkAllRead={onMarkAllNotificationsRead}
      />
    ),
  }

  return (
    <div className={`staff-shell ${navOpen ? 'nav-open' : ''}`}>
      <SideNav role={role} user={user} page={page} setPage={(p) => { setPage(p); setNavOpen(false) }} logout={logout} />
      <div className="side-scrim" onClick={() => setNavOpen(false)} />
      <main>
        <StaffTop
          title={title}
          role={role}
          toggleNav={() => setNavOpen(!navOpen)}
          onOpenNotifications={() => setPage('notifications')}
          unreadCount={unreadCount}
        />
        {content[page] || <NotFound go={() => setPage('dashboard')} />}
      </main>
    </div>
  )
}
