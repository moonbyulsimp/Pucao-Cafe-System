import { useState } from 'react'
import { Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Payments({ payments, orders, onVerifyPayment, onRefundPayment }) {
  const [filter, setFilter] = useState('All payment statuses')
  const rows = payments
    .map((p) => {
      const order = orders.find((o) => o.orderID === p.orderID)
      return { ...p, orderCode: order?.orderCode || `PC-${String(p.orderID).padStart(4, '0')}` }
    })
    .filter((p) => filter === 'All payment statuses' || p.status === filter)

  return (
    <div className="staff-content">
      <div className="filter-bar">
        <input type="date" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All payment statuses</option>
          <option>Pending</option>
          <option>Successful</option>
          <option>Failed</option>
          <option>Refunded</option>
        </select>
      </div>
      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Payment Verification</h2>
            <p>Review customer-submitted QR payment references.</p>
          </div>
        </div>
        {rows.length ? (
          <div className="data-table payments-table">
            <div className="table-row table-head">
              <span>Order</span>
              <span>Amount</span>
              <span>Reference</span>
              <span>Submitted</span>
              <span>Status</span>
              <span>Actions</span>
            </div>
            {rows.map((p) => (
              <div className="table-row" key={p.paymentID}>
                <span>
                  <b>{p.orderCode}</b>
                </span>
                <span>
                  <b>{peso(p.amount)}</b>
                </span>
                <span>{p.referenceNumber}</span>
                <span>{p.submittedAt ? new Date(p.submittedAt).toLocaleString() : 'Just now'}</span>
                <span>
                  <StatusBadge>{p.status}</StatusBadge>
                </span>
                <span className="payment-actions">
                  {p.status === 'Pending' ? (
                    <>
                      <button
                        type="button"
                        className="icon-action"
                        aria-label="Mark as Successful"
                        title="Mark as Successful"
                        onClick={() => onVerifyPayment(p.paymentID, p.orderID, 'Successful')}
                      >
                        <Icon name="check" size={18} />
                      </button>
                      <button
                        type="button"
                        className="icon-action fail"
                        aria-label="Mark as Failed"
                        title="Mark as Failed"
                        onClick={() => onVerifyPayment(p.paymentID, p.orderID, 'Failed')}
                      >
                        <Icon name="x" size={18} />
                      </button>
                    </>
                  ) : p.status === 'Successful' ? (
                    <button className="fail" onClick={() => onRefundPayment(p.paymentID, p.orderID)}>
                      Issue Refund
                    </button>
                  ) : (
                    'Reviewed'
                  )}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-empty">
            <Icon name="check" />
            <h3>No payments to verify</h3>
            <p>Submitted payment references will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
