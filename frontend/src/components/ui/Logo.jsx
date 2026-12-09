import { Icon } from './Icon'

export function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <img className="logo-image" src="/pucao-logo2.png" alt="PUCAO" />
    </div>
  )
}