import { useState } from 'react'
import { Icon } from '../../../components/ui/index'
import { OrderDetailModal } from '../components/OrderDetailModal'
import { OrderTable } from '../components/OrderTable'

export function StaffOrders({ orders, onUpdateStatus, onVerifyPayment }) {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All fulfillment types')
  const [search, setSearch] = useState('')

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter
    const matchesType =
      typeFilter === 'All fulfillment types' || order.fulfillmentType === typeFilter
    const searchTerm = search.toLowerCase()
    const matchesSearch =
      order.orderCode?.toLowerCase().includes(searchTerm) ||
      order.customerName?.toLowerCase().includes(searchTerm)

    return matchesStatus && matchesType && matchesSearch
  })

  function handleCloseOrderDetails() {
    setSelectedOrder(null)
  }

  return (
    <div className="staff-content">
      <div className="filter-bar">
        <div className="search">
          <Icon name="search" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search order or customer"
          />
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Preparing</option>
          <option>Ready for Pickup</option>
          <option>Out for Delivery</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
          <option>All fulfillment types</option>
          <option>Pickup</option>
          <option>Delivery</option>
        </select>
      </div>

      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>All orders</h2>
            <p>{filteredOrders.length} orders</p>
          </div>
        </div>
        <OrderTable orders={filteredOrders} onSelect={setSelectedOrder} />
      </section>

      <OrderDetailModal
        order={selectedOrder}
        onClose={handleCloseOrderDetails}
        onUpdateStatus={onUpdateStatus}
        onVerifyPayment={onVerifyPayment}
        onOrderUpdated={setSelectedOrder}
      />
    </div>
  )
}