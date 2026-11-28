import { useId, useState } from 'react'
import { ArrowDownRight, Code2, Cpu, Database, Layers, Terminal, Wrench } from 'lucide-react'
import { categories, statusOptions, technologies } from '../data/stack'
import { Reveal, SectionHeading } from '../components/ui'

const icons = [Code2, Terminal, Layers, Database, Cpu, Wrench]
const logos = import.meta.glob<string>('../assets/icons/*', { eager: true, query: '?url&no-inline', import: 'default' })

export function Stack() {
  const [category, setCategory] = useState<typeof categories[number]>(categories[0])
  const [status, setStatus] = useState<(typeof statusOptions)[number] | ''>('')
  const filterId = useId()
  const visible = technologies.filter((technology) => technology.category === category && (!status || technology.status === status))

  return (
    <section className="section stack-section" id="stack">
      <div className="shell">
        <SectionHeading index="03" label="Stack tecnológica" title="As ferramentas que" accent="transformam ideias em código." />
        <div className="stack-layout">
          <Reveal className="stack-categories">
            <div className="stack-category-buttons" role="group" aria-label="Categorias de tecnologia">
              {categories.map((item, index) => {
                const Icon = icons[index]
                return <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}><Icon size={17} /><span>{item}</span><ArrowDownRight size={17} /></button>
              })}
            </div>
          </Reveal>
          <Reveal className="stack-panel" delay={.12}>
            <div className="stack-panel-head"><h3>{category}</h3><div className="stack-filter"><label className="mono" htmlFor={filterId}>Classificação</label><select id={filterId} value={status} onChange={(event) => setStatus(event.target.value as typeof status)}><option value="">Todas</option>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></div></div>
            <div className="stack-items" aria-live="polite">
              {visible.map((technology) => <article className="tech-row" key={technology.name}>
                <div className="tech-icon" aria-hidden="true">{technology.icon ? <img className={['flask', 'github'].includes(technology.icon) ? 'inverted-logo' : undefined} data-logo={technology.icon} width="32" height="32" src={logos['../assets/icons/' + technology.icon + (technology.icon === 'drf' ? '.png' : '.svg')]} alt="" loading="lazy" /> : <Code2 size={23} />}</div>
                <div><h4>{technology.name}</h4><p>{technology.usage}</p></div><span className="tech-status mono">{technology.status}</span>
              </article>)}
              {!visible.length && <p className="empty-state">Nenhuma tecnologia desta categoria está marcada com essa classificação.</p>}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
