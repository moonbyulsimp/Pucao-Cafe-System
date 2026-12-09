import { useState } from 'react'
import { Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Availability({ products, categories, onToggleAvailability }) {
  const [search, setSearch] = useState('')
  const visible = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="staff-content">
      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Product availability</h2>
            <p>
              {products.filter((p) => p.isAvailable).length} of {products.length} products available
            </p>
          </div>
          <div className="search">
            <Icon name="search" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" />
          </div>
        </div>
        <div className="product-admin-grid">
          {visible.map((p) => (
            <article key={p.productID}>
              <div className="admin-product-placeholder">
                <Icon name={p.categoryID === 3 ? 'box' : 'coffee'} />
              </div>
              <div>
                <h3>{p.name}</h3>
                <p>
                  {categories.find((c) => c.categoryID === p.categoryID)?.name}
                  {p.price > 0 ? ` · ${peso(p.price)}` : ''}
                </p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={p.isAvailable} onChange={() => onToggleAvailability(p)} />
                <span />
              </label>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
