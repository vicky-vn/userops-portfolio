import { useEffect, useRef } from 'react'

const sparkCount = 12
const sparkColors = ['#785ecc', '#008c98', '#b67524']

export function PointerTrail() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const surface = layer.current
    if (!surface) return

    const enabled = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let next = 0
    let lastTime = -Infinity
    let lastX = 0
    let lastY = 0

    function emit(x: number, y: number) {
      if (document.hidden) return
      const now = performance.now()
      const dx = x - lastX
      const dy = y - lastY
      if (now - lastTime < 30 || (now - lastTime < 400 && Math.hypot(dx, dy) < 8)) return
      const spark = surface?.children[next % sparkCount] as HTMLElement | undefined
      if (!spark?.animate) return
      spark.getAnimations().forEach((animation) => animation.cancel())
      spark.style.left = `${x}px`
      spark.style.top = `${y}px`
      spark.style.color = sparkColors[next % sparkColors.length]
      const drift = next % 2 === 0 ? 8 : -8
      spark.animate([
        { opacity: 0, transform: 'translate(-50%, -50%) scale(.35)' },
        { opacity: .93, transform: 'translate(-50%, -50%) rotate(12deg) scale(1)', offset: .18 },
        { opacity: 0, transform: `translate(${drift}px, -19px) rotate(65deg) scale(.3)` },
      ], { duration: 480, easing: 'ease-out' })
      next++
      lastTime = now
      lastX = x
      lastY = y
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'mouse' && !event.buttons) emit(event.clientX, event.clientY)
    }

    function touch(event: TouchEvent) {
      if (event.touches.length === 1) {
        const finger = event.touches[0]
        emit(finger.clientX, finger.clientY)
      }
    }

    function stop() {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('touchstart', touch)
      window.removeEventListener('touchmove', touch)
      surface?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())
    }

    function sync() {
      stop()
      if (!enabled.matches) return
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('touchstart', touch, { passive: true })
      window.addEventListener('touchmove', touch, { passive: true })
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
