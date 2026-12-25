'use client'

import { useEffect, useRef, useState } from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import BrandMark from '../ui/BrandMark'
import './HeroLogo.css'

/** The SmartDex mark in 3D. Falls back to the flat mark when WebGL is unavailable. */
export default function HeroLogo() {
  const stageRef = useRef(null)
  const sceneRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let canvas = null

    const stop = () => {
      sceneRef.current?.dispose()
      sceneRef.current = null
      canvas?.remove()
      canvas = null
    }

    const start = async () => {
      try {
        const { createLogoScene } = await import('./logoScene')
        if (cancelled) return
        stop()
        // Each scene gets its own canvas: a disposed WebGL context cannot be reused.
        canvas = document.createElement('canvas')
        canvas.setAttribute('aria-hidden', 'true')
        canvas.addEventListener('webglcontextlost', () => {
          if (!cancelled) setStatus('fallback')
        })
        stageRef.current.prepend(canvas)
        sceneRef.current = createLogoScene({ canvas, stage: stageRef.current, still: motion.matches })
        setPaused(false)
        setStatus(motion.matches ? 'still' : 'moving')
      } catch {
        stop()
        if (!cancelled) setStatus('fallback')
      }
    }

    start()
    motion.addEventListener('change', start)
    return () => {
      cancelled = true
      motion.removeEventListener('change', start)
      stop()
    }
  }, [])

  const togglePaused = () => {
    sceneRef.current?.setPaused(!paused)
    setPaused(!paused)
  }

  return (
    <div ref={stageRef} className="hero-logo" data-status={status}>
      {status === 'fallback' && <BrandMark className="hero-logo-flat" />}
      <noscript>
        <BrandMark className="hero-logo-flat" />
      </noscript>
      {status === 'moving' && (
        <button
          type="button"
          className="hero-logo-toggle"
          onClick={togglePaused}
          aria-label={paused ? 'Relancer l’animation du logo' : 'Mettre l’animation du logo en pause'}
        >
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
