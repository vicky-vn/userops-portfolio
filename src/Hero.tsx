import { RotatingText } from './RotatingText'
import { FileDown, FileSearch } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { fullName, portfolio, resumeUrl } from './data/portfolio'
import { matchNicknameLetters } from './nameAssembly'

function HeroNameLine({ name, nickname }: { name: string; nickname?: string }) {
  const letters = nickname ? matchNicknameLetters(nickname, name) : null

  return (
    <span className="hero-name-line">
      {letters ? letters.map(({ letter, index, stays }) => (
        stays ? (
          <span className="hero-name-letter" key={index}>
            {letter}
            <span className="hero-name-light hero-name-light-inner" aria-hidden="true">{letter}</span>
            <span className="hero-name-light hero-name-light-crossed" aria-hidden="true">{letter}</span>
          </span>
        ) : letter
      )) : name}
    </span>
  )
}

export function Hero() {
  const scene = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const hero = scene.current
    if (!hero || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1} data-playing={inView} ref={scene}>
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
      <div className="shell hero-inner">
        <div className="hero-copy">
          {portfolio.roles.length > 0 && (
            <div className="hero-roles">
              <span className="visually-hidden">{portfolio.roles.join(', ')}</span>
              <RotatingText words={portfolio.roles} playing={inView} />
            </div>
          )}
          <h1 id="hero-title" aria-label={fullName}>
            <HeroNameLine name={portfolio.name.first} nickname={portfolio.name.nickname} />{' '}
            <HeroNameLine name={portfolio.name.last} />
          </h1>
          <p className="hero-headline">{portfolio.headline}</p>
          <div className="actions hero-actions">
            <a className="button button-primary" href="#experience">View experience</a>
            {resumeUrl && (
              <div id="resume" className="resume-actions" role="group" aria-label="Résumé">
                <a className="button button-secondary" href={resumeUrl} aria-label="View résumé PDF" title="View résumé PDF">
                  <FileSearch size={22} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href={resumeUrl} download aria-label="Download résumé PDF" title="Download résumé PDF">
                  <FileDown size={22} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
