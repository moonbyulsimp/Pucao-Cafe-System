import { useState } from 'react'
import { Button, Icon, Modal, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Settings({ zones, onSaveZone, onToggleZone }) {
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [fee, setFee] = useState('')
  const [estimatedTime, setEstimatedTime] = useState('30–45 minutes')

  const openAdd = () => {
    setEditing({})
    setName('')
    setFee('')
    setEstimatedTime('30–45 minutes')
  }

  const openEdit = (z) => {
    setEditing(z)
    setName(z.name)
    setFee(String(z.fee))
    setEstimatedTime(z.estimatedTime)
  }

  const handleSave = async () => {
    if (!name.trim()) return
    await onSaveZone({ ...editing, name: name.trim(), fee: Number(fee || 0), estimatedTime: estimatedTime.trim() })
    setEditing(null)
  }

  return (
    <div className="staff-content">
      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>Delivery zones</h2>
            <p>Active service areas within Cebu City.</p>
          </div>
          <Button variant="outline" onClick={openAdd}>
            <Icon name="plus" /> Add zone
          </Button>
        </div>
        {zones.map((z) => (
          <div className="zone-row" key={z.zoneID || z.name}>
            <div>
              <h3>{z.name}</h3>
              <StatusBadge>{z.isActive !== false ? 'Available' : 'Unavailable'}</StatusBadge>
            </div>
            <span>{z.estimatedTime}</span>
            <b>{peso(z.fee)}</b>
            <button onClick={() => openEdit(z)}>Edit</button>
            <label className="toggle">
              <input type="checkbox" checked={z.isActive !== false} onChange={() => onToggleZone(z)} />
              <span />
            </label>
          </div>
        ))}
        <p className="info-note" style={{ margin: 16 }}>
          Only zones inside Cebu City can be activated.
        </p>
      </section>

      {editing && (
        <Modal title={editing.zoneID ? 'Edit delivery zone' : 'Add delivery zone'} onClose={() => setEditing(null)}>
          <label>Zone name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Cebu City area" />
          <div className="two-col">
            <div>
              <label>Delivery fee</label>
              <input type="number" value={fee} onChange={(e) => setFee(e.target.value)} placeholder="0.00" />
            </div>
            <div>
              <label>Estimated delivery time</label>
              <input value={estimatedTime} onChange={(e) => setEstimatedTime(e.target.value)} placeholder="e.g. 30–45 minutes" />
            </div>
          </div>
          <div className="modal-foot">
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save zone</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
