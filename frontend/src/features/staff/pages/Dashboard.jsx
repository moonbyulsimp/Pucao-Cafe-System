import { Button, Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'
import { OrderTable } from '../components/OrderTable'

export function Dashboard({ role, go, orders, payments }) {
  const pickupCount = orders.filter((o) => o.fulfillmentType === 'Pickup').length
  const deliveryCount = orders.filter((o) => o.fulfillmentType === 'Delivery').length
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length
  const upcomingOrders = orders.filter((o) => ['Confirmed', 'Preparing', 'Ready for Pickup', 'Out for Delivery'].includes(o.status)).length
  const totalSales = orders.filter((o) => o.status !== 'Cancelled').reduce((a, o) => a + Number(o.total || 0), 0)
  const pendingPayments = payments.filter((p) => p.status === 'Pending').length
  const failedPayments = payments.filter((p) => p.status === 'Failed').length
  const maxFulfill = Math.max(1, orders.length)

  return (
    <div className="staff-content">
      {(pendingPayments > 0 || pendingOrders > 0) && (
        <div className="alert-banner">
          <span>
            <Icon name="bell" />
          </span>
          <div>
            <b>Attention needed</b>
            <p>
              {pendingPayments} payment{pendingPayments === 1 ? '' : 's'} awaiting verification · {pendingOrders} pending order
              {pendingOrders === 1 ? '' : 's'}
            </p>
          </div>
          <Button variant="cream" onClick={() => go(pendingPayments > 0 ? 'payments' : 'staff-orders')}>
            {pendingPayments > 0 ? 'Verify payments' : 'Review orders'}
          </Button>
        </div>
      )}

      <div className="metric-grid">
        <article>
          <span>Today’s orders</span>
          <b>{orders.length}</b>
          <small>
            {pickupCount} pickup · {deliveryCount} delivery
          </small>
        </article>
        <article>
          <span>Pending orders</span>
          <b>{pendingOrders}</b>
          <small>{pendingOrders ? `${pendingOrders} need attention` : 'No orders need attention'}</small>
        </article>
        <article>
          <span>Upcoming today</span>
          <b>{upcomingOrders}</b>
          <small>{upcomingOrders ? `${upcomingOrders} in progress` : 'No upcoming orders'}</small>
        </article>
        {role === 'admin' && (
          <article className="accent-metric">
            <span>Today’s sales</span>
            <b>{peso(totalSales)}</b>
            <small>{totalSales > 0 ? 'Gross order total' : 'No sales recorded'}</small>
          </article>
        )}
      </div>

      {role === 'admin' && (
        <div className="mini-stats">
          <span>Payment status</span>
          <div>
            <b>{pendingPayments}</b> Pending
          </div>
          <div>
            <b>{failedPayments}</b> Failed
          </div>
        </div>
      )}

      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Today’s orders</h2>
            <p>Grouped across pickup and delivery</p>
          </div>
          <button className="text-link" onClick={() => go('staff-orders')}>
            View all orders →
          </button>
        </div>
        <OrderTable orders={orders.slice(0, 4)} onSelect={() => go('staff-orders')} />
      </section>

      <div className="two-panels">
        <section className="table-panel">
          <div className="panel-head">
            <h2>By status</h2>
          </div>
          <div className="status-counts">
            {['Pending', 'Confirmed', 'Preparing', 'Ready for Pickup', 'Out for Delivery', 'Completed'].map((s) => (
              <div key={s}>
                <StatusBadge>{s}</StatusBadge>
                <b>{orders.filter((o) => o.status === s).length}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="table-panel">
          <div className="panel-head">
            <h2>Fulfillment mix</h2>
          </div>
          <div className="fulfill-bars">
            <div>
              <span>
                Pickup <b>{pickupCount}</b>
              </span>
              <i>
                <b style={{ width: `${(pickupCount / maxFulfill) * 100}%` }} />
              </i>
            </div>
            <div>
              <span>
                Delivery <b>{deliveryCount}</b>
              </span>
              <i>
                <b style={{ width: `${(deliveryCount / maxFulfill) * 100}%` }} />
              </i>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
