import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './LoginPage.module.css'
import heroBg from '../assets/hero-bg3.webp'
import logo from '../assets/logo.png'

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setMessage('Acceso simulado. Bienvenido/a.')
  }

  return (
    <main className={styles.page}>
      {/* Panel izquierdo — imagen + mensaje */}
      <div className={styles.visual} style={{ backgroundImage: `url(${heroBg})` }}>
        <div className={styles.overlay} />
        <div className={styles.visualContent}>
          <img src={logo} alt="Logo UENRL" className={styles.logo} />
          <div className={styles.visualText}>
            <h1 className={styles.visualTitle}>Unidad Educativa Nacional Dr. Raúl Leoni</h1>
            <p className={styles.visualSubtitle}>
              Formando líderes con valores, conocimiento y compromiso social.
            </p>
          </div>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className={styles.formPanel}>
        <div className={styles.formInner}>
          <p className={styles.formLabel}>Campus Digital</p>
          <h2 className={styles.heading}>Bienvenido/a de vuelta</h2>
          <p className={styles.subtext}>Ingresá con tus credenciales institucionales</p>

          {message ? (
            <div className={styles.successMsg}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.successIcon}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <p>{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel} htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="usuario@drraulleoni.edu"
                  className={styles.input}
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.passwordHeader}>
                  <label className={styles.fieldLabel} htmlFor="password">Contraseña</label>
                  <a href="#" className={styles.forgot}>¿Olvidaste tu contraseña?</a>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className={styles.input}
                  value={form.password}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className={styles.submit}>Ingresar</button>
            </form>
          )}

          <Link to="/" className={styles.back}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
