import { useEffect, useRef } from 'react'

const sparkCount = 12
const sparkColors = ['#785ecc', '#008c98', '#b67524']

export function PointerTrail() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const surface = layer.current
    if (!surface) return

    const enabled = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let next = 0
    let lastTime = -Infinity
    let lastX = 0
    let lastY = 0

    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || event.buttons || document.hidden) return
      const now = performance.now()
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      if (now - lastTime < 30 || (now - lastTime < 400 && Math.hypot(dx, dy) < 8)) return
      const spark = surface?.children[next % sparkCount] as HTMLElement | undefined
      if (!spark?.animate) return
      spark.getAnimations().forEach((animation) => animation.cancel())
      spark.style.left = `${event.clientX}px`
      spark.style.top = `${event.clientY}px`
      spark.style.color = sparkColors[next % sparkColors.length]
      const drift = next % 2 === 0 ? 8 : -8
      spark.animate([
        { opacity: 0, transform: 'translate(-50%, -50%) scale(.35)' },
        { opacity: .93, transform: 'translate(-50%, -50%) rotate(12deg) scale(1)', offset: .18 },
        { opacity: 0, transform: `translate(${drift}px, -19px) rotate(65deg) scale(.3)` },
      ], { duration: 480, easing: 'ease-out' })
      next++
      lastTime = now
      lastX = event.clientX
      lastY = event.clientY
    }

    function stop() {
      window.removeEventListener('pointermove', move)
      surface?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())
    }

    function sync() {
      stop()
      if (enabled.matches) window.addEventListener('pointermove', move, { passive: true })
    }

    sync()
    enabled.addEventListener('change', sync)
    return () => {
      enabled.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return (
    <div className="pointer-trail" aria-hidden="true" ref={layer}>
      {Array.from({ length: sparkCount }, (_, index) => <i key={index} />)}
    </div>
  )
}
