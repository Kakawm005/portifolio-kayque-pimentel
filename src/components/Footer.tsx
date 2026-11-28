import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { Reveal } from './ui'

export function Footer() {
  return <footer className="footer">
    <div className="shell">
      <Reveal className="footer-top">
        <div><strong>{profile.name}</strong><p>Desenvolvedor Full Stack Python</p></div>
        <div className="footer-links">{profile.socials.map((item) => <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>)}</div>
        <Link to="/#inicio" className="back-top"><ArrowUp size={18} />Voltar ao topo</Link>
      </Reveal>
      <div className="footer-word" aria-hidden="true">KAYQUE<span>.</span></div>
      <div className="footer-bottom mono"><span>© {new Date().getFullYear()} Kayque Pimentel</span><span>React · TypeScript · Tailwind CSS</span></div>
    </div>
  </footer>
}
