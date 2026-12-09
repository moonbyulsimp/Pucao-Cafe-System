import { useState } from 'react'
import { Button, Icon, Modal, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function OrderDetailModal({
  order,
  onClose,
  onUpdateStatus,
  onVerifyPayment,
  onOrderUpdated,
}) {
  const [reason, setReason] = useState('')

  if (!order) return null

  const nextStatuses = {
    Pending: 'Confirmed',
    Confirmed: 'Preparing',
    Preparing: order.fulfillmentType === 'Delivery' ? 'Out for Delivery' : 'Ready for Pickup',
    'Ready for Pickup': 'Completed',
    'Out for Delivery': 'Completed',
  }

  const nextStatus = nextStatuses[order.status]
  const fulfillmentDetails =
    order.fulfillmentType === 'Pickup'
      ? `${order.pickupDate} · ${order.pickupSlot}`
      : [
        order.deliveryAddress,
        order.deliveryLandmark && `Landmark: ${order.deliveryLandmark}`,
        order.deliveryInstructions && `Notes: ${order.deliveryInstructions}`,
      ]
        .filter(Boolean)
        .join(' · ')

  async function handleAdvanceStatus() {
    if (!nextStatus || !onUpdateStatus) return

    await onUpdateStatus(order.orderID, nextStatus)
    onOrderUpdated?.({ ...order, status: nextStatus })
  }

  async function handleCancelOrder() {
    await onUpdateStatus(order.orderID, 'Cancelled', reason.trim())
    onOrderUpdated?.({ ...order, status: 'Cancelled' })
    setReason('')
  }

  async function handleVerifyPayment() {
    await onVerifyPayment(order.paymentID, order.orderID, 'Successful')
    onOrderUpdated?.({ ...order, paymentStatus: 'Successful' })
  }

  return (
    <Modal title={`Order ${order.orderCode}`} onClose={onClose}>
      <div className="order-detail-head">
        <div>
          <span>CUSTOMER</span>
          <b>{order.customerName}</b>
          <small>{order.customerPhone}</small>
        </div>
        <div>
          <span>FULFILLMENT</span>
          <b>{order.fulfillmentType}</b>
          <small>{fulfillmentDetails}</small>
        </div>
        <StatusBadge>{order.status}</StatusBadge>
      </div>

      {order.items?.length > 0 && (
        <div className="detail-items">
          <h3>Items</h3>
          {order.items.map((item, index) => (
            <p key={index}>
              <span>
                {item.quantity}× {item.productName || item.name}
                {item.optionsSummary && <small>{item.optionsSummary}</small>}
              </span>
              <b>
                {peso(
                  (Number(item.unitPrice || item.price) + Number(item.optionTotal || 0)) *
                    item.quantity
                )}
              </b>
            </p>
          ))}
          <p className="detail-total">
            <b>Total</b>
            <b>{peso(order.total)}</b>
          </p>
        </div>
      )}

      {onUpdateStatus && order.status !== 'Completed' && order.status !== 'Cancelled' && (
        <div className="cancel-box">
          <label>Cancellation reason (required to cancel)</label>
          <input
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Enter a reason"
          />
        </div>
      )}

      <div className="modal-foot split">
        {onUpdateStatus && order.status !== 'Completed' && order.status !== 'Cancelled' ? (
          <Button variant="danger" disabled={!reason.trim()} onClick={handleCancelOrder}>
            Cancel order
          </Button>
        ) : (
          <span />
        )}

        {onUpdateStatus && nextStatus && (
          <div className="advance-action">
            {order.status === 'Pending' && order.paymentStatus !== 'Successful' && (
              <>
                <small>
                  {order.paymentID
                    ? `Payment pending verification (Ref: ${order.paymentReference || 'N/A'})`
                    : 'Customer has not submitted QR payment reference yet.'}
                </small>
                {order.paymentID && onVerifyPayment && (
                  <Button variant="outline" onClick={handleVerifyPayment}>
                    <Icon name="check" size={16} /> Verify Payment Now
                  </Button>
                )}
              </>
            )}
            <Button
              disabled={order.status === 'Pending' && order.paymentStatus !== 'Successful'}
              onClick={handleAdvanceStatus}
            >
              {order.status === 'Pending' ? 'Accept Order' : `Mark ${nextStatus}`}{' '}
              <Icon name="arrow" />
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}