import { useState } from 'react'
import { Button, Icon, Modal } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

const FRIES_FLAVORS = ['Cheese', 'Sour Cream', 'BBQ']

export function CustomizeModal({ product, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedOptions, setSelectedOptions] = useState([])
  const [notes, setNotes] = useState('')
  const [flavor, setFlavor] = useState(FRIES_FLAVORS[0])

  const isDrink = product.categoryID === 1 || product.categoryID === 2 || product.categoryID === 3
  const isFood = product.categoryID === 4
  const isFries = product.name.toLowerCase().includes('fries')
  const basePrice = Number(product.price)

  const options = isDrink
    ? [
        { name: 'Espresso Shot', price: 30 },
        { name: 'Syrup (pump)', price: 10 },
      ]
    : isFood
      ? [
          { name: 'Rice', price: 20 },
          { name: 'French Fries', price: 60 },
          { name: 'Waffle', price: 35 },
          { name: 'Hashbrown', price: 35 },
          { name: 'Sauce (pump)', price: 15 },
        ]
      : []

  const optionTotal = options
    .filter((option) => selectedOptions.includes(option.name))
    .reduce((total, option) => total + option.price, 0)

  function handleToggleOption(optionName) {
    setSelectedOptions((currentOptions) => {
      if (currentOptions.includes(optionName)) {
        return currentOptions.filter((option) => option !== optionName)
      }

      return [...currentOptions, optionName]
    })
  }

  function handleDecreaseQuantity() {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1))
  }

  function handleIncreaseQuantity() {
    setQuantity((currentQuantity) => currentQuantity + 1)
  }

  function handleChangeNotes(event) {
    setNotes(event.target.value)
  }

  function handleAddToCart() {
    onAdd({
      ...product,
      price: basePrice,
      quantity,
      notes,
      options: [...(isFries ? [flavor] : []), ...selectedOptions],
      optionTotal,
    })
  }

  return (
    <Modal title="Customize your order" onClose={onClose}>
      <div className="customize-product">
        {product.imageURL ? (
          <img src={product.imageURL} alt={product.name} />
        ) : (
          <div className="product-placeholder">
            <Icon name={isFood ? 'box' : 'coffee'} size={28} />
          </div>
        )}
        <div>
          <span className="eyebrow">CUSTOMIZE</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <b>{peso(basePrice)}</b>
        </div>
      </div>

      {isFries && (
        <>
          <h4 className="field-title">
            Choose a flavor <span>Required</span>
          </h4>
          <div className="size-options">
            {FRIES_FLAVORS.map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="flavor"
                  checked={flavor === item}
                  onChange={() => setFlavor(item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </>
      )}

      {options.length > 0 && (
        <>
          <h4 className="field-title">
            Add something extra <span>Optional</span>
          </h4>
          <div className="option-list">
            {options.map((option) => (
              <label key={option.name}>
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option.name)}
                  onChange={() => handleToggleOption(option.name)}
                />
                <span>{option.name}</span>
                <b>+{peso(option.price)}</b>
              </label>
            ))}
          </div>
        </>
      )}

      <label>Special instructions</label>
      <textarea
        value={notes}
        onChange={handleChangeNotes}
        placeholder="Add preparation notes"
      />

      <div className="modal-foot">
        <div className="stepper">
          <button type="button" onClick={handleDecreaseQuantity}>
            <Icon name="minus" />
          </button>
          <b>{quantity}</b>
          <button type="button" onClick={handleIncreaseQuantity}>
            <Icon name="plus" />
          </button>
        </div>
        <Button onClick={handleAddToCart}>
          Add to cart · {peso((basePrice + optionTotal) * quantity)}
        </Button>
      </div>
    </Modal>
  )
}
