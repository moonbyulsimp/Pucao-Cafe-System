import { useState } from 'react'
import { Button, Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function MyOrders({ orders, go, onTrack, onRetryPayment, onCancelOrder }) {
  const [tab, setTab] = useState('current')

  const filteredOrders = orders.filter((order) =>
    tab === 'current'
      ? !['Completed', 'Cancelled'].includes(order.status)
      : ['Completed', 'Cancelled'].includes(order.status)
  )

  const handleShowCurrentOrders = () => {
    setTab('current')
  }

  const handleShowPastOrders = () => {
    setTab('past')
  }

  const handleBrowseMenu = () => {
    go('menu')
  }

  return (
    <div className="customer-page content-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">ORDER HISTORY</span>
          <h1>My orders</h1>
          <p>Track current orders or revisit past favorites.</p>
        </div>
      </div>
      <div className="orders-tabs">
        <button
          className={tab === 'current' ? 'active' : ''}
          onClick={handleShowCurrentOrders}
        >
          Current
        </button>
        <button
          className={tab === 'past' ? 'active' : ''}
          onClick={handleShowPastOrders}
        >
          Past orders
        </button>
      </div>

      {!filteredOrders.length ? (
        <div className="empty">
          <span className="round-icon">
            <Icon name="box" />
          </span>
          <h2>No {tab === 'current' ? 'active' : 'past'} orders yet</h2>
          <p>When you place an order, its status and payment details will appear here.</p>
          <Button onClick={handleBrowseMenu}>Browse Menu</Button>
        </div>
      ) : (
        <div className="customer-orders">
          {filteredOrders.map((order) => (
            <article className="order-card" key={order.orderID || order.orderCode}>
              <div className="order-card-head">
                <div>
                  <span>ORDER NUMBER</span>
                  <h3>{order.orderCode}</h3>
                </div>
                <StatusBadge>{order.status}</StatusBadge>
              </div>
              <div className="order-meta">
                <span>
                  <small>FULFILLMENT</small>
                  <b>{order.fulfillmentType}</b>
                </span>
                <span>
                  <small>
                    {order.fulfillmentType === 'Pickup' ? 'SCHEDULE' : 'DELIVERY DETAILS'}
                  </small>
                  {order.fulfillmentType === 'Pickup' ? (
                    <span>
                      {order.pickupDate} · {order.pickupSlot}
                    </span>
                  ) : (
                    <span className="order-delivery-details">
                      <span>{order.deliveryAddress || '—'}</span>
                      {order.deliveryLandmark && (
                        <small>Landmark: {order.deliveryLandmark}</small>
                      )}
                      {order.deliveryInstructions && (
                        <small>Instructions: {order.deliveryInstructions}</small>
                      )}
                    </span>
                  )}
                </span>
                <span>
                  <small>PAYMENT</small>
                  <StatusBadge>{order.paymentStatus || 'Pending'}</StatusBadge>
                </span>
                <span>
                  <small>TOTAL</small>
                  <b>{peso(order.total)}</b>
                </span>
              </div>
              <div className="order-actions">
                <Button variant="outline" onClick={() => onTrack(order)}>
                  Track order
                </Button>
                {(order.paymentStatus === 'Failed' ||
                  (order.paymentStatus === 'Pending' && !order.paymentID)) &&
                  order.status !== 'Cancelled' && (
                  <Button onClick={() => onRetryPayment(order)}>
                    {order.paymentStatus === 'Failed' ? 'Retry Payment' : 'Submit Payment'}
                  </Button>
                )}
                {order.status === 'Pending' && (
                  <button className="danger-link" onClick={() => onCancelOrder(order)}>
                    Cancel order
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}