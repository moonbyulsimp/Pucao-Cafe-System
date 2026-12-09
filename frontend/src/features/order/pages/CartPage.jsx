import { Button, Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function CartPage({ cart, setCart, go }) {
  const subtotal = cart.reduce(
    (total, item) => total + (item.price + item.optionTotal) * item.quantity,
    0
  )

  function handleRemoveItem(index) {
    setCart((currentCart) => currentCart.filter((item, itemIndex) => itemIndex !== index))
  }

  function handleDecreaseQuantity(index) {
    setCart((currentCart) =>
      currentCart.map((item, itemIndex) => {
        if (itemIndex !== index) return item

        return {
          ...item,
          quantity: Math.max(1, item.quantity - 1),
        }
      })
    )
  }

  function handleIncreaseQuantity(index) {
    setCart((currentCart) =>
      currentCart.map((item, itemIndex) => {
        if (itemIndex !== index) return item

        return {
          ...item,
          quantity: item.quantity + 1,
        }
      })
    )
  }

  return (
    <div className="customer-page content-page narrow-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">YOUR ORDER</span>
          <h1>Your cart</h1>
          <p>Review your items before checkout.</p>
        </div>
      </div>

      {!cart.length ? (
        <div className="empty">
          <span className="round-icon">
            <Icon name="cart" />
          </span>
          <h2>Your cart is empty</h2>
          <p>Add something delicious from the menu.</p>
          <Button onClick={() => go('menu')}>Browse menu</Button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="panel">
            <div className="panel-head">
              <h2>
                {cart.length} {cart.length === 1 ? 'item' : 'items'}
              </h2>
              <button className="text-link" onClick={() => setCart([])}>
                Clear cart
              </button>
            </div>

            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                {item.imageURL ? (
                  <img src={item.imageURL} alt={item.name} loading="lazy" />
                ) : (
                  <div
                    className="admin-product-placeholder"
                    style={{ width: 80, height: 80 }}
                  >
                    <Icon name={item.categoryID === 4 ? 'box' : 'coffee'} size={24} />
                  </div>
                )}

                <div className="grow">
                  <h3>{item.name}</h3>
                  <p>
                    {item.options.join(', ') || 'Regular'}
                    {item.notes && ` · “${item.notes}”`}
                  </p>
                  <button className="remove" onClick={() => handleRemoveItem(index)}>
                    Remove
                  </button>
                </div>

                <div className="cart-right">
                  <b>{peso((item.price + item.optionTotal) * item.quantity)}</b>
                  <div className="stepper small">
                    <button onClick={() => handleDecreaseQuantity(index)}>−</button>
                    <b>{item.quantity}</b>
                    <button onClick={() => handleIncreaseQuantity(index)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <aside className="summary-card">
            <h2>Order summary</h2>
            <div>
              <span>Subtotal</span>
              <b>{peso(subtotal)}</b>
            </div>
            <div>
              <span>Delivery fee</span>
              <span>Calculated at checkout</span>
            </div>
            <hr />
            <div className="total">
              <span>Estimated total</span>
              <b>{peso(subtotal)}</b>
            </div>
            <Button className="w-full" onClick={() => go('checkout')}>
              Proceed to checkout <Icon name="arrow" />
            </Button>
            <p>Availability and pricing are re-checked at checkout.</p>
          </aside>
        </div>
      )}
    </div>
  )
}