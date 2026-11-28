import { useEffect, useState } from 'react'
import type { GitHubActivity } from '../types'

const cacheKey = 'kayque-github-v1'
const freshness = 15 * 60_000

function readCache(): GitHubActivity | null {
  try {
    const raw = localStorage.getItem(cacheKey)
    const data: GitHubActivity | null = raw ? JSON.parse(raw) : null
    return data && Date.now() - Date.parse(data.updatedAt) < 24 * 60 * 60_000 ? data : null
  } catch {
    return null
  }
}

export function useGithub() {
  const [data, setData] = useState(readCache)
  const [attempt, setAttempt] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const saved = readCache()
    if (attempt === 0 && saved && Date.now() - Date.parse(saved.updatedAt) < freshness) {
      setPhase('ready')
      return
    }
    const controller = new AbortController()
    setPhase('loading')
    fetch('/api/github', { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error('Atividade indisponível')
      const next: GitHubActivity = await response.json()
      if (controller.signal.aborted) return
      setData(next)
      setPhase('ready')
      try { localStorage.setItem(cacheKey, JSON.stringify(next)) } catch { /* O cache é opcional. */ }
    }).catch(() => { if (!controller.signal.aborted) setPhase('error') })
    return () => controller.abort()
  }, [attempt])

  return { data, phase, retry: () => setAttempt((value) => value + 1) }
}
