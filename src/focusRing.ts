import './styles/focusRing.css'

// Browsers turn :focus-visible on for a clicked element as soon as any key is pressed, even Shift.
// After a pointer is used, the focus ring stays hidden until Tab moves the focus.
const root = document.documentElement

addEventListener('pointerdown', () => root.toggleAttribute('data-pointer', true), true)
addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Tab') root.removeAttribute('data-pointer')
  },
  true,
)
