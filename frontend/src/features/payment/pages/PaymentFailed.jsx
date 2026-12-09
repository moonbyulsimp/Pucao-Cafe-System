import { Button, Logo } from '../../../components/ui/index'

export function PaymentFailed({ go }) {
  return (
    <div className="center-shell">
      <Logo />
      <div className="result-card failed">
        <span className="result-icon">×</span>
        <span className="eyebrow">PAYMENT FAILED</span>
        <h1>Payment failed</h1>
        <p>The submitted payment could not be verified. Enter a new reference number to try again.</p>
        <Button className="w-full" onClick={() => go('payment')}>
          Retry Payment
        </Button>
        <Button className="w-full" variant="ghost" onClick={() => go('orders')}>
          View order
        </Button>
        <small>A payment failed notification has been sent.</small>
      </div>
    </div>
  )
}
