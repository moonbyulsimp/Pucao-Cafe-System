import { Logo } from './Logo'
import { Button } from './Button'

export function NotFound({ go }) {
  return (
    <div className="not-found">
      <Logo />
      <span>404</span>
      <h1>This page is off the menu.</h1>
      <p>Let’s get you back to something useful.</p>
      <Button onClick={go}>Return home</Button>
    </div>
  )
}
