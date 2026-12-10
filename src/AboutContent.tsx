import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { fullName, initials, portfolio, profilePictureUrl } from './data/portfolio'

function getNameAssembly(nickname: string, firstName: string) {
  const original = Array.from(nickname)
  let matched = 0
  let lastOriginal = -1
  let additions = 0
  const slots = Array.from(firstName, (letter, index) => {
    const stays = letter === original[matched]
    if (stays) {
      matched++
      lastOriginal = index
    } else {
      additions++
    }
    return { letter, index, stays, addition: additions }
  })

  return matched === original.length ? { slots, lastOriginal } : null
}

const { first, nickname } = portfolio.name
const hasNickname = Boolean(first && nickname && nickname !== first)
const assembly = hasNickname ? getNameAssembly(nickname, first) : null

function AboutGreeting() {
  const greeting = useRef<HTMLHeadingElement>(null)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const heading = greeting.current
    if (!heading || !hasNickname || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (!('IntersectionObserver' in window)) {
      setHasEntered(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || entry.intersectionRatio < 0.65) return
      setHasEntered(true)
      observer.disconnect()
    }, { threshold: 0.65 })

    observer.observe(heading)
    return () => observer.disconnect()
  }, [])

  return (
    <h3 className={`about-greeting${hasEntered ? ' is-assembling' : ''}`} ref={greeting}>
      Hey, I’m{' '}
      {hasNickname ? (
        <>
          <span className="visually-hidden">{first}</span>
          <span className="greeting-name" aria-hidden="true">
            <span className="greeting-name-reserve">{first}</span>
            {assembly ? (
              <span className="greeting-name-assembly">
                {assembly.slots.map(({ letter, index, stays, addition }) => (
                  stays ? <span key={index} className="greeting-letter-kept">{letter}</span> : (
                    <span
                      key={index}
                      className={`greeting-letter-slot${index > assembly.lastOriginal ? ' is-trailing' : ''}`}
                      style={{ '--letter-delay': `${addition === 1 ? 640 : 1070 + (addition - 2) * 125}ms` } as CSSProperties}
                    >
                      <span className="greeting-letter-measure">{letter}</span>
                      <span className="greeting-letter-incoming">{letter}</span>
                    </span>
                  )
                ))}
              </span>
            ) : (
              <>
                <span className="greeting-swap-nickname">{nickname}</span>
                <span className="greeting-swap-full">{first}</span>
              </>
            )}
          </span>
        </>
      ) : <span className="greeting-name">{first}</span>}
    </h3>
  )
}

function ProfilePortrait() {
  const [failedSource, setFailedSource] = useState('')

  return (
    <figure className="profile-portrait">
      {profilePictureUrl && profilePictureUrl !== failedSource ? (
        <img
          src={profilePictureUrl}
          alt={portfolio.profilePicture.alt || `Portrait of ${fullName}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSource(profilePictureUrl)}
        />
      ) : (
        <div className="profile-portrait-placeholder">
          <span className="portrait-initials" aria-hidden="true">{initials}</span>
          <span>Profile photo</span>
        </div>
      )}
    </figure>
  )
}

export function AboutContent() {
  return (
    <div className="about-layout">
      <div className="about-copy">
        <AboutGreeting />
        {portfolio.about.length
          ? portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
          : <p className="empty-state">About details coming soon.</p>}
      </div>
      <ProfilePortrait />
    </div>
  )
}
