'use client'

import { useEffect, useRef } from 'react'

function animateCounter(el: HTMLElement, target: number, suffix: string, duration = 1800) {
  let start = 0
  const increment = target / (duration / 16)
  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      start = target
      clearInterval(timer)
    }
    el.textContent = Math.floor(start) + suffix
  }, 16)
}

export default function CounterAnimation() {
  const done = useRef(false)

  useEffect(() => {
    if (done.current) return
    const counters = document.querySelectorAll<HTMLElement>('[data-counter]')
    if (!counters.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !done.current) {
            done.current = true
            counters.forEach((el) => {
              const target = parseInt(el.dataset.counter ?? '0')
              const suffix = el.dataset.suffix ?? ''
              animateCounter(el, target, suffix)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.5 }
    )

    const firstCounter = counters[0]
    if (firstCounter) observer.observe(firstCounter)
    return () => observer.disconnect()
  }, [])

  return null
}
