import { useState } from 'react'
import { Button, Icon, Modal } from '../../../components/ui/index'
import { FOOD_ADD_ONS, getDrinkAddOns } from '../../../data/drinkAddOns'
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

  const options = isDrink ? getDrinkAddOns(product.name) : isFood ? FOOD_ADD_ONS : []

  const selectedOptionObjects = options.filter((option) => selectedOptions.includes(option.name))
  const optionTotal = selectedOptionObjects.reduce((total, option) => total + option.price, 0)
  const unitFinalPrice = basePrice + optionTotal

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
      options: [
        ...(isFries ? [flavor] : []),
        ...selectedOptionObjects.map((option) => `${option.name} (+${peso(option.price)})`),
      ],
      selectedAddOns: selectedOptionObjects,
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
            Add-Ons <span>Optional</span>
          </h4>
          <div className="option-list">
            {options.map((option) => {
              const checked = selectedOptions.includes(option.name)
              return (
                <label key={option.name} className={checked ? 'is-selected' : ''}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggleOption(option.name)}
                  />
                  <span>{option.name}</span>
                  <b>+{peso(option.price)}</b>
                </label>
              )
            })}
          </div>

          {selectedOptionObjects.length > 0 && (
            <div className="selected-addons-summary">
              <div className="selected-addons-chips">
                {selectedOptionObjects.map((option) => (
                  <button
                    type="button"
                    key={option.name}
                    className="addon-chip"
                    onClick={() => handleToggleOption(option.name)}
                    aria-label={`Remove ${option.name}`}
                  >
                    <span>
                      {option.name} (+{peso(option.price)})
                    </span>
                    <Icon name="x" size={12} />
                  </button>
                ))}
              </div>
              <div className="addon-price-breakdown">
                <span>
                  Base {peso(basePrice)} + Add-ons {peso(optionTotal)}
                </span>
                <b>{peso(unitFinalPrice)} each</b>
              </div>
            </div>
          )}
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
          Add to cart · {peso(unitFinalPrice * quantity)}
        </Button>
      </div>
    </Modal>
  )
}
