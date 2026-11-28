import { profile } from '../data/profile'
import type { Project } from '../types'

export const shareImage = '/media/compartilhamento.jpg'

export function metadata(project?: Project) {
  return {
    title: project ? project.name + ' | Kayque Pimentel' : profile.pageTitle,
    description: project?.summary ?? profile.description,
  }
}

export function structuredData(url?: string, project?: Project) {
  if (project) return { '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.name, description: project.summary, creator: { '@type': 'Person', name: profile.name }, url }
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    mainEntity: { '@type': 'Person', name: profile.name, jobTitle: 'Desenvolvedor Full Stack Python', url, sameAs: profile.socials.map((item) => item.url), image: url ? new URL('/media/kayque-retrato.webp', url).href : undefined, alumniOf: { '@type': 'EducationalOrganization', name: 'Instituto PROA' } },
  }
}
