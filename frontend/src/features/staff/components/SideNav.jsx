import { Icon, Logo } from '../../../components/ui/index'
import { adminNav, staffNav } from '../constants'

export function SideNav({ role, page, setPage, logout, user }) {
  const initials = (user?.fullName || 'PU')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <aside className="side-nav">
      <Logo light />
      <div className="side-label">OPERATIONS</div>
      <nav>
        {staffNav.map(([id, l]) => (
          <button className={page === id ? 'active' : ''} onClick={() => setPage(id)} key={id}>
            <Icon name={id === 'dashboard' ? 'box' : id === 'staff-orders' ? 'cart' : id === 'payments' ? 'check' : 'clock'} />
            {l}
          </button>
        ))}
      </nav>
      {role === 'admin' && (
        <>
          <div className="side-label">ADMINISTRATION</div>
          <nav>
            {adminNav.map(([id, l]) => (
              <button className={page === id ? 'active' : ''} onClick={() => setPage(id)} key={id}>
                <Icon name={id === 'menu-management' ? 'coffee' : id === 'reports' ? 'box' : 'user'} />
                {l}
              </button>
            ))}
          </nav>
        </>
      )}
      <div className="side-user">
        <span>{initials}</span>
        <div>
          <b>{user?.fullName || 'Pucào account'}</b>
          <small>{role === 'admin' ? 'Administrator' : 'Staff'}</small>
        </div>
        <button aria-label="Log out" onClick={logout}>
          <Icon name="logout" />
        </button>
      </div>
    </aside>
  )
}
