export type Link = { label: string; url: string }
export type ProjectImage = { src: string; alt: string; width: number; height: number }
export type Project = {
  slug: string; number: string; name: string; category: string; year: string; context: string
  status: string; summary: string; problem: string; solution: string; architecture: string[]
  features: string[]; technologies: string[]; lessons: string[]; images: ProjectImage[]
  repository?: string; demo?: string; note?: string
}
export type ContributionDay = { date: string; count: number; level: number; weekday: number }
export type GitHubActivity = {
  repositories: number | null
  contributions: number | null
  commits: number | null
  weeks: ContributionDay[][] | null
  languages: { name: string; repositories: number }[] | null
  latest: { type: string; repository: string; date: string; url: string } | null
  updatedAt: string
}
