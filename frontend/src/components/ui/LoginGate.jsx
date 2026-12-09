import { Icon } from './Icon'
import { Button } from './Button'

export function LoginGate({ openLogin }) {
  return (
    <div className="customer-page content-page narrow-page">
      <div className="login-gate">
        <span className="round-icon">
          <Icon name="user" />
        </span>
        <span className="eyebrow">ACCOUNT REQUIRED</span>
        <h1>Log in or sign up to continue</h1>
        <p>Your cart is saved while you access your Pucào account.</p>
        <div>
          <Button onClick={openLogin}>Log in</Button>
          <Button variant="outline" onClick={openLogin}>
            Sign up
          </Button>
        </div>
      </div>
    </div>
  )
}
