import { useEffect, useState } from 'react'
import { navigation } from '../data/profile'

export function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const marker = Math.min(window.innerHeight * .34, 225)
        const current = [...navigation].reverse().find(({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker,
        )
        setActive(current?.id ?? 'inicio')
      })
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [enabled])

  return active
}
