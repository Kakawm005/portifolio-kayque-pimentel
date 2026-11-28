import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/Home'
import { NotFound, ProjectPage } from './pages/ProjectPage'
import { projects } from './data/projects'
import { metadata, shareImage, structuredData } from './utils/seo'

export function App() {
  const { hash, pathname, key } = useLocation()
  const path = pathname.replace(/\/$/, '') || '/'
  const project = projects.find((item) => path === '/projetos/' + item.slug)
  const isHome = path === '/'
  const missing = !isHome && !project

  useEffect(() => {
    const meta = metadata(project)
    const siteOrigin = document.querySelector('meta[name="portfolio:origin"]')?.getAttribute('content') || window.location.origin
    const pageUrl = new URL(path, siteOrigin).href
    const title = missing ? 'Página indisponível | Kayque Pimentel' : meta.title
    document.title = title
    const tags = {
      'description': meta.description, 'og:title': title, 'og:description': meta.description,
      'og:type': project ? 'article' : 'website', 'og:url': pageUrl, 'og:image': new URL(shareImage, siteOrigin).href,
      'twitter:title': title, 'twitter:description': meta.description, 'twitter:image': new URL(shareImage, siteOrigin).href,
      'robots': missing ? 'noindex, follow' : 'index, follow',
    }
    for (const [name, content] of Object.entries(tags)) {
      document.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.setAttribute('content', content)
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl)
    const schema = document.getElementById('structured-data')
    if (schema) schema.textContent = missing ? '{}' : JSON.stringify(structuredData(pageUrl, project))
  }, [missing, path, project])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const element = document.getElementById(hash.slice(1))
        if (element) {
          element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
          if (element.id !== 'conteudo') {
            element.tabIndex = -1
            element.focus({ preventScroll: true })
          }
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (path !== '/') document.getElementById('conteudo')?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key, path])

  return <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict><Header /><main id="conteudo" tabIndex={-1}>{isHome ? <HomePage /> : project ? <ProjectPage key={project.slug} project={project} /> : <NotFound />}</main><Footer /></LazyMotion></MotionConfig>
}
