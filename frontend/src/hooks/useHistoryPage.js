import { useCallback, useEffect, useRef, useState } from 'react'

/** Syncs a React page state with browser history so Back/Forward buttons navigate between in-app pages. */
export function useHistoryPage(initialPage, { validPages = [], skipPages = [] } = {}) {
  const validRef = useRef(validPages)
  const skipRef = useRef(skipPages)
  validRef.current = validPages
  skipRef.current = skipPages

  const isAllowed = (name) =>
    Boolean(name) &&
    (validRef.current.length === 0 || validRef.current.includes(name)) &&
    !skipRef.current.includes(name)

  const [page, setPageState] = useState(() => {
    const hash = window.location.hash.replace(/^#/, '')
    return isAllowed(hash) ? hash : initialPage
  })

  useEffect(() => {
    window.history.replaceState({ page }, '', `#${page}`)

    const handlePopState = (event) => {
      const candidate = event.state?.page || window.location.hash.replace(/^#/, '')
      setPageState(isAllowed(candidate) ? candidate : initialPage)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPage])

  const setPage = useCallback((next) => {
    setPageState((prev) => {
      const target = typeof next === 'function' ? next(prev) : next
      if (!target || target === prev) return target
      if (skipRef.current.includes(target)) {
        window.history.replaceState({ page: prev }, '', `#${target}`)
      } else {
        window.history.pushState({ page: target }, '', `#${target}`)
      }
      return target
    })
  }, [])

  return [page, setPage]
}
