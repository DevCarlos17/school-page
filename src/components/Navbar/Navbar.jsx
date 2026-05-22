import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleScrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <a href="#hero" className={styles.logo} onClick={() => handleScrollTo('hero')}>
          Dr Raul Leoni
        </a>

        <button
          className={styles.hamburger}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
          <li>
            <a href="#hero" onClick={() => handleScrollTo('hero')}>
              Inicio
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => handleScrollTo('about')}>
              Nosotros
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => handleScrollTo('contact')}>
              Contacto
            </a>
          </li>
          <li>
            <Link to="/login" className={styles.loginBtn} onClick={() => setMenuOpen(false)}>
              Ingresar
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
