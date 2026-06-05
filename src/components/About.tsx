import { motion } from 'framer-motion'
import { aboutText, education, experience } from '../data/content'

export default function About() {
  return (
    <section id="apropos" className="section about">
      <div className="section__header">
        <motion.span
          className="section__label"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          01 — À propos
        </motion.span>
        <motion.h2
          className="section__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Créative & orientée <span className="text-gradient">digital</span>
        </motion.h2>
      </div>

      <div className="about__grid">
        <motion.div
          className="about__card about__card--main"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about__avatar">
            <div className="about__avatar-ring" />
            <span>HA</span>
          </div>
          <p className="about__text">{aboutText}</p>
        </motion.div>

        <motion.div
          className="about__card about__card--edu"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h3>Formation</h3>
          <ul>
            {education.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="about__card about__card--exp"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Expérience</h3>
          <ul>
            {experience.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.role}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="about__highlights"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {[
            { label: 'Communication', desc: 'Responsable de communication — Jeune Leader Marocain' },
            { label: 'Marketing Digital', desc: 'Stratégies data-driven & multicanal' },
            { label: 'Innovation', desc: 'AR, tourisme immersif & transformation digitale' },
          ].map((item) => (
            <div key={item.label} className="about__highlight">
              <h4>{item.label}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
