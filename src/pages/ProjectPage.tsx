import { ArrowLeft, ArrowRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink, Reveal, Tags } from '../components/ui'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/projects'
import type { Project } from '../types'

export function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="case-page shell">
    <Link to="/#projetos" className="text-link case-back"><ArrowLeft size={17} />Todos os projetos</Link>
    <header className="case-intro">
      <div className="section-marker"><span>{project.number} /</span><span>Estudo de caso</span></div>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.name}<span>.</span></h1>
      <p className="case-lead">{project.summary}</p>
      <dl className="case-meta"><div><dt>Ano</dt><dd>{project.year}</dd></div><div><dt>Contexto</dt><dd>{project.context}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div></dl>
      <div className="case-links">
        {project.repository ? <ExternalLink className="button button--outline" url={project.repository}><Github size={18} />Acessar GitHub</ExternalLink> : <p className="muted mono">Repositório a divulgar</p>}
        {project.demo && <ExternalLink className="button button--primary" url={project.demo}>Ver demonstração</ExternalLink>}
      </div>
    </header>
    <figure className="case-figure"><ProjectVisual full project={project} /><figcaption>{project.note}</figcaption></figure>
    <div className="case-body">
      <section><h2>01 <span>Problema</span></h2><p>{project.problem}</p></section>
      <section><h2>02 <span>Solução</span></h2><p>{project.solution}</p></section>
      <section><h2>03 <span>Arquitetura</span></h2><ol>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section><h2>04 <span>Funcionalidades {project.slug === 'legado-proprofissao' ? 'previstas' : ''}</span></h2><ul className="case-checklist">{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>05 <span>Tecnologias {project.slug === 'legado-proprofissao' ? 'planejadas' : ''}</span></h2><Tags items={project.technologies} /></section>
      <section><h2>06 <span>Aprendizados</span></h2><ul>{project.lessons.map((item) => <li key={item}>{item}</li>)}</ul></section>
    </div>
    <Reveal><Link className="next-project" to={'/projetos/' + next.slug}><div><span className="eyebrow">Próximo estudo de caso</span><strong>{next.name}</strong></div><ArrowRight size={34} /></Link></Reveal>
  </article>
}

export function NotFound() {
  return <section className="case-page shell not-found"><p className="eyebrow">404</p><h1>Página indisponível<span>.</span></h1><Link className="button button--primary" to="/#inicio"><ArrowLeft size={17} />Voltar ao início</Link></section>
}
