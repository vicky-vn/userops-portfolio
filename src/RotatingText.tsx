import { useEffect, useRef } from 'react'

export function RotatingText({ words, playing = true }: { words: string[]; playing?: boolean }) {
  const windowRef = useRef<HTMLSpanElement>(null)
  const animations = useRef<Animation[]>([])

  useEffect(() => {
    const titleWindow = windowRef.current
    if (!titleWindow?.animate || words.length < 2) return

    const slide = 320
    const slot = 2560 + slide * 2
    const duration = slot * words.length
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
  }, [words])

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
  }, [playing, words])

  if (!words.length) return null

  return (
    <span className="rotating-text" aria-hidden="true" ref={windowRef}>
      {words.map((word) => <span key={word}>{word}</span>)}
    </span>
  )
}
