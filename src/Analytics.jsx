import { useEffect } from 'react'

export default function Analytics() {
  useEffect(() => {
    const base = import.meta.env.VITE_ALLAPI_URL
    const site = import.meta.env.VITE_ALLAPI_SITE_ID
    if (!base || !site || navigator.globalPrivacyControl || window.AllAPI) return
    if (import.meta.env.PROD && !base.startsWith('https://')) return

    const script = document.createElement('script')
    script.src = new URL('/tracker.js', base).href
    script.dataset.site = site
    script.referrerPolicy = 'no-referrer'
    let observer
    script.onload = () => {
      if (!window.AllAPI || !('IntersectionObserver' in window)) return
      observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          window.AllAPI.track('view_' + target.id)
          observer.unobserve(target)
        }
      }, { rootMargin: '0px 0px -15% 0px' })
      document.querySelectorAll('#experience, #projects, #skills, #contact')
        .forEach(section => observer.observe(section))
    }
    // Wait until React finishes its development StrictMode mount cycle.
    const timer = setTimeout(() => document.head.append(script), 0)
    return () => {
      clearTimeout(timer)
      script.onload = null
      observer?.disconnect()
      script.remove()
    }
  }, [])
  return null
}
