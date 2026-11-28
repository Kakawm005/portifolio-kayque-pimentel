import { ArrowDownToLine, ArrowUpRight, CornerDownRight } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { profile } from '../data/profile'

export function ResumeLink({ className = 'button button--outline', label = 'Baixar currículo' }) {
  return <a className={className} href={profile.resume} download><ArrowDownToLine size={17} />{label}</a>
}

export function ExternalLink({ url, children, className = 'text-link' }: { url: string; children: ReactNode; className?: string }) {
  return <a className={className} href={url} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <m.div
      className={className ? 'scroll-reveal ' + className : 'scroll-reveal'}
      initial={reduced ? false : { opacity: .3, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: .68, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

export function SectionHeading({ index, label, title, accent }: { index: string; label: string; title: string; accent: string }) {
  return (
    <Reveal className="section-heading">
      <div className="section-marker"><span>{index} /</span><span>{label}</span><CornerDownRight size={14} aria-hidden="true" /></div>
      <h2><span>{title}</span>{' '}<em>{accent}</em></h2>
    </Reveal>
  )
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Tecnologias">{items.map((name) => <li key={name}>{name}</li>)}</ul>
}
