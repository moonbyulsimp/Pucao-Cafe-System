import { Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function OrderTable({ orders, onSelect }) {
  return orders.length ? (
    <div className="data-table">
      <div className="table-row table-head">
        <span>Order</span>
        <span>Customer</span>
        <span>Type &amp; schedule</span>
        <span>Amount</span>
        <span>Status</span>
        <span />
      </div>
      {orders.map((order) => (
        <div
          className={`table-row${onSelect ? ' is-clickable' : ''}`}
          key={order.orderID || order.orderCode}
          role={onSelect ? 'button' : undefined}
          tabIndex={onSelect ? 0 : undefined}
          onClick={onSelect ? () => onSelect(order) : undefined}
          onKeyDown={
            onSelect
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(order)
                  }
                }
              : undefined
          }
        >
          <span data-label="Order">
            <b>{order.orderCode}</b>
            <small>Payment: {order.paymentStatus || 'Pending'}</small>
          </span>
          <span data-label="Customer">{order.customerName}</span>
          <span data-label="Type">
            <b>{order.fulfillmentType}</b>
            <small>
              {order.fulfillmentType === 'Pickup'
                ? `${order.pickupDate} · ${order.pickupSlot}`
                : order.deliveryZone || order.deliveryAddress}
            </small>
          </span>
          <span data-label="Amount">
            <b>{peso(order.total)}</b>
          </span>
          <span data-label="Status">
            <StatusBadge>{order.status}</StatusBadge>
          </span>
          <span>
            <span className="icon-btn" aria-hidden="true">
              <Icon name="chevron" />
            </span>
          </span>
        </div>
      ))}
    </div>
  ) : (
    <div className="table-empty">
      <Icon name="box" />
      <h3>No orders yet</h3>
      <p>New orders will appear here.</p>
    </div>
  )
}