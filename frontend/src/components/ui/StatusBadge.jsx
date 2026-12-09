import { statusTone } from '../../data/seed'

export function StatusBadge({ children }) {
  return (
    <span className={`status status-${statusTone[children] || 'gray'}`}>
      <i />
      {children}
    </span>
  )
}
