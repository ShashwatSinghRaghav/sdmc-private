'use client'

import { useEffect } from 'react'

export function RevealObserver() {
  useEffect(() => {
    const vh = window.innerHeight

    // Mark elements already in viewport as visible BEFORE adding js-loaded,
    // so they never flash invisible.
    document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect()
      if (bottom > 0 && top < vh) el.classList.add('in')
    })

    // Now gate the animation — only elements outside viewport start hidden
    document.documentElement.classList.add('js-loaded')

    // Watch the rest as user scrolls
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    )

    const observe = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.in)').forEach((el) => {
        io.observe(el)
      })
    }

    observe()

    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.documentElement.classList.remove('js-loaded')
    }
  }, [])

  return null
}
