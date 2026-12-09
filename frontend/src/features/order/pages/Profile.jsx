import { useState } from 'react'
import { Button } from '../../../components/ui/index'

export function Profile({ user, onSaveProfile }) {
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [contactNumber, setContactNumber] = useState(user?.contactNumber || '')
  const [email] = useState(user?.email || '')
  const [savedAddress, setSavedAddress] = useState(user?.savedAddress || '')
  const [saved, setSaved] = useState(false)

  const initials = (fullName || 'PU')
    .split(' ')
    .map((namePart) => namePart[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const handleSave = async () => {
    await onSaveProfile({ fullName, contactNumber, savedAddress })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="customer-page content-page narrow-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">ACCOUNT</span>
          <h1>Profile</h1>
          <p>Keep your details ready for faster checkout.</p>
        </div>
      </div>
      <section className="panel profile-panel">
        <div className="avatar-lg">{initials}</div>
        <div className="profile-fields">
          <div className="two-col">
            <div>
              <label>Full name</label>
              <input
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label>Contact number</label>
              <input
                value={contactNumber}
                onChange={(event) => setContactNumber(event.target.value)}
                placeholder="09XX XXX XXXX"
              />
            </div>
          </div>
          <label>Email address</label>
          <input type="email" value={email} disabled placeholder="name@email.com" />
          <label>Saved delivery address</label>
          <textarea
            value={savedAddress}
            onChange={(event) => setSavedAddress(event.target.value)}
            placeholder="Enter a Cebu City address"
          />
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Button onClick={handleSave}>Save changes</Button>
            {saved && (
              <span className="muted" style={{ fontSize: 13 }}>
                Profile saved!
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}