import { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Icon } from '../../../components/ui/index'
import { api } from '../../../services/api'
import { OrderDetailModal } from '../components/OrderDetailModal'
import { OrderTable } from '../components/OrderTable'

const PAGE_SIZE = 10

export function StaffOrders({ orders, payments = [], onUpdateStatus, onVerifyPayment }) {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All fulfillment types')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(0)
  const [pageData, setPageData] = useState({ content: [], totalElements: 0, totalPages: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Wait until the user stops typing, then search from the first page
  useEffect(() => {
    if (search === debouncedSearch) return undefined
    const timer = setTimeout(() => {
      setLoading(true)
      setPage(0)
      setDebouncedSearch(search)
    }, 300)
    return () => clearTimeout(timer)
  }, [search, debouncedSearch])

  const loadPage = useCallback(
    () =>
      api
        .getOrdersPage({
          page,
          size: PAGE_SIZE,
          status: statusFilter,
          type: typeFilter,
          search: debouncedSearch,
        })
        .then((data) => {
          setPageData({
            content: Array.isArray(data?.content) ? data.content : [],
            totalElements: data?.totalElements || 0,
            totalPages: data?.totalPages || 0,
          })
          setError('')
        })
        .catch(() => setError('Could not load orders. Please try again.'))
        .finally(() => setLoading(false)),
    [page, statusFilter, typeFilter, debouncedSearch],
  )

  // Reload this page when the page or filters change, and whenever the app refreshes its orders
  useEffect(() => {
    loadPage()
  }, [loadPage, orders])

  function goToPage(nextPage) {
    setLoading(true)
    setPage(nextPage)
  }

  function changeFilter(setter, value) {
    setLoading(true)
    setPage(0)
    setter(value)
  }

  function retry() {
    setLoading(true)
    loadPage()
  }

  // Attach the latest payment status to each order on this page
  const pageOrders = useMemo(
    () =>
      pageData.content.map((order) => {
        const latestPayment = payments.find((p) => p.orderID === order.orderID)
        return {
          ...order,
          paymentStatus: latestPayment?.status || order.paymentStatus || 'Pending',
          paymentID: latestPayment?.paymentID || null,
          paymentReference: latestPayment?.referenceNumber || '',
        }
      }),
    [pageData.content, payments],
  )

  async function handleUpdateStatus(...args) {
    await onUpdateStatus(...args)
    loadPage()
  }

  async function handleVerifyPayment(...args) {
    await onVerifyPayment(...args)
    loadPage()
  }

  const { totalElements, totalPages } = pageData
  const firstShown = totalElements === 0 ? 0 : page * PAGE_SIZE + 1
  const lastShown = Math.min((page + 1) * PAGE_SIZE, totalElements)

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
        <select value={statusFilter} onChange={(event) => changeFilter(setStatusFilter, event.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Preparing</option>
          <option>Ready for Pickup</option>
          <option>Out for Delivery</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select value={typeFilter} onChange={(event) => changeFilter(setTypeFilter, event.target.value)}>
          <option>All fulfillment types</option>
          <option>Pickup</option>
          <option>Delivery</option>
        </select>
      </div>

      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>All orders</h2>
            <p>
              {loading && !pageOrders.length
                ? 'Loading orders…'
                : `Showing ${firstShown}–${lastShown} of ${totalElements} orders`}
            </p>
          </div>
        </div>

        {error ? (
          <div className="table-empty">
            <Icon name="box" />
            <h3>{error}</h3>
            <Button variant="outline" onClick={retry}>Retry</Button>
          </div>
        ) : (
          <OrderTable orders={pageOrders} onSelect={setSelectedOrder} />
        )}

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Order pages">
            <Button variant="outline" disabled={page === 0 || loading} onClick={() => goToPage(Math.max(page - 1, 0))}>
              Previous
            </Button>
            <span className="pagination-info">
              Page {page + 1} of {totalPages}
            </span>
            <Button
              variant="outline"
              disabled={page + 1 >= totalPages || loading}
              onClick={() => goToPage(Math.min(page + 1, totalPages - 1))}
            >
              Next
            </Button>
          </nav>
        )}
      </section>

      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateStatus}
        onVerifyPayment={handleVerifyPayment}
        onOrderUpdated={setSelectedOrder}
      />
    </div>
  )
}
