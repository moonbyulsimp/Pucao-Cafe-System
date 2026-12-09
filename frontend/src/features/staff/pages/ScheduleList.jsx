import { useState } from 'react'
import { OrderDetailModal } from '../components/OrderDetailModal'
import { OrderTable } from '../components/OrderTable'

function matchesDate(order, selectedDate) {
  if (!selectedDate) return true
  const target = new Date(`${selectedDate}T00:00:00`)
  const formatted = target.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  if (order.pickupDate && order.pickupDate === formatted) return true
  if (order.createdAt) {
    const d = new Date(order.createdAt)
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    if (`${yyyy}-${mm}-${dd}` === selectedDate) return true
  }
  return false
}

export function ScheduleList({ kind, orders, onUpdateStatus, onVerifyPayment }) {
  const [dateFilter, setDateFilter] = useState('')
  const [selected, setSelected] = useState(null)
  const list = orders.filter((o) => o.fulfillmentType === kind && matchesDate(o, dateFilter))

  return (
    <div className="staff-content">
      <div className="filter-bar date-filter">
        <label>
          Schedule date{' '}
          <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        </label>
        <div>
          <b>
            {list.length} {kind === 'Pickup' ? 'pickups' : 'deliveries'}
          </b>
          <span>{dateFilter ? dateFilter : 'All dates'}</span>
        </div>
      </div>
      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Scheduled {kind === 'Pickup' ? 'pickups' : 'deliveries'}</h2>
          </div>
        </div>
        <OrderTable orders={list} onSelect={setSelected} />
      </section>

      <OrderDetailModal
        order={selected}
        onClose={() => setSelected(null)}
        onUpdateStatus={onUpdateStatus}
        onVerifyPayment={onVerifyPayment}
        onOrderUpdated={setSelected}
      />
    </div>
  )
}
