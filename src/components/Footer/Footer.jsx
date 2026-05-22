import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <nav className={styles.links}>
          <a href="#hero" onClick={() => handleScrollTo('hero')}>
            Inicio
          </a>
          <a href="#about" onClick={() => handleScrollTo('about')}>
            Nosotros
          </a>
          <a href="#contact" onClick={() => handleScrollTo('contact')}>
            Contacto
          </a>
          <Link to="/login">Ingresar</Link>
        </nav>
        <p className={styles.copy}>
          &copy; 2026 Instituto Dr Raul Leoni. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
