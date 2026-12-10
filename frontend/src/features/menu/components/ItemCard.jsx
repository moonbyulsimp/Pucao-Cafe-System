import { Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function ItemCard({ product, onAdd }) {
  return (
    <article
      id={`menu-item-${product.productID}`}
      className={`item-card ${!product.isAvailable ? 'sold-out' : ''}`}
    >
      {product.imageURL ? (
        <div className="item-img">
          <img src={product.imageURL} alt={product.name} loading="lazy" />
          <StatusBadge>{product.isAvailable ? 'Available' : 'Unavailable'}</StatusBadge>
        </div>
      ) : (
        <div className="item-img product-placeholder">
          <Icon name={product.categoryID === 4 ? 'box' : 'coffee'} size={32} />
          <StatusBadge>{product.isAvailable ? 'Available' : 'Unavailable'}</StatusBadge>
        </div>
      )}
      <div className="item-body">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className="item-foot">
          {product.price > 0 ? (
            <b>{peso(product.price)}</b>
          ) : (
            <span className="price-unavailable">Price unavailable</span>
          )}
          <button disabled={!product.isAvailable} onClick={onAdd}>
            <Icon name="plus" size={18} /> Add
          </button>
        </div>
      </div>
    </article>
  )
}
