import { useState } from 'react'
import { Button } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Reports({ orders }) {
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [appliedRange, setAppliedRange] = useState({ from: '', to: '' })

  const filteredOrders = orders.filter((o) => {
    if (!appliedRange.from && !appliedRange.to) return true
    const created = o.createdAt ? new Date(o.createdAt).toISOString().slice(0, 10) : ''
    if (!created) return true
    if (appliedRange.from && created < appliedRange.from) return false
    if (appliedRange.to && created > appliedRange.to) return false
    return true
  })

  const totalSales = filteredOrders.filter((o) => o.status !== 'Cancelled').reduce((a, o) => a + Number(o.total || 0), 0)
  const max = Math.max(1, filteredOrders.length)
  const statuses = ['Completed', 'Cancelled', 'Preparing', 'Pending']
  const types = ['Pickup', 'Delivery']

  const exportCsv = () => {
    const header = 'OrderCode,Customer,Fulfillment,Status,PaymentStatus,Total,CreatedAt\n'
    const rows = filteredOrders
      .map(
        (o) =>
          `"${o.orderCode || ''}","${o.customerName || ''}","${o.fulfillmentType || ''}","${o.status || ''}","${o.paymentStatus || 'Pending'}",${o.total || 0},"${o.createdAt || ''}"`
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pucao-sales-report.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="staff-content">
      <div className="report-toolbar">
        <label>
          From
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        </label>
        <label>
          To
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </label>
        <Button onClick={() => setAppliedRange({ from: fromDate, to: toDate })}>Apply range</Button>
        <Button variant="outline" onClick={exportCsv}>
          Export
        </Button>
        <Button variant="outline" onClick={() => window.print()}>
          Print
        </Button>
      </div>
      <div className="metric-grid report-metrics">
        <article>
          <span>Total sales</span>
          <b>{peso(totalSales)}</b>
          <small>{totalSales > 0 ? 'Across active orders' : 'No sales in this range'}</small>
        </article>
        <article>
          <span>Number of orders</span>
          <b>{filteredOrders.length}</b>
          <small>{filteredOrders.length > 0 ? 'Total recorded orders' : 'No orders in this range'}</small>
        </article>
      </div>
      <div className="two-panels">
        <section className="table-panel mini-chart">
          <h2>Orders by status</h2>
          {statuses.map((x) => {
            const count = filteredOrders.filter((o) => o.status === x).length
            return (
              <div key={x}>
                <span>{x}</span>
                <i>
                  <b style={{ width: `${(count / max) * 100}%` }} />
                </i>
                <strong>{count}</strong>
              </div>
            )
          })}
        </section>
        <section className="table-panel mini-chart">
          <h2>Orders by fulfillment type</h2>
          {types.map((x) => {
            const count = filteredOrders.filter((o) => o.fulfillmentType === x).length
            return (
              <div key={x}>
                <span>{x}</span>
                <i>
                  <b style={{ width: `${(count / max) * 100}%` }} />
                </i>
                <strong>{count}</strong>
              </div>
            )
          })}
        </section>
      </div>
    </div>
  )
}
