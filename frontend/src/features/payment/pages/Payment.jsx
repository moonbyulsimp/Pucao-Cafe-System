
import { useState } from 'react'
import { Button, Icon, Logo } from '../../../components/ui/index'
import { peso } from '../../../data/seed'
import {
  MAX_REFERENCE_LENGTH,
  sanitizeReferenceInput,
  validateReferenceNumber,
} from '../../../utils/referenceValidation'

export function Payment({ order, go, onSubmitPayment }) {
  const [reference, setReference] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleReferenceChange = (event) => {
    const { value, warning } = sanitizeReferenceInput(event.target.value)
    setReference(value)
    setError(warning)
  }

  const handleSubmit = async () => {
    const validationError = validateReferenceNumber(reference)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    setError('')
    try {
      await onSubmitPayment(order, reference.toUpperCase())
      go('payment-waiting')
    } catch (err) {
      setError(err?.message || 'Unable to submit payment right now. Please try again.')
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

        <div className="payment-reminder" role="note" aria-label="Important payment reminder">
          <span className="payment-reminder-icon" aria-hidden="true">
            <Icon name="info" size={16} />
          </span>
          <div className="payment-reminder-content">
            <strong>IMPORTANT PAYMENT REMINDER</strong>
            <p>
              This is a GCash QR code. Please be advised that sending money from a non-GCash
              account (such as other banks or e-wallets){' '}
              <strong>may incur additional transfer fees</strong> depending on your payment
              provider.
            </p>
          </div>
        </div>

        <p className="payment-instruction">
          Scan the QR code with your banking or e-wallet app,
          pay the exact amount, then enter your payment
          reference number below.
        </p>

        <div className="reference-label-row">
          <label htmlFor="payment-reference">Reference Number</label>
          <span className="reference-counter" aria-live="polite">
            {reference.length}/{MAX_REFERENCE_LENGTH}
          </span>
        </div>

        <input
          id="payment-reference"
          value={reference}
          onChange={handleReferenceChange}
          maxLength={MAX_REFERENCE_LENGTH}
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Enter payment reference"
          aria-invalid={Boolean(error)}
        />

        {error && <p className="error-note">{error}</p>}

        <Button
          disabled={!reference || submitting}
          className="w-full"
          onClick={handleSubmit}
        >
          {submitting ? 'Submitting…' : 'Submit Payment'}
        </Button>
      </div>
    </div>
  )
}
