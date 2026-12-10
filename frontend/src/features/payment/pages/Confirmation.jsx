import { Button, Icon, Logo, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Confirmation({ order, reference, go }) {
  return (
    <div className="center-shell confirmation-shell">
      <Logo />
      <div className="result-card success">
        <span className="result-icon">
          <Icon name="check" size={34} />
        </span>
        <span className="eyebrow">ORDER &amp; PAYMENT CONFIRMED</span>
        <h1>Payment confirmed</h1>
        <p>Your payment was verified as successful.</p>
        <div className="confirmation-no">
          <span>ORDER NUMBER</span>
          <b>{order?.orderCode || 'PC-0001'}</b>
          <StatusBadge>Successful</StatusBadge>
        </div>
        <div className="confirm-details">
          <div>
            <span>Fulfillment</span>
            <b>{order?.fulfillmentType || 'Pickup'}</b>
          </div>
          {order?.fulfillmentType === 'Pickup' ? (
            <>
              <div>
                <span>Pickup schedule</span>
                <b>{order?.pickupSlot || '—'}</b>
              </div>
              <div>
                <span>Pickup at</span>
                <b>Pucào, Cebu City, Philippines</b>
              </div>
            </>
          ) : (
            <>
              <div>
                <span>Estimated delivery</span>
                <b>{order?.estimate || '30–45 minutes'}</b>
              </div>
              <div>
                <span>Deliver to</span>
                <b>{order?.deliveryAddress}</b>
              </div>
            </>
          )}
          <div>
            <span>Amount paid</span>
            <b>{peso(order?.total || 0)}</b>
          </div>
          <div>
            <span>Reference</span>
            <b>{reference}</b>
          </div>
        </div>
        <div className="confirm-items">
          <h3>Order items</h3>
          {(order?.items || []).map((i, x) => (
            <p key={x}>
              <span>
                {i.quantity}× {i.productName || i.name}
                {i.optionsSummary && <small className="item-options-sub">{i.optionsSummary}</small>}
              </span>
              <b>{peso((Number(i.unitPrice || i.price) + Number(i.optionTotal || 0)) * i.quantity)}</b>
            </p>
          ))}
        </div>
        <Button className="w-full" onClick={() => go('orders')}>
          View my orders <Icon name="arrow" />
        </Button>
      </div>
    </div>
  )
}
