export function Icon({ name, size = 20 }) {
  const paths = {
    menu: 'M4 6h16M4 12h16M4 18h16',
    cart: 'M3 3h2l2.5 11h9l2-7H7M9 20h.01M17 20h.01',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
    user: 'M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    arrow: 'm9 18 6-6-6-6',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    clock: 'M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    check: 'm5 12 4 4L19 6',
    x: 'M18 6 6 18M6 6l12 12',
    search: 'm21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    coffee: 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Zm11 2h2a3 3 0 0 1 0 6h-2M8 4h.01M12 4h.01',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    box: 'm21 8-9 5-9-5 9-5 9 5ZM3 8v8l9 5 9-5V8M12 13v8',
    chevron: 'm9 18 6-6-6-6',
    info: 'M12 16v-4M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] || paths.box} />
    </svg>
  )
}
