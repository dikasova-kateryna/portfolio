import logoD from '../assets/logo-d.png'
import './Logo.css'

/** Decorative: name it on the link around it. */
export default function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      K
      <span>
        <img src={logoD} alt="" />
      </span>
    </span>
  )
}
