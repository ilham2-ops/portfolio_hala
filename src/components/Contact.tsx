import { motion } from 'framer-motion'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <motion.div
        className="contact__wrapper"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="contact__glow" />
        <span className="section__label">04 — Contact</span>
        <h2 className="contact__title">
          Travaillons ensemble sur votre prochain{' '}
          <span className="text-gradient">projet digital</span>
        </h2>
        <p className="contact__desc">
          Ouverte aux opportunités de stage, collaborations et projets innovants dans l'écosystème digital.
        </p>

        <div className="contact__links">
          <a href={`mailto:${profile.email}`} className="contact__link">
            <span>Email</span>
            <strong>{profile.email}</strong>
          </a>
          <div className="contact__link">
            <span>Localisation</span>
            <strong>{profile.location}</strong>
          </div>
        </div>

        <form
          className="contact__form"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Merci ! Configurez votre email dans content.ts pour activer l\'envoi.')
          }}
        >
          <input type="text" placeholder="Votre nom" required />
          <input type="email" placeholder="Votre email" required />
          <textarea placeholder="Votre message" rows={4} required />
          <button type="submit" className="btn btn--primary btn--full">
            Envoyer le message
          </button>
        </form>
      </motion.div>
    </section>
  )
}
