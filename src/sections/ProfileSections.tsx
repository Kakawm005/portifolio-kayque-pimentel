import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Github, GraduationCap, Instagram, Linkedin, Mail, MapPin, MessagesSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink, ResumeLink, Reveal, SectionHeading } from '../components/ui'
import { profile } from '../data/profile'
import { certificates, journey } from '../data/journey'
import { engineering } from '../data/stack'

export function About() {
  return <section id="sobre" className="section section--light">
    <div className="shell">
      <SectionHeading index="04" label="Sobre mim" title="Além das linhas" accent="de código." />
      <div className="about-grid">
        <Reveal className="about-profile">
          <span className="eyebrow">Perfil profissional</span>
          <div className="profile-initial">KP<span>.</span></div>
          <div><MapPin size={17} /><span>{profile.location}</span></div>
          <div><MessagesSquare size={17} /><span>{profile.languages}</span></div>
          <div><GraduationCap size={18} /><span>Engenharia de Software · UNICID</span></div>
        </Reveal>
        <Reveal className="about-text" delay={.14}>{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</Reveal>
      </div>
    </div>
  </section>
}

export function Journey() {
  return <section id="trajetoria" className="section journey-section">
    <div className="shell">
      <SectionHeading index="05" label="Trajetória" title="Formação, prática" accent="e conquistas." />
      <ol className="timeline">
        {journey.map((item, index) => <li key={item.title}><Reveal delay={Math.min(index * .035, .14)} className="timeline-row">
          <div className="timeline-date"><strong>{item.year}</strong><span className="mono">{item.period}</span></div>
          <div className="timeline-content"><p className="eyebrow">{item.type}</p><h3>{item.title}</h3><strong>{item.organization}</strong><p>{item.text}</p>{item.attachments?.map((attachment) => <ExternalLink key={attachment.url} url={attachment.url}>{attachment.label}</ExternalLink>)}</div>
        </Reveal></li>)}
      </ol>
      <Reveal className="certificates"><h3>Formação complementar</h3><ul>{certificates.map((item) => <li key={item.title}><GraduationCap size={20} /><div><strong>{item.title}</strong><p>{item.institution}</p>{item.attachments?.map((attachment) => <ExternalLink key={attachment.url} url={attachment.url}>{attachment.label}</ExternalLink>)}</div></li>)}</ul></Reveal>
    </div>
  </section>
}

export function Engineering() {
  return <section id="engenharia" className="section section--light">
    <div className="shell">
      <SectionHeading index="06" label="Engenharia de software" title="Como construo" accent="software." />
      <div className="engineering-grid">{engineering.map((item, index) => <Reveal key={item.title} className="engineering-item" delay={(index % 3) * .05}>
        <div className="mono orange">/{String(index + 1).padStart(2, '0')}</div>
        <h3>{item.title}</h3><p>{item.text}</p><Link to={'/projetos/' + item.slug} className="text-link">{item.project}<ArrowUpRight size={16} /></Link>
      </Reveal>)}</div>
    </div>
  </section>
}

const socialIcons = [Github, Linkedin, Instagram]

export function Contact() {
  const [result, setResult] = useState('')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setResult('E-mail copiado')
    } catch {
      setResult('Selecione o endereço para copiar.')
    }
    timer.current = window.setTimeout(() => setResult(''), 3500)
  }

  return <section id="contato" className="section contact-section">
    <div className="shell">
      <SectionHeading index="07" label="Contato" title="Vamos construir" accent="algo juntos?" />
      <div className="contact-grid">
        <Reveal className="contact-main"><p>Estou aberto a oportunidades de estágio, novos desafios e conexões com profissionais da área de tecnologia.</p>
          <div className="email-row"><a href={'mailto:' + profile.email}>{profile.email}</a><button type="button" className="icon-button" onClick={copyEmail} aria-label="Copiar e-mail" title="Copiar e-mail">{result === 'E-mail copiado' ? <Check size={19} /> : <Copy size={19} />}</button></div>
          <span role="status" className="copy-status mono">{result}</span>
          <div className="contact-actions"><a href={'mailto:' + profile.email} className="button button--primary"><Mail size={17} />Enviar e-mail <ArrowRight size={17} /></a><ResumeLink /></div>
        </Reveal>
        <Reveal className="contact-socials" delay={.15}>{profile.socials.map((item, index) => {
          const Icon = socialIcons[index]
          return <ExternalLink key={item.label} url={item.url} className="contact-social"><Icon size={20} /><span>{item.label}</span></ExternalLink>
        })}</Reveal>
      </div>
    </div>
  </section>
}
