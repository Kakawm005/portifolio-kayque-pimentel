import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ProjectVisual } from '../components/ProjectVisual'
import { ExternalLink, Reveal, SectionHeading, Tags } from '../components/ui'

export function Projects() {
  return (
    <section className="section section--light" id="projetos">
      <div className="shell">
        <SectionHeading index="02" label="Projetos selecionados" title="Projetos que resolvem" accent="problemas reais." />
        <div className="projects-list">
          {projects.map((project) => <Reveal key={project.slug}>
            <article className="project-card">
              <Link to={'/projetos/' + project.slug} className="project-preview" aria-label={'Ver estudo de caso de ' + project.name}><ProjectVisual project={project} /></Link>
              <div className="project-info">
                <div className="project-meta mono"><span>/{project.number}</span><span>{project.year} · {project.status}</span></div>
                <p className="eyebrow">{project.category}</p>
                <h3><Link to={'/projetos/' + project.slug}>{project.name}</Link></h3>
                <p className="project-summary">{project.summary}</p>
                {project.slug === 'legado-proprofissao' && <p className="project-note">{project.note}</p>}
                <Tags items={project.technologies} />
                <div className="project-links">
                  <Link to={'/projetos/' + project.slug} className="text-link">Conhecer projeto <ArrowUpRight size={17} /></Link>
                  {project.repository ? <ExternalLink url={project.repository}><Github size={16} />GitHub</ExternalLink> : <span className="muted mono repo-pending">Repositório a divulgar</span>}
                  {project.demo && <ExternalLink url={project.demo}>Demonstração</ExternalLink>}
                </div>
              </div>
            </article>
          </Reveal>)}
        </div>
      </div>
    </section>
  )
}
