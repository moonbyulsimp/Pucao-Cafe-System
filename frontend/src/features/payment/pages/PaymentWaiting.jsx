import { useEffect } from 'react'
import { Button, Icon, Logo } from '../../../components/ui/index'

// How often to re-check the payment status while the customer waits on this screen
const CHECK_INTERVAL_MS = 10000

export function PaymentWaiting({ go, order, onRefresh }) {
  const paymentStatus = order?.paymentStatus

  // Re-check the order every 10 seconds so staff verification shows up quickly
  useEffect(() => {
    if (!onRefresh) return
    const timer = setInterval(onRefresh, CHECK_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [onRefresh])

  // Move to the result screen once staff mark the payment as failed or successful
  useEffect(() => {
    if (paymentStatus === 'Failed') go('payment-failed')
    if (paymentStatus === 'Successful') go('confirmation')
  }, [paymentStatus, go])

  return (
    <div className="center-shell">
      <Logo />
      <div className="result-card">
        <span className="result-icon pending-icon">
          <Icon name="clock" size={32} />
        </span>
        <span className="eyebrow">PAYMENT PENDING</span>
        <h1>Waiting for payment verification</h1>
        <p>Your reference number was submitted. The café will prepare your order only after the payment is verified.</p>
        <Button className="w-full" onClick={() => go('orders')}>
          View my order
        </Button>
        <small>We’ll notify you when the payment is successful or failed.</small>
      </div>
    </div>
  )
}
