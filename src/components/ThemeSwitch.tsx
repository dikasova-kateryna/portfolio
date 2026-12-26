import Icon from './Icon.tsx'
import './ThemeSwitch.css'

export type Theme = 'light' | 'dark'

export type ThemeSwitchProps = {
  /** The name for screen readers, such as "Light theme". */
  label: string
  theme: Theme
  onChange: (theme: Theme) => void
}

/** Shows the theme it switches to: a sun in the dark theme, a moon in the light one. */
export default function ThemeSwitch({ label, theme, onChange }: ThemeSwitchProps) {
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-checked={!dark}
      aria-label={label}
      onClick={() => onChange(dark ? 'light' : 'dark')}
    >
      <span className="theme-switch-ball">
        <Icon name={dark ? 'sun' : 'moon'} />
      </span>
    </button>
  )
}
