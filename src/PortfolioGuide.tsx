import { Layers3 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { portfolio, resumeUrl } from './data/portfolio'

const topics = [
  { id: 'technical-skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
] as const

type Topic = (typeof topics)[number]['id']

function previewFor(topic: Topic) {
  switch (topic) {
    case 'technical-skills':
      return {
        title: 'Technical Skills',
        text: portfolio.skills.length ? 'Explore the areas I focus on in AI UserOps.' : 'Skill details are coming soon.',
        tags: portfolio.skills.slice(0, 3).map((group) => group.title),
      }
    case 'experience': {
      const entry = portfolio.experience[0]
      return {
        title: entry?.title ?? 'Experience',
        text: entry?.description ?? entry?.organization ?? 'Experience details are coming soon.',
        tags: entry?.tags?.slice(0, 3) ?? [],
      }
    }
    case 'resume':
      return {
        title: 'Resume',
        text: resumeUrl ? 'View or download the PDF from the Resume section.' : 'A downloadable resume is coming soon.',
        tags: [],
      }
  }
}

export function PortfolioGuide() {
  const answerId = useId()
  const [topic, setTopic] = useState<Topic>('technical-skills')
  const requestedTopic = useRef(topic)
  const answer = useRef<HTMLDivElement>(null)
  const animation = useRef<Animation | null>(null)
  const preview = previewFor(topic)
  const topicLabel = topics.find((option) => option.id === topic)?.label

  useEffect(() => () => animation.current?.cancel(), [])

  async function selectTopic(next: Topic) {
    if (next === requestedTopic.current) return
    requestedTopic.current = next
    animation.current?.cancel()
    animation.current = null
    if (next === topic) return

    const card = answer.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!card?.animate || reducedMotion.matches) {
      setTopic(next)
      return
    }

    const direction = topics.findIndex((item) => item.id === next) > topics.findIndex((item) => item.id === topic) ? 1 : -1
    const exit = card.animate(
      [
        { opacity: 1, transform: 'rotateY(0deg) scale(1)' },
        { opacity: 0.25, transform: `rotateY(${direction * -82}deg) scale(.91)` },
      ],
      { duration: 230, easing: 'ease-in', fill: 'forwards' },
    )
    animation.current = exit

    try {
      await exit.finished
    } catch {
      return
    }

    if (animation.current !== exit) return
    flushSync(() => setTopic(next))
    exit.cancel()
    animation.current = reducedMotion.matches
      ? null
      : card.animate(
          [
            { opacity: 0.25, transform: `rotateY(${direction * 82}deg) scale(.91)` },
            { opacity: 1, transform: 'rotateY(0deg) scale(1.035)', offset: 0.68 },
            { opacity: 1, transform: 'rotateY(0deg) scale(1)' },
          ],
          { duration: 500, easing: 'cubic-bezier(.19,.73,.23,1)' },
        )
  }

  return (
    <aside className="guide-stack" aria-label="Portfolio guide">
      <div className="guide-card">
        <div className="guide-heading">
          <span className="guide-icon"><Layers3 size={20} aria-hidden="true" /></span>
          <h2>Portfolio Guide</h2>
        </div>
        <div className="guide-topics" role="group" aria-label="Explore the portfolio">
          {topics.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === topic}
              aria-controls={answerId}
              onClick={() => void selectTopic(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="guide-answer" id={answerId} aria-live="polite" aria-atomic="true" ref={answer}>
          <div>
            <h3>{preview.title}</h3>
            <p>{preview.text}</p>
          </div>
          {preview.tags.length > 0 && (
            <ul className="tags guide-tags" aria-label="Focus areas">
              {preview.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
          <a className="guide-link" href={`#${topic}`}>Go to {topicLabel}</a>
        </div>
      </div>
    </aside>
  )
}
