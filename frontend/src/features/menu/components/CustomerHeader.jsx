import { useState } from 'react'
import { Button, Icon, Logo } from '../../../components/ui/index'

export function CustomerHeader({
  page,
  setPage,
  cartCount,
  logout,
  guest,
  openLogin,
  openSignUp,
  user,
  unreadCount = 0,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const nav = guest
    ? [
      ['menu', 'Menu'],
      ['cart', 'Cart'],
    ]
    : [
      ['menu', 'Menu'],
      ['cart', 'Cart'],
      ['orders', 'My Orders'],
    ]
  const initials = (user?.fullName || 'PU')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const navigate = (target) => {
    setPage(target)
    setDrawerOpen(false)
  }

  return (
    <>
      <header className="customer-header">
        <div className="header-left">
          <button
            type="button"
            className="icon-btn customer-menu-btn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <button className="brand-btn" onClick={() => navigate('home')}>
            <Logo />
          </button>
        </div>

        <nav>
          {nav.map(([id, label]) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}>
              {label}
              {id === 'cart' && cartCount > 0 && <b className="count">{cartCount}</b>}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          {guest ? (
            <>
              <button className="text-link header-login" onClick={openLogin}>
                Log in
              </button>
              <Button onClick={openSignUp}>Sign up</Button>
            </>
          ) : (
            <>
              <button aria-label="Notifications" className="icon-btn" onClick={() => navigate('notifications')}>
                <Icon name="bell" />
                {unreadCount > 0 && <i className="dot" />}
              </button>
              <button className="profile-button" aria-label="Profile" onClick={() => navigate('profile')}>
                <span>{initials}</span>
                <span className="profile-name">{user?.fullName?.split(' ')[0] || 'Account'}</span>
              </button>
              <button aria-label="Log out" title="Log out" className="icon-btn" onClick={logout}>
                <Icon name="logout" />
              </button>
            </>
          )}
        </div>
      </header>

      {drawerOpen && <div className="customer-drawer-scrim" onClick={() => setDrawerOpen(false)} />}
      <aside className={`customer-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="customer-drawer-head">
          <Logo />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <Icon name="close" />
          </button>
        </div>

        {!guest && (
          <div className="customer-drawer-user">
            <span className="avatar-lg">{initials}</span>
            <div>
              <b>{user?.fullName || 'Customer'}</b>
              <small>{user?.email || ''}</small>
            </div>
          </div>
        )}

        <div className="customer-drawer-links">
          <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>
            Home
          </button>
          {nav.map(([id, label]) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}>
              <span>{label}</span>
              {id === 'cart' && cartCount > 0 && <b className="count">{cartCount}</b>}
            </button>
          ))}
          {!guest && (
            <>
              <button className={page === 'notifications' ? 'active' : ''} onClick={() => navigate('notifications')}>
                <span>Notifications</span>
                {unreadCount > 0 && <b className="count">{unreadCount}</b>}
              </button>
              <button className={page === 'profile' ? 'active' : ''} onClick={() => navigate('profile')}>
                Profile
              </button>
            </>
          )}
        </div>

        <div className="customer-drawer-foot">
          {guest ? (
            <>
              <Button className="w-full" onClick={() => { setDrawerOpen(false); openLogin() }}>
                Log in / Sign up
              </Button>
            </>
          ) : (
            <Button variant="outline" className="w-full" onClick={() => { setDrawerOpen(false); logout() }}>
              <Icon name="logout" size={16} /> Log out
            </Button>
          )}
        </div>
      </aside>
    </>
  )
}
