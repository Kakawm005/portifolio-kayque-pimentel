import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { m, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { ResumeLink } from './ui'

export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const active = useActiveSection(home)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 36, restDelta: .001 })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <div className="header-inner shell">
        <Link to="/#inicio" onClick={() => setOpen(false)} className="wordmark" aria-label="Kayque Dev, início">
          <span className="brand-mark" aria-hidden="true">K<span>.</span></span><span>KAYQUE<span className="brand-dot">.DEV</span></span>
        </Link>
        <button className="menu-toggle" type="button" ref={toggle} aria-controls="navegacao" aria-expanded={open} onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>{open ? <X /> : <Menu />}</button>
        <nav id="navegacao" aria-label="Principal" data-open={open}>
          {navigation.map(({ id, label }) => (
            <Link to={'/#' + id} key={id} onClick={() => setOpen(false)} aria-current={(home ? active === id : pathname.startsWith('/projetos/') && id === 'projetos') ? 'location' : undefined}>{label}</Link>
          ))}
          <div className="mobile-resume"><ResumeLink /></div>
        </nav>
        <div className="desktop-resume"><ResumeLink label="Currículo" /></div>
      </div>
      <m.div className="reading-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} aria-hidden="true" />
    </header>
  )
}
