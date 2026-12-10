import { useMemo, useState } from 'react'
import { Button, Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'
import { TimeSlots } from '../components/TimeSlots'

function getUpcomingPickupDates(days = 7) {
  const dates = []
  const currentDate = new Date()

  for (let index = 0; index < days; index++) {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() + index
    )
    const dayOfWeek = date.getDay()
    const isClosed = dayOfWeek === 1 || dayOfWeek === 2
    const label = date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })

    dates.push({
      value: label,
      label: isClosed ? `${label} — Closed` : label,
      disabled: isClosed,
    })
  }

  return dates
}

export function Checkout({ cart, go, zones, user, onPlaceOrder }) {
  const activeZones = zones.filter((zone) => zone.isActive !== false)
  const pickupDates = useMemo(() => getUpcomingPickupDates(7), [])
  const firstOpenDate =
    pickupDates.find((date) => !date.disabled)?.value || pickupDates[0]?.value || ''

  const [type, setType] = useState('Pickup')
  const [zone, setZone] = useState(activeZones[0]?.name || 'Cebu City Center')
  const [slot, setSlot] = useState('2:00 PM')
  const [pickupDate, setPickupDate] = useState(firstOpenDate)
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.contactNumber || '')
  const [email, setEmail] = useState(user?.email || '')
  const [recipientName, setRecipientName] = useState(user?.fullName || '')
  const [recipientPhone, setRecipientPhone] = useState(user?.contactNumber || '')
  const [address, setAddress] = useState(user?.savedAddress || '')
  const [landmark, setLandmark] = useState('')
  const [instructions, setInstructions] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const selectedZone = activeZones.find((zoneItem) => zoneItem.name === zone) || activeZones[0]
  const subtotal = cart.reduce(
    (total, item) => total + (item.price + item.optionTotal) * item.quantity,
    0
  )
  const deliveryFee = type === 'Delivery' ? Number(selectedZone?.fee || 50) : 0
  const isAddressBlocked = type === 'Delivery' && !address.toLowerCase().includes('cebu city')
  const missingContactDetails = !fullName.trim() || !phone.trim() || !email.trim()

  const handleBackToCart = () => {
    go('cart')
  }

  const handleSelectPickup = () => {
    setType('Pickup')
  }

  const handleSelectDelivery = () => {
    setType('Delivery')
  }

  const handleConfirm = async () => {
    setSubmitting(true)
    setError('')

    try {
      await onPlaceOrder({
        customerName: fullName.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim(),
        fulfillmentType: type,
        pickupDate: type === 'Pickup' ? pickupDate : null,
        pickupSlot: type === 'Pickup' ? slot : null,
        deliveryAddress: type === 'Delivery' ? address.trim() : null,
        deliveryLandmark: type === 'Delivery' ? landmark.trim() : null,
        deliveryZone: type === 'Delivery' ? zone : null,
        deliveryInstructions: type === 'Delivery' ? instructions.trim() : null,
        deliveryFee,
        subtotal,
        total: subtotal + deliveryFee,
        estimate: selectedZone?.estimatedTime || '30–45 minutes',
      })
    } catch (err) {
      const msg = err?.message || ''
      setError(
        !msg || /internal server error|internal service error|request failed \(5\d\d\)/i.test(msg)
          ? 'Retry, Confirm order again'
          : msg
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="customer-page content-page">
      <div className="page-title-row">
        <div>
          <button className="back-link" onClick={handleBackToCart}>
            ‹ Back to cart
          </button>
          <h1>Checkout</h1>
          <p>Confirm your contact and fulfillment details.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <div>
          <section className="panel form-panel">
            <span className="step-no">1</span>
            <div className="panel-title">
              <h2>Contact details</h2>
              <p>We’ll use these for order updates.</p>
            </div>
            <div className="two-col">
              <div>
                <label>Full name</label>
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label>Contact number</label>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="09XX XXX XXXX"
                />
              </div>
            </div>
            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@email.com"
            />
          </section>

          <section className="panel form-panel">
            <span className="step-no">2</span>
            <div className="panel-title">
              <h2>Fulfillment</h2>
              <p>Choose exactly one option.</p>
            </div>
            <div className="type-picker">
              <button
                type="button"
                className={type === 'Pickup' ? 'active' : ''}
                onClick={handleSelectPickup}
              >
                <Icon name="coffee" />
                <span>
                  <b>Pickup</b>
                  <small>Collect at the café</small>
                </span>
                <i />
              </button>
              <button
                type="button"
                className={type === 'Delivery' ? 'active' : ''}
                onClick={handleSelectDelivery}
              >
                <Icon name="box" />
                <span>
                  <b>Delivery</b>
                  <small>Sent to your address</small>
                </span>
                <i />
              </button>
            </div>

            {type === 'Delivery' && (
              <div className="delivery-form">
                <p className="info-note">
                  <Icon name="box" /> Delivery is available only within Cebu City.
                </p>
                <div className="two-col">
                  <div>
                    <label>Recipient name</label>
                    <input
                      value={recipientName}
                      onChange={(event) => setRecipientName(event.target.value)}
                      placeholder="Enter recipient name"
                    />
                  </div>
                  <div>
                    <label>Contact number</label>
                    <input
                      value={recipientPhone}
                      onChange={(event) => setRecipientPhone(event.target.value)}
                      placeholder="09XX XXX XXXX"
                    />
                  </div>
                </div>
                <label>Delivery address</label>
                <textarea
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Enter a complete Cebu City address"
                />
                <div className="two-col">
                  <div>
                    <label>Landmark</label>
                    <input
                      value={landmark}
                      onChange={(event) => setLandmark(event.target.value)}
                      placeholder="Nearby landmark"
                    />
                  </div>
                  <div>
                    <label>Delivery zone</label>
                    <select value={zone} onChange={(event) => setZone(event.target.value)}>
                      {activeZones.map((zoneItem) => (
                        <option key={zoneItem.zoneID || zoneItem.name} value={zoneItem.name}>
                          {zoneItem.name} ({peso(zoneItem.fee)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {isAddressBlocked && (
                  <p className="error-note">
                    This address appears to be outside Cebu City. Enter a Cebu City address or
                    choose pickup to continue.
                  </p>
                )}
                <label>Delivery instructions</label>
                <input
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                  placeholder="Gate, floor, or rider notes"
                />
              </div>
            )}
          </section>

          {type === 'Pickup' && (
            <section className="panel form-panel">
              <span className="step-no">3</span>
              <div className="panel-title">
                <h2>Pickup schedule</h2>
                <p>Open Wednesday to Sunday, 2:00 PM to 12:00 AM. Closed Monday and Tuesday.</p>
              </div>
              <label>Pickup date</label>
              <select value={pickupDate} onChange={(event) => setPickupDate(event.target.value)}>
                {pickupDates.map((date) => (
                  <option key={date.value} value={date.value} disabled={date.disabled}>
                    {date.label}
                  </option>
                ))}
              </select>
              <label>Pickup time</label>
              <TimeSlots value={slot} onChange={setSlot} />
            </section>
          )}
        </div>

        <aside className="summary-card sticky">
          <h2>Order summary</h2>
          {cart.map((item, index) => (
            <div className="summary-item" key={index}>
              <span>
                <b>{item.quantity}×</b> {item.name}
                <small>{item.options.join(', ')}</small>
              </span>
              <b>{peso((item.price + item.optionTotal) * item.quantity)}</b>
            </div>
          ))}
          <hr />
          <div>
            <span>Order type</span>
            <b>{type}</b>
          </div>
          {type === 'Pickup' ? (
            <div>
              <span>Pickup schedule</span>
              <b>
                {pickupDate} · {slot}
              </b>
            </div>
          ) : (
            <>
              <div>
                <span>Delivery zone</span>
                <b>{zone}</b>
              </div>
              <div>
                <span>Delivery fee</span>
                <b>{peso(deliveryFee)}</b>
              </div>
              <div>
                <span>Estimated delivery time</span>
                <b>{selectedZone?.estimatedTime || '30–45 minutes'}</b>
              </div>
            </>
          )}
          <div>
            <span>Café hours</span>
            <b>Wed–Sun · 2 PM–12 AM</b>
          </div>
          <div>
            <span>Subtotal</span>
            <b>{peso(subtotal)}</b>
          </div>
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{peso(subtotal + deliveryFee)}</b>
          </div>
          {error && <p className="error-note">{error}</p>}
          <Button
            disabled={isAddressBlocked || !cart.length || missingContactDetails || submitting}
            className="w-full"
            onClick={handleConfirm}
          >
            {submitting ? 'Placing order…' : 'Confirm order'}
          </Button>
          <p>Order placed notifications are sent by email.</p>
        </aside>
      </div>
    </div>
  )
}