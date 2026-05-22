import styles from './About.module.css'
import groupImg from '../../assets/about-group.webp'

const HIGHLIGHTS = [
  'Excelencia académica',
  'Valores y compromiso',
  'Comunidad educativa sólida',
]

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.textCol}>
          <p className={styles.label}>Sobre Nosotros</p>
          <h2 className={styles.heading}>Una institución con historia y futuro</h2>
          <p className={styles.text}>
            El Instituto Dr Raul Leoni es un centro educativo comprometido con la excelencia
            académica y la formación integral de sus estudiantes. Con más de tres décadas de
            trayectoria, hemos acompañado a miles de familias en el camino del conocimiento.
          </p>
          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((item) => (
              <li key={item} className={styles.highlight}>
                <span className={styles.check}>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.imageCol}>
          <img src={groupImg} alt="Estudiantes en biblioteca" className={styles.image} />
        </div>
      </div>
    </section>
  )
}

export default About
