import { useCallback, useMemo, useState } from 'react'
import { api } from '../services/api'

function loadReadIds(userId) {
  if (!userId) return []
  try {
    const raw = localStorage.getItem(`pucao_read_notifs_${userId}`)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveReadIds(userId, ids) {
  if (!userId) return
  try {
    localStorage.setItem(`pucao_read_notifs_${userId}`, JSON.stringify(ids))
  } catch {
    // ignore storage errors
  }
}

export function useOrders(user) {
  const [orders, setOrders] = useState([])
  const [payments, setPayments] = useState([])
  const [serverNotifications, setServerNotifications] = useState([])
  const [localNotifications, setLocalNotifications] = useState([])
  const [readIds, setReadIds] = useState(() => loadReadIds(user?.id))
  const userId = user?.id

  const userEmail = user?.email
  const isStaff = user?.role === 'staff' || user?.role === 'admin'

  const refresh = useCallback(() => {
    // Guests have no orders, so skip the requests entirely to save bandwidth
    if (!userId && !userEmail) {
      setOrders([])
      setPayments([])
      return
    }
    // Staff need every order; customers only fetch their own
    api
      .getOrders(isStaff ? undefined : userEmail)
      .then((data) => Array.isArray(data) && setOrders(data))
      .catch(() => {})
    // Same rule for payments: customers only fetch the payments for their own orders
    api.getPayments(isStaff ? undefined : userEmail).then((data) => Array.isArray(data) && setPayments(data)).catch(() => {})
    if (userId) {
      setReadIds(loadReadIds(userId))
      api
        .getNotifications(userId)
        .then((data) => Array.isArray(data) && setServerNotifications(data))
        .catch(() => {})
    } else {
      setServerNotifications([])
      setLocalNotifications([])
    }
  }, [userId, userEmail, isStaff])

  const pushNotification = (title, message) =>
    setLocalNotifications((prev) => [
      { notificationID: `local-${Date.now()}`, title, message, isRead: false, createdAt: new Date().toISOString() },
      ...prev,
    ])

  const ordersWithPayment = useMemo(
    () =>
      orders.map((order) => {
        const latestPayment = payments.find((p) => p.orderID === order.orderID)
        return {
          ...order,
          paymentStatus: latestPayment?.status || order.paymentStatus || 'Pending',
          paymentID: latestPayment?.paymentID || null,
          paymentReference: latestPayment?.referenceNumber || '',
        }
      }),
    [orders, payments],
  )

  const derivedNotifications = useMemo(() => {
    if (!user) return []
    const isStaff = user.role === 'staff' || user.role === 'admin'
    const relevant = isStaff
      ? ordersWithPayment
      : ordersWithPayment.filter(
        (o) => !o.customerEmail || !user.email || o.customerEmail.toLowerCase() === user.email.toLowerCase(),
      )

    return relevant.slice(0, 25).map((o) => {
      const id = `order-${o.orderID || o.orderCode}-${o.status}-${o.paymentStatus}`
      return {
        notificationID: id,
        title: isStaff ? `Order ${o.orderCode} (${o.status})` : `Order ${o.orderCode} is ${o.status}`,
        message: isStaff
          ? `${o.customerName} · ${o.fulfillmentType} · Payment: ${o.paymentStatus || 'Pending'}`
          : `${o.fulfillmentType} · Payment: ${o.paymentStatus || 'Pending'}`,
        isRead: readIds.includes(id),
        createdAt: o.createdAt || new Date().toISOString(),
      }
    })
  }, [user, ordersWithPayment, readIds])

  const notifications = useMemo(() => {
    if (!user) return []
    if (serverNotifications.length > 0) {
      return serverNotifications
    }
    const merged = [...localNotifications, ...derivedNotifications]
    return merged.map((n) => ({
      ...n,
      isRead: Boolean(n.isRead || readIds.includes(String(n.notificationID))),
    }))
  }, [user, serverNotifications, localNotifications, derivedNotifications, readIds])

  const markNotificationRead = async (notificationID) => {
    const idStr = String(notificationID)
    setReadIds((prev) => {
      const next = prev.includes(idStr) ? prev : [...prev, idStr]
      saveReadIds(user?.id, next)
      return next
    })
    setServerNotifications((prev) =>
      prev.map((n) => (n.notificationID === notificationID ? { ...n, isRead: true } : n)),
    )
    setLocalNotifications((prev) =>
      prev.map((n) => (n.notificationID === notificationID ? { ...n, isRead: true } : n)),
    )
    if (typeof notificationID === 'number') {
      try {
        await api.markNotificationRead(notificationID)
      } catch {
        // ignore
      }
    }
  }

  const markAllNotificationsRead = async () => {
    const allIds = notifications.map((n) => String(n.notificationID))
    setReadIds((prev) => {
      const next = Array.from(new Set([...prev, ...allIds]))
      saveReadIds(user?.id, next)
      return next
    })
    setServerNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    setLocalNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    if (user?.id) {
      try {
        await api.markAllNotificationsRead(user.id)
      } catch {
        // ignore
      }
    }
  }

  const unreadCount = useMemo(() => notifications.filter((n) => !n.isRead).length, [notifications])

  const placeOrder = async (checkoutPayload, cart) => {
    const orderPayload = {
      ...checkoutPayload,
      userID: user?.id || null,
      status: 'Pending',
      items: cart.map((item) => ({
        productID: item.productID,
        productName: item.name,
        unitPrice: item.price,
        quantity: item.quantity,
        optionsSummary: item.options.join(', '),
        optionTotal: item.optionTotal,
        notes: item.notes || '',
      })),
    }

    let created
    try {
      created = await api.createOrder(orderPayload)
    } catch {
      created = {
        ...orderPayload,
        orderID: Date.now(),
        orderCode: `PC-${String(orders.length + 1).padStart(4, '0')}`,
        createdAt: new Date().toISOString(),
      }
    }

    const enriched = { ...created, estimate: checkoutPayload.estimate, paymentStatus: 'Pending' }
    setOrders((prev) => [enriched, ...prev])
    pushNotification(`Order ${enriched.orderCode} placed`, 'Submit your QR payment reference to begin verification.')
    refresh()
    return enriched
  }

  const updateOrderStatus = async (orderID, status, cancellationReason) => {
    try {
      await api.updateOrderStatus(orderID, status, cancellationReason)
    } catch {
      // local fallback
    }
    setOrders((prev) => prev.map((o) => (o.orderID === orderID ? { ...o, status, cancellationReason } : o)))
    pushNotification(
      `Order status updated to ${status}`,
      cancellationReason ? `Reason: ${cancellationReason}` : `Your order is now ${status}.`,
    )
    refresh()
  }

  const submitPayment = async (order, refNumber) => {
    const payload = { orderID: order.orderID, referenceNumber: refNumber, amount: order.total, status: 'Pending' }
    let created
    try {
      created = await api.submitPayment(payload)
    } catch {
      created = { ...payload, paymentID: Date.now(), submittedAt: new Date().toISOString() }
    }
    setPayments((prev) => [created, ...prev])
    refresh()
  }

  const verifyPayment = async (paymentID, orderID, status) => {
    try {
      await api.verifyPayment(paymentID, status)
    } catch {
      // local fallback
    }
    setPayments((prev) => prev.map((p) => (p.paymentID === paymentID ? { ...p, status } : p)))
    setOrders((prev) => prev.map((o) => (o.orderID === orderID ? { ...o, paymentStatus: status } : o)))
    refresh()
  }

  const refundPayment = async (paymentID, orderID) => {
    try {
      await api.refundPayment(paymentID)
    } catch {
      // local fallback
    }
    setPayments((prev) => prev.map((p) => (p.paymentID === paymentID ? { ...p, status: 'Refunded' } : p)))
    setOrders((prev) => prev.map((o) => (o.orderID === orderID ? { ...o, paymentStatus: 'Refunded' } : o)))
    refresh()
  }

  return {
    orders: ordersWithPayment,
    payments,
    notifications,
    unreadCount,
    refresh,
    markNotificationRead,
    markAllNotificationsRead,
    placeOrder,
    updateOrderStatus,
    submitPayment,
    verifyPayment,
    refundPayment,
  }
}