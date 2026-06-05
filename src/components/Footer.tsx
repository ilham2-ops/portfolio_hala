import { profile } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>
        © {year} {profile.firstName} {profile.lastName} — Marketing Digital & E-Business
      </p>
      <p className="footer__tag">✦ Portfolio chic · Marketing Digital</p>
    </footer>
  )
}
