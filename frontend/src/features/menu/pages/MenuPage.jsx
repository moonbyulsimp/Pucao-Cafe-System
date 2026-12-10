import { useEffect, useState } from 'react'
import { Icon } from '../../../components/ui/index'
import { ItemCard } from '../components/ItemCard'

export function MenuPage({ products, categories, onSelect, targetProduct, onTargetHandled }) {
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!targetProduct) return
    const catName = categories.find((c) => c.categoryID === targetProduct.categoryID)?.name
    if (catName) setActive(catName)
    setSearch('')

    const frameId = requestAnimationFrame(() => {
      const el = document.getElementById(`menu-item-${targetProduct.productID}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      onTargetHandled?.()
    })

    return () => cancelAnimationFrame(frameId)
  }, [targetProduct, categories, onTargetHandled])
  const visible = products.filter(
    (p) =>
      (active === 'All' || categories.find((c) => c.categoryID === p.categoryID)?.name === active) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="customer-page content-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">FRESHLY PREPARED</span>
          <h1>The Pucào menu</h1>
          <p>Explore drinks, meals, desserts, and extras.</p>
        </div>
      </div>

      <div className="menu-tools">
        <div className="search">
          <Icon name="search" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the menu" />
        </div>
        <div className="tabs">
          {['All', ...categories.map((c) => c.name)].map((c) => (
            <button className={active === c ? 'active' : ''} onClick={() => setActive(c)} key={c}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {categories
        .filter((c) => active === 'All' || active === c.name)
        .map((cat) => {
          const items = visible.filter((p) => p.categoryID === cat.categoryID)
          const regular = items.filter((p) => !p.subheading)
          const groups = [...new Set(items.map((p) => p.subheading).filter(Boolean))]
          return items.length ? (
            <section className="menu-section" key={cat.categoryID}>
              <div className="section-head">
                <h2>{cat.name}</h2>
                <span>{items.length} items</span>
              </div>
              {regular.length > 0 && (
                <div className="item-grid">
                  {regular.map((p) => (
                    <ItemCard key={p.productID} product={p} onAdd={() => onSelect(p)} />
                  ))}
                </div>
              )}
              {groups.map((group) => (
                <div className="menu-subgroup" key={group}>
                  <h3>{group}</h3>
                  <div className="item-grid">
                    {items
                      .filter((p) => p.subheading === group)
                      .map((p) => (
                        <ItemCard key={p.productID} product={p} onAdd={() => onSelect(p)} />
                      ))}
                  </div>
                </div>
              ))}
            </section>
          ) : null
        })}
    </div>
  )
}
