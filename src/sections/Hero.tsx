import { ArrowDown, ArrowUpRight, Crosshair } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { ResumeLink } from '../components/ui'

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 74px', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, .94])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section id="inicio" className="hero" ref={section} aria-labelledby="hero-title">
      <div className="hero-inner shell">
        <div className="hero-top mono">
          <span><span className="hero-accent" aria-hidden="true">✳</span> Portfólio / {profile.year}</span>
          <span>Full Stack Developer <Crosshair size={14} aria-hidden="true" /></span>
        </div>
        <div className="hero-stage">
          <div className="hero-visual">
            <m.h1 id="hero-title" className="hero-title" style={reduced ? undefined : { y: nameY, scale: nameScale }}>
              <m.span className="hero-title-word" initial={reduced ? false : { y: '92%' }} animate={{ y: 0 }} transition={{ duration: .85, ease }}>Kayque</m.span>
              <span className="sr-only"> Pimentel</span>
            </m.h1>
            <m.div className="portrait-wrap" style={reduced ? undefined : { y: portraitY }}>
              <m.img
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: .8, delay: .14, ease }}
                className="portrait"
                src="/media/kayque-retrato.webp"
                srcSet="/media/kayque-retrato-mobile.webp 600w, /media/kayque-retrato.webp 1080w"
                sizes="(max-width: 575px) 100vw, (max-width: 900px) 490px, (max-width: 1085px) 440px, (max-width: 1580px) 40.5vw, 640px"
                width="1080"
                height="1440"
                alt="Retrato de Kayque Pimentel com blusa preta"
                fetchPriority="high"
              />
            </m.div>
          </div>
          <div className="hero-panel">
            <p className="hero-role mono">{profile.title}</p>
            <p className="hero-pitch">Transformando problemas reais em soluções digitais<span className="hero-accent">.</span></p>
            <p className="hero-stack">Python <b>·</b> Django <b>·</b> React <b>·</b> PostgreSQL</p>
          </div>
          <div className="hero-actions">
            {profile.available && <p className="availability mono"><i aria-hidden="true" />Disponível para estágio</p>}
            <Link className="button button--primary hero-primary" to="/#projetos">Explorar projetos <ArrowDown size={17} aria-hidden="true" /></Link>
            <div className="hero-secondary">
              <ResumeLink className="text-link hero-link" label="Currículo" />
              <Link className="text-link hero-link" to="/#contato">Contato <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
