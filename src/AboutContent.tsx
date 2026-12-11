import { useState } from 'react'
import { fullName, initials, portfolio, profilePictureUrl } from './data/portfolio'
import { RotatingText } from './RotatingText'
import { useRevealOnScroll } from './useRevealOnScroll'

const greetingNames = [...new Set([portfolio.name.nickname, portfolio.name.first].filter(Boolean))]

function ProfilePortrait() {
  const [failedSource, setFailedSource] = useState('')
  const { ref, revealed } = useRevealOnScroll<HTMLElement>()

  return (
    <figure className="profile-portrait" ref={ref} data-revealed={revealed}>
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
        <h3 className="about-greeting">
          Hey, I’m <span className="visually-hidden">{greetingNames.join(', short for ')}</span>
          <RotatingText words={greetingNames} />
        </h3>
        {portfolio.about.length
          ? portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
          : <p className="empty-state">About details coming soon.</p>}
      </div>
      <ProfilePortrait />
    </div>
  )
}
