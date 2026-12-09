import { useState } from 'react'
import { Button, Icon, Modal, StatusBadge } from '../../../components/ui/index'

export function Accounts({ staffAccounts, onCreateStaff, onToggleStaff }) {
  const [showCreate, setShowCreate] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleCreate = async () => {
    if (!fullName.trim() || !email.trim() || password.length < 8) return
    await onCreateStaff({ fullName: fullName.trim(), email: email.trim(), password, role: 'staff' })
    setShowCreate(false)
    setFullName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="staff-content">
      <div className="admin-actions">
        <span />
        <Button onClick={() => setShowCreate(true)}>
          <Icon name="plus" /> Create staff account
        </Button>
      </div>
      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Staff accounts</h2>
            <p>Create and manage access for the Pucào team.</p>
          </div>
        </div>
        {staffAccounts.length ? (
          <div className="data-table">
            <div className="table-row table-head">
              <span>Name</span>
              <span>Email</span>
              <span>Role</span>
              <span>Status</span>
              <span>Active</span>
              <span />
            </div>
            {staffAccounts.map((u) => (
              <div className="table-row" key={u.id || u.email}>
                <span>
                  <b>{u.fullName}</b>
                </span>
                <span>{u.email}</span>
                <span style={{ textTransform: 'capitalize' }}>{u.role}</span>
                <span>
                  <StatusBadge>{u.isActive !== false ? 'Available' : 'Unavailable'}</StatusBadge>
                </span>
                <span>
                  <label className="toggle">
                    <input type="checkbox" checked={u.isActive !== false} onChange={() => onToggleStaff(u)} />
                    <span />
                  </label>
                </span>
                <span />
              </div>
            ))}
          </div>
        ) : (
          <div className="table-empty">
            <Icon name="user" />
            <h3>No staff accounts yet</h3>
            <p>Created staff accounts will appear here.</p>
          </div>
        )}
      </section>

      {showCreate && (
        <Modal title="Create staff account" onClose={() => setShowCreate(false)}>
          <label>Full name</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Staff member’s name" />
          <label>Email address</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" />
          <label>Temporary password</label>
          <div className="password-field">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <p className="field-help">The staff member should change this password after logging in.</p>
          <div className="modal-foot">
            <Button variant="outline" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button disabled={!fullName.trim() || !email.trim() || password.length < 8} onClick={handleCreate}>
              Create account
            </Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
