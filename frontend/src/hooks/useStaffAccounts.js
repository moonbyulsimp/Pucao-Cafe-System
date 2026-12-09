import { useCallback, useState } from 'react'
import { api } from '../services/api'

export function useStaffAccounts() {
  const [staffAccounts, setStaffAccounts] = useState([])

  const refresh = useCallback(() => {
    api.getStaffAccounts().then((data) => Array.isArray(data) && setStaffAccounts(data)).catch(() => {})
  }, [])

  // Forget the staff list (used when no staff or admin is logged in)
  const clear = useCallback(() => setStaffAccounts([]), [])

  const createStaff = async (payload) => {
    try {
      const created = await api.createStaffAccount(payload)
      setStaffAccounts((prev) => [created, ...prev])
    } catch {
      setStaffAccounts((prev) => [{ ...payload, id: Date.now(), isActive: true }, ...prev])
    }
  }

  const toggleStaff = async (staff) => {
    const nextActive = staff.isActive === false
    try {
      await api.updateUser(staff.id, { isActive: nextActive })
    } catch {
      // local fallback
    }
    setStaffAccounts((prev) => prev.map((u) => (u.id === staff.id ? { ...u, isActive: nextActive } : u)))
  }

  return { staffAccounts, refresh, clear, createStaff, toggleStaff }
}
