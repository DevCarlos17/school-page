import { useState, useEffect } from 'react'
import { useLenis } from 'lenis/react'
import styles from './Hero.module.css'
import bg1 from '../../assets/hero-bg.webp'
import bg2 from '../../assets/hero-bg2.webp'
import bg3 from '../../assets/hero-bg3.webp'
import bg4 from '../../assets/hero-bg4.webp'

const images = [bg1, bg2, bg3, bg4]

function Hero() {
  const lenis = useLenis()
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)

  function scrollToAbout(e) {
    e.preventDefault()
    const target = document.getElementById('about')
    if (lenis && target) {
      lenis.scrollTo(target, { duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % images.length)
        setFading(false)
      }, 600)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className={`${styles.hero} ${fading ? styles.fading : ''}`}
      style={{ backgroundImage: `url(${images[current]})` }}
    >
      <div className={styles.content}>
        <p className={styles.eyebrow}>Bienvenidos al</p>
        <h1 className={styles.title}>Instituto Dr Raul Leoni</h1>
        <p className={styles.subtitle}>
          Formando líderes con valores, conocimiento y compromiso social.
        </p>
        <a href="#about" className={styles.cta} onClick={scrollToAbout}>Conocé más</a>
      </div>

      <div className={styles.dots}>
        {images.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
