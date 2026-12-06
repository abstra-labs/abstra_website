'use client'

import { useEffect } from 'react'

export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cleanup = () => {}
    let cancelled = false
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const ctx = gsap.context(() => {
        gsap.from('.hero-reveal', { y: 35, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' })
        gsap.from('.hero-image', { scale: 1.1, opacity: 0, duration: 1.5, ease: 'power2.out' })
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, { y: 35, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } })
        })
        if (window.matchMedia('(min-width: 900px)').matches) {
          gsap.to('.hero-image img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
        }
      })
      cleanup = () => ctx.revert()
    }).catch(() => {})
    return () => { cancelled = true; cleanup() }
  }, [])
  return null
}
