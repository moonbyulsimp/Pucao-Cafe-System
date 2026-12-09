
import { useState } from 'react'
import { Button, Logo } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Payment({ order, go, onSubmitPayment }) {
  const [reference, setReference] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      await onSubmitPayment(order, reference.trim())
      go('payment-waiting')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="payment-shell">
      <Logo />

      <div className="payment-card">
        <span className="eyebrow">QR CODE PAYMENT</span>
        <h1>Pay with QR Code</h1>

        <div className="payment-order">
          <span>
            Order number
            <b>{order?.orderCode || 'PC-0001'}</b>
          </span>

          <span>
            Total amount due
            <b>{peso(order?.total || 0)}</b>
          </span>
        </div>

        <div className="qr-image-container">
          <img
            src="/pucao-payment-qr.png"
            alt="Pucao Cafe Payment QR Code"
            className="payment-qr-image"
          />

        </div>

        <p className="payment-instruction">
          Scan the QR code with your banking or e-wallet app,
          pay the exact amount, then enter your payment
          reference number below.
        </p>

        <label>Reference Number</label>

        <input
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder="Enter payment reference"
        />

        <Button
          disabled={!reference.trim() || submitting}
          className="w-full"
          onClick={handleSubmit}
        >
          {submitting ? 'Submitting…' : 'Submit Payment'}
        </Button>
      </div>
    </div>
  )
}
