import { useEffect, useState } from 'react'
import { AuthScreen } from './features/auth'
import { CustomerApp } from './features/customer'
import { StaffApp } from './features/staff'
import { useAuth } from './hooks/useAuth'
import { useCart } from './hooks/useCart'
import { useHistoryPage } from './hooks/useHistoryPage'
import { useCatalog } from './hooks/useCatalog'
import { useOrders } from './hooks/useOrders'
import { useStaffAccounts } from './hooks/useStaffAccounts'

const POLL_INTERVAL_MS = 60000

// Customer pages that the browser Back button can return to
const CUSTOMER_PAGES = [
  'home', 'menu', 'cart', 'checkout', 'orders', 'tracking', 'profile', 'notifications',
  'payment', 'payment-waiting', 'payment-failed', 'confirmation',
]
// Payment steps don't get their own Back-button entry
const PAYMENT_PAGES = ['payment', 'payment-waiting', 'payment-failed', 'confirmation']

export default function App() {
  const auth = useAuth()
  const catalog = useCatalog()
  const orderData = useOrders(auth.user)
  const staff = useStaffAccounts()
  const { cart, setCart, cartCount, addItem, clearCart } = useCart()

  const [page, setPage] = useHistoryPage('home', {
    validPages: CUSTOMER_PAGES,
    skipPages: PAYMENT_PAGES,
  })
  const [activeOrder, setActiveOrder] = useState(null)
  const [reference, setReference] = useState('')

  const { refresh: refreshCatalog } = catalog
  const { refresh: refreshOrders } = orderData
  const { refresh: refreshStaff, clear: clearStaff } = staff
  const isStaffUser = auth.role === 'staff' || auth.role === 'admin'

  // Hydrate initial data once, then poll orders every 60s only while the tab is visible
  useEffect(() => {
    refreshCatalog()
    refreshOrders()
    const timer = setInterval(() => {
      if (!document.hidden) {
        refreshOrders()
      }
    }, POLL_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [refreshCatalog, refreshOrders])

  // Only staff and admins load the staff accounts list; customers and guests never download it
  useEffect(() => {
    if (isStaffUser) {
      refreshStaff()
    } else {
      clearStaff()
    }
  }, [isStaffUser, refreshStaff, clearStaff])

  const handlePlaceOrder = async (checkoutPayload) => {
    const order = await orderData.placeOrder(checkoutPayload, cart)
    setActiveOrder(order)
    clearCart()
    setPage('payment')
  }

  const handleSubmitPayment = async (order, refNumber) => {
    await orderData.submitPayment(order, refNumber)
    setReference(refNumber)
  }

  if (auth.showAuth) {
    return (
      <AuthScreen
        initialMode={auth.authMode}
        staffAccounts={staff.staffAccounts}
        onLogin={(loggedInUser) => {
          auth.login(loggedInUser)
          setPage('home')
        }}
        onBrowse={auth.browseAsGuest}
      />
    )
  }

  if (auth.role === 'staff' || auth.role === 'admin') {
    return (
      <StaffApp
        role={auth.role}
        user={auth.user}
        products={catalog.products}
        categories={catalog.categories}
        orders={orderData.orders}
        payments={orderData.payments}
        zones={catalog.zones}
        staffAccounts={staff.staffAccounts}
        notifications={orderData.notifications}
        unreadCount={orderData.unreadCount}
        onToggleAvailability={catalog.toggleAvailability}
        onSaveProduct={catalog.saveProduct}
        onArchiveProduct={catalog.archiveProduct}
        onCreateCategory={catalog.createCategory}
        onUpdateOrderStatus={orderData.updateOrderStatus}
        onVerifyPayment={orderData.verifyPayment}
        onRefundPayment={orderData.refundPayment}
        onSaveZone={catalog.saveZone}
        onToggleZone={catalog.toggleZone}
        onCreateStaff={staff.createStaff}
        onToggleStaff={staff.toggleStaff}
        onMarkNotificationRead={orderData.markNotificationRead}
        onMarkAllNotificationsRead={orderData.markAllNotificationsRead}
        logout={auth.logout}
      />
    )
  }

  return (
    <CustomerApp
      page={page}
      setPage={setPage}
      user={auth.user}
      role={auth.role}
      products={catalog.products}
      categories={catalog.categories}
      zones={catalog.zones}
      orders={orderData.orders}
      notifications={orderData.notifications}
      unreadCount={orderData.unreadCount}
      cart={cart}
      setCart={setCart}
      cartCount={cartCount}
      addToCart={addItem}
      activeOrder={activeOrder}
      setActiveOrder={setActiveOrder}
      reference={reference}
      onPlaceOrder={handlePlaceOrder}
      onSubmitPayment={handleSubmitPayment}
      onRefreshOrders={refreshOrders}
      onUpdateOrderStatus={orderData.updateOrderStatus}
      onSaveProfile={auth.saveProfile}
      onMarkNotificationRead={orderData.markNotificationRead}
      onMarkAllNotificationsRead={orderData.markAllNotificationsRead}
      openLogin={() => auth.openAuth('login')}
      logout={auth.logout}
      openSignUp={() => auth.openAuth('register')}
    />
  )
}
