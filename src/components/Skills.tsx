import { motion } from 'framer-motion'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="competences" className="section skills">
      <div className="section__header section__header--center">
        <motion.span
          className="section__label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          02 — Compétences
        </motion.span>
        <motion.h2
          className="section__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Expertise <span className="text-gradient">marketing digital</span>
        </motion.h2>
      </div>

      <div className="skills__grid">
        {skills.map((skill, i) => (
          <motion.article
            key={skill.name}
            className="skill-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
          >
            <span className="skill-card__icon">{skill.icon}</span>
            <h3>{skill.name}</h3>
            <div className="skill-card__bar">
              <motion.div
                className="skill-card__fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
              />
            </div>
            <span className="skill-card__level">{skill.level}%</span>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
