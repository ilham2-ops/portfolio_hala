import { motion } from 'framer-motion'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projets" className="section projects">
      <div className="section__header">
        <motion.span
          className="section__label"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          03 — Projets
        </motion.span>
        <motion.h2
          className="section__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Réalisations <span className="text-gradient">sélectionnées</span>
        </motion.h2>
        <p className="section__desc">
          Projets innovants alliant marketing digital, e-business et technologies immersives.
        </p>
      </div>

      <div className="projects__list">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            className={`project-featured ${project.featured ? 'project-featured--main' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{ '--accent': project.color } as React.CSSProperties}
          >
            <div className="project-featured__header">
              <span className="project-featured__category">{project.category}</span>
              <h3>{project.title}</h3>
            </div>

            <div className="project-featured__body">
              <div className="project-featured__block">
                <h4>Description du projet</h4>
                <p>{project.description}</p>
              </div>

              {project.objectives && (
                <div className="project-featured__block">
                  <h4>Objectifs principaux</h4>
                  <ul>
                    {project.objectives.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.achievements && (
                <div className="project-featured__block">
                  <h4>Réalisations</h4>
                  <ul>
                    {project.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.mobilizedSkills && (
                <div className="project-featured__block">
                  <h4>Compétences mobilisées</h4>
                  <div className="project-featured__tags">
                    {project.mobilizedSkills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {project.expectedResult && (
                <div className="project-featured__block project-featured__block--result">
                  <h4>Résultat attendu</h4>
                  <p>{project.expectedResult}</p>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
