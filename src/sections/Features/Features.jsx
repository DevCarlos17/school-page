import styles from './Features.module.css'

const CARDS = [
  {
    icon: '🎓',
    title: 'Docentes Especializados',
    description: 'Planta docente con formación continua y vocación de enseñanza.',
  },
  {
    icon: '📚',
    title: 'Propuesta Curricular',
    description: 'Programas actualizados que preparan para el mundo de hoy.',
  },
  {
    icon: '🏆',
    title: 'Trayectoria Institucional',
    description: 'Más de 30 años formando ciudadanos comprometidos.',
  },
]

function Features() {
  return (
    <section className={styles.features}>
      <div className={styles.grid}>
        {CARDS.map((card) => (
          <div key={card.title} className={styles.card}>
            <span className={styles.icon}>{card.icon}</span>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
