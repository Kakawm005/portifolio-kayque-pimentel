import { ArrowUpRight, Github, GitCommitHorizontal, RefreshCw } from 'lucide-react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { profile } from '../data/profile'
import { ExternalLink, Reveal } from '../components/ui'
import { useGithub } from '../hooks/useGithub'
import type { ContributionDay } from '../types'

const numeric = new Intl.NumberFormat('pt-BR')
const dayFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'UTC' })
const eventDateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'America/Sao_Paulo' })
const monthFormat = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' })
const eventNames: Record<string, string> = { PushEvent: 'Envio de código', PullRequestEvent: 'Pull request', IssuesEvent: 'Atividade em issue', CreateEvent: 'Criação de referência', ForkEvent: 'Fork', WatchEvent: 'Estrela em repositório', IssueCommentEvent: 'Comentário em issue' }

function Metric({ value, label }: { value: number | null; label: string }) {
  const node = useRef<HTMLDivElement>(null)
  const inView = useInView(node, { once: true })
  const reduced = useReducedMotion()
  const [animated, setAnimated] = useState<number | null>(null)
  useEffect(() => {
    if (!inView || reduced || value === null) return
    const controls = animate(0, value, { duration: .65, ease: 'easeOut', onUpdate: (current) => setAnimated(Math.round(current)) })
    return () => controls.stop()
  }, [value, inView, reduced])
  return <div className="metric" ref={node}><strong aria-hidden="true">{value === null ? '—' : numeric.format(reduced ? value : animated ?? 0)}</strong><span className="sr-only">{value === null ? 'Indisponível' : numeric.format(value)} </span><span className="mono">{label}</span></div>
}

function Calendar({ weeks }: { weeks: ContributionDay[][] }) {
  const [selected, setSelected] = useState<ContributionDay | null>(null)
  const days = weeks.flat()
  let lastMonth = ''
  let lastLabel = -3
  function selectWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const offset: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }
    const delta = offset[event.key]
    if (delta === undefined) return
    event.preventDefault()
    const current = selected ? days.findIndex((day) => day.date === selected.date) : days.length
    const next = days[Math.max(0, Math.min(current + delta, days.length - 1))]
    setSelected(next)
    event.currentTarget.querySelector('[data-date="' + next.date + '"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  return <Reveal className="calendar-card" delay={.08}>
    <div className="calendar-head"><h3>Calendário de contribuições</h3><div className="calendar-legend mono">Menos {levels.map((level) => <i key={level} className={'calendar-level level-' + level} />)} Mais</div></div>
    <div className="calendar-scroll" tabIndex={0} role="region" aria-label="Calendário dos últimos doze meses. Use as setas para consultar os dias." onKeyDown={selectWithKeyboard}>
      <div className="calendar" style={{ gridTemplateColumns: 'repeat(' + weeks.length + ', minmax(7px, 1fr))' }}>
        {weeks.map((week, index) => {
          const date = week[week.length - 1].date
          const month = date.slice(0, 7)
          const isNew = month !== lastMonth && index - lastLabel >= 3
          if (isNew) {
            lastMonth = month
            lastLabel = index
          }
          return <div className="calendar-week" key={week[0].date}>
            <span className="calendar-month mono">{isNew && index < weeks.length - 2 ? monthFormat.format(new Date(date + 'T00:00:00Z')).replace('.', '') : ''}</span>
            {week.map((day) => <span key={day.date} data-date={day.date} data-selected={selected?.date === day.date ? '' : undefined} className={'calendar-day calendar-level level-' + day.level} style={{ gridRow: day.weekday + 2 }} title={dayFormat.format(new Date(day.date + 'T00:00:00Z')) + ' · ' + day.count + ' contribuições'} onPointerEnter={() => setSelected(day)} onClick={() => setSelected(day)} aria-hidden="true" />)}
          </div>
        })}
      </div>
    </div>
    <p className="calendar-detail mono" aria-live="polite">{selected ? dayFormat.format(new Date(selected.date + 'T00:00:00Z')) + ' · ' + selected.count + (selected.count === 1 ? ' contribuição' : ' contribuições') : 'Atividade dos últimos 12 meses'}</p>
  </Reveal>
}
const levels = [0, 1, 2, 3, 4]

export function GitHub() {
  const { data, phase, retry } = useGithub()
  const latest = data?.latest
  return (
    <section className="github-section shell" id="github" aria-labelledby="github-heading">
      <Reveal className="github-top"><div className="section-marker"><span>01 /</span><h2 id="github-heading"><Github size={17} /> Atividade no GitHub</h2></div><ExternalLink url={profile.socials[0].url}>@{profile.username}</ExternalLink></Reveal>
      {phase === 'loading' && !data && <div className="github-feedback" role="status"><RefreshCw size={16} className="spinner" /> Consultando o GitHub…</div>}
      {phase === 'error' && <div className="github-feedback"><p role="status">{data ? 'Exibindo a última consulta salva.' : 'O GitHub está temporariamente indisponível.'}</p><button className="text-link" type="button" onClick={retry}>Tentar novamente <RefreshCw size={15} /></button></div>}
      {data && <>
        <Reveal className="metric-grid" delay={.06}>
          <Metric label="Repositórios públicos" value={data.repositories} />
          <Metric label="Contribuições · 12 meses" value={data.contributions} />
          <Metric label="Commits registrados · 12 meses" value={data.commits} />
        </Reveal>
        {data.weeks ? <Calendar weeks={data.weeks} /> : <div className="github-feedback"><p>Calendário indisponível no momento.</p><ExternalLink url={profile.socials[0].url}>Ver no GitHub</ExternalLink></div>}
        <Reveal className="github-details" delay={.08}>
          <div><h3 className="eyebrow">Linguagens dos repositórios</h3>{data.languages?.length ? <ul className="github-languages">{data.languages.map(({ name, repositories }) => <li key={name}><span>{name}</span><b className="mono" title={repositories + ' repositórios'}>{repositories}</b></li>)}</ul> : <p className="muted">Informação indisponível.</p>}</div>
          <div><h3 className="eyebrow">Última atividade pública</h3>{latest ? <a className="latest-event" href={latest.url} rel="noopener noreferrer" target="_blank"><GitCommitHorizontal size={21} /><div><strong>{eventNames[latest.type] ?? 'Atividade pública'}</strong><span>{latest.repository} · {eventDateFormat.format(new Date(latest.date))}</span></div><ArrowUpRight size={17} /></a> : <p className="muted">Nenhum evento público recente disponível.</p>}</div>
        </Reveal>
      </>}
    </section>
  )
}
