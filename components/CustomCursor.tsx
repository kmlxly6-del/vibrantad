'use client'

import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setHovering(!!(t.tagName === 'A' || t.tagName === 'BUTTON' || t.closest('a') || t.closest('button')))
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    >
      <div
        className="absolute rounded-full bg-white transition-all duration-200"
        style={{
          width: hovering ? 0 : 8,
          height: hovering ? 0 : 8,
          transform: 'translate(-50%, -50%)',
          opacity: hovering ? 0 : 1,
        }}
      />
      <div
        className="absolute rounded-full border border-white/40 transition-all duration-300"
        style={{
          width: hovering ? 64 : 32,
          height: hovering ? 64 : 32,
          transform: 'translate(-50%, -50%)',
          background: hovering ? 'rgba(255,255,255,0.1)' : 'transparent',
          borderColor: hovering ? 'white' : 'rgba(255,255,255,0.4)',
          backdropFilter: hovering ? 'blur(4px)' : 'none',
        }}
      />
    </div>
  )
}
