import { Button, Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Tracking({ order, go }) {
  const handleBackToOrders = () => {
    go('orders')
  }

  const handleBrowseMenu = () => {
    go('menu')
  }

  if (!order) {
    return (
      <div className="customer-page content-page narrow-page">
        <button className="back-link" onClick={handleBackToOrders}>
          ‹ Back to my orders
        </button>
        <div className="empty">
          <span className="round-icon">
            <Icon name="box" />
          </span>
          <h2>No order to track</h2>
          <p>Your active order will appear here after checkout.</p>
          <Button onClick={handleBrowseMenu}>Browse Menu</Button>
        </div>
      </div>
    )
  }

  const steps =
    order.fulfillmentType === 'Delivery'
      ? ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Completed']
      : ['Pending', 'Confirmed', 'Preparing', 'Ready for Pickup', 'Completed']
  const currentStepIndex = steps.indexOf(order.status)
  const fulfillmentDetails =
    order.fulfillmentType === 'Pickup'
      ? order.pickupSlot || '—'
      : order.deliveryAddress
  const cancellationMessage = order.cancellationReason
    ? `Reason: ${order.cancellationReason}`
    : 'Contact the café if you have questions.'

  return (
    <div className="customer-page content-page narrow-page">
      <button className="back-link" onClick={handleBackToOrders}>
        ‹ Back to my orders
      </button>
      <div className="tracking-head">
        <div>
          <span className="eyebrow">ORDER TRACKING</span>
          <h1>Order {order.orderCode}</h1>
          <p>
            {order.fulfillmentType} · {fulfillmentDetails}
          </p>
        </div>
        <StatusBadge>{order.status}</StatusBadge>
      </div>

      <div className="tracking-layout">
        <section className="panel timeline-panel">
          <h2>Order progress</h2>
          {order.status === 'Cancelled' ? (
            <div className="form-error-banner">
              <b>This order was cancelled</b>
              <span>{cancellationMessage}</span>
            </div>
          ) : (
            <div className="timeline">
              {steps.map((step, index) => {
                const isComplete = currentStepIndex >= index

                return (
                  <div className={isComplete ? 'done' : ''} key={step}>
                    <span>
                      {isComplete ? <Icon name="check" size={16} /> : index + 1}
                    </span>
                    <div>
                      <h3>{step}</h3>
                      <p>{isComplete ? 'Completed' : 'Upcoming'}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <aside className="summary-card">
          <h2>Order details</h2>
          {(order.items || []).map((item, index) => (
            <div key={index}>
              <span>
                {item.quantity}× {item.productName || item.name}
                {item.optionsSummary && (
                  <small className="item-options-sub">{item.optionsSummary}</small>
                )}
              </span>
              <b>
                {peso(
                  (Number(item.unitPrice || item.price) + Number(item.optionTotal || 0)) *
                    item.quantity
                )}
              </b>
            </div>
          ))}
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{peso(order.total)}</b>
          </div>
        </aside>
      </div>
    </div>
  )
}