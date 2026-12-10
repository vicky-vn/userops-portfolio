import { FileText, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from './data/portfolio'

function HeroNameLine({ name }: { name: string }) {
  return (
    <span className="hero-name-line">
      {name}
      <span className="hero-name-light hero-name-light-violet" aria-hidden="true">{name}</span>
      <span className="hero-name-light hero-name-light-blue" aria-hidden="true">{name}</span>
    </span>
  )
}

function RotatingRoles({ playing }: { playing: boolean }) {
  const { roles } = portfolio
  const windowRef = useRef<HTMLDivElement>(null)
  const animations = useRef<Animation[]>([])

  useEffect(() => {
    const titleWindow = windowRef.current
    if (!titleWindow?.animate || roles.length < 2) return

    const slide = 320
    const slot = 2560 + slide * 2
    const duration = slot * roles.length
    const frames: Keyframe[] = [
      { opacity: 0, transform: 'translateY(100%)', offset: 0, easing: 'cubic-bezier(.2,.75,.3,1)' },
      { opacity: 1, transform: 'translateY(0)', offset: slide / duration },
      { opacity: 1, transform: 'translateY(0)', offset: (slot - slide) / duration, easing: 'ease-in' },
      { opacity: 0, transform: 'translateY(-100%)', offset: slot / duration },
      { opacity: 0, transform: 'translateY(-100%)', offset: 1 },
    ]

    animations.current = Array.from(titleWindow.children, (title, index) =>
      title.animate(frames, { duration, delay: index * slot - slide, iterations: Infinity, fill: 'both' }),
    )

    return () => {
      animations.current.forEach((animation) => animation.cancel())
      animations.current = []
    }
  }, [roles])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function syncPlayback() {
      for (const animation of animations.current) {
        if (playing && !reducedMotion.matches) animation.play()
        else animation.pause()
      }
    }

    syncPlayback()
    reducedMotion.addEventListener('change', syncPlayback)
    return () => reducedMotion.removeEventListener('change', syncPlayback)
  }, [playing, roles])

  if (!roles.length) return null

  return (
    <div className="hero-roles">
      <span className="visually-hidden">{roles.join(', ')}</span>
      <div className="hero-role-window" aria-hidden="true" ref={windowRef}>
        {roles.map((role) => <span key={role}>{role}</span>)}
      </div>
    </div>
  )
}

export function Hero() {
  const scene = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(true)
  const [paused, setPaused] = useState(false)
  const playing = inView && !paused

  useEffect(() => {
    const hero = scene.current
    if (!hero || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const label = paused ? 'Play hero animations' : 'Pause hero animations'

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1} data-playing={playing} ref={scene}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-cards" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-orbits" aria-hidden="true">
        <div className="hero-orbit-ring orbit-ring-outer" />
        <div className="hero-orbit-ring">
          <div className="hero-orbit-track"><span className="hero-orbit-point" /></div>
        </div>
        <div className="hero-orbit-ring orbit-ring-crossed">
          <div className="hero-orbit-track"><span className="hero-orbit-point" /></div>
        </div>
      </div>
      <div className="hero-lens" aria-hidden="true">
        <span className="hero-lens-echo" />
        <div className="hero-lens-shell">
          <span className="hero-lens-spectrum" />
          <span className="hero-lens-flare" />
        </div>
        <div className="hero-lens-ring"><span className="hero-lens-path" /></div>
        <div className="hero-lens-ring hero-lens-ring-crossed"><span className="hero-lens-path" /></div>
      </div>
      <button
        className="hero-motion-toggle"
        type="button"
        aria-label={label}
        title={label}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <RotatingRoles playing={playing} />
          <h1 id="hero-title">
            <HeroNameLine name={portfolio.name.first} />{' '}
            <HeroNameLine name={portfolio.name.last} />
          </h1>
          <p className="hero-headline">{portfolio.headline}</p>
          <div className="actions hero-actions">
            <a className="button button-primary" href="#experience">View experience</a>
            <a className="button button-secondary" href="#resume">
              <FileText size={17} aria-hidden="true" /> View resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
