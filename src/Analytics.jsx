import { useEffect } from 'react'

export default function Analytics() {
  useEffect(() => {
    // Only the public collector URL and workspace site ID belong in the browser.
    const production = import.meta.env.PROD
    if (production && window.location.origin !== 'https://anujraj.me') return
    const base = production
      ? 'https://allapi-prod.onrender.com'
      : import.meta.env.VITE_ALLAPI_URL
    const site = production
      ? '36a5598d-d555-41c5-8cae-d547fd9fbd47'
      : import.meta.env.VITE_ALLAPI_SITE_ID
    if (!base || !site || navigator.globalPrivacyControl || window.AllAPI) return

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
