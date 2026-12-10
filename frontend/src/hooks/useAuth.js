import { useState } from 'react'
import { api } from '../services/api'

// Key used to keep the logged-in account in the browser, so a page refresh doesn't log the user out
const STORAGE_KEY = 'pucao_user'

function loadSavedUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveUser(user) {
  try {
    if (!user) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    // Never keep the password hash in the browser
    // eslint-disable-next-line no-unused-vars
    const { passwordHash, password, ...safeUser } = user
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser))
  } catch {
    // Storage can be unavailable (e.g. private mode); the app still works without it
  }
}

export function useAuth() {
  const [user, setUserState] = useState(loadSavedUser)
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const role = user?.role || 'guest'

  // Update the user in state and in the browser at the same time
  const setUser = (next) => {
    setUserState((prev) => {
      const value = typeof next === 'function' ? next(prev) : next
      saveUser(value)
      return value
    })
  }

  const openAuth = (mode = 'login') => {
    setAuthMode(mode === 'register' ? 'register' : 'login')
    setShowAuth(true)
  }
  const login = (loggedInUser) => {
    setUser(loggedInUser)
    setShowAuth(false)
  }
  const browseAsGuest = () => {
    setUser(null)
    setShowAuth(false)
  }
  const logout = () => {
    setUser(null)
    setAuthMode('login')
    setShowAuth(true)
  }

  const saveProfile = async (profile) => {
    if (!user?.id) return
    try {
      const updated = await api.updateUser(user.id, profile)
      setUser(updated)
    } catch {
      setUser((prev) => ({ ...prev, ...profile }))
    }
  }

  return { user, role, showAuth, authMode, openAuth, login, browseAsGuest, logout, saveProfile }
}
