import { motion } from 'framer-motion'
import Scene3D from './Scene3D'
import { profile } from '../data/content'

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__bg-gradient" />
      <div className="hero__grid" />

      <div className="hero__content">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="hero__badge-dot" />
          {profile.availability}
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          <span className="hero__title-line">Bonjour, je suis</span>
          <span className="hero__title-name">
            {profile.firstName}
            <br />
            {profile.lastName}
          </span>
        </motion.h1>

        <motion.p
          className="hero__role"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {profile.title}
          <span className="hero__role-sep"> · </span>
          {profile.subtitle}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <a href="#projets" className="btn btn--primary">
            Voir mes projets
          </a>
          <a href="#contact" className="btn btn--ghost">
            Télécharger CV
          </a>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <div>
            <strong>8</strong>
            <span>Compétences clés</span>
          </div>
          <div>
            <strong>M1</strong>
            <span>Parcours d'excellence</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Passion digitale</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero__scene"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <Scene3D />
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </motion.div>
    </section>
  )
}
