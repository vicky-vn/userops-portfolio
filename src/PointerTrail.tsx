import { useEffect, useRef } from 'react'

const sparkCount = 36
const sparkColors = ['#a64221', '#746f64', '#bd8667']
const touchColors = ['#b55732', '#f2986c', '#938575']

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

    function sparkAt(x: number, y: number, dx: number, dy: number, touch: boolean) {
      const spark = surface?.children[next % sparkCount] as HTMLElement | undefined
      if (!spark?.animate) return
      spark.getAnimations().forEach((animation) => animation.cancel())
      spark.style.left = `${x}px`
      spark.style.top = `${y}px`
      const palette = touch ? touchColors : sparkColors
      spark.style.color = palette[next % palette.length]
      spark.animate([
        { opacity: touch ? .9 : 0, transform: 'translate(-50%, -50%) scale(.45)' },
        { opacity: 1, transform: `translate(${dx * .5}px, ${dy * .5}px) rotate(24deg) scale(${touch ? 1.45 : 1})`, offset: .22 },
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(85deg) scale(.25)` },
      ], { duration: touch ? 620 : 480, easing: 'ease-out' })
      next++
    }

    function emit(x: number, y: number, gesture: 'mouse' | 'tap' | 'swipe') {
      if (document.hidden) return
      const now = performance.now()
      if (gesture !== 'tap' && (now - lastTime < 32 || (now - lastTime < 400 && Math.hypot(x - lastX, y - lastY) < 8))) return
      if (gesture === 'mouse') {
        sparkAt(x, y, next % 2 === 0 ? 8 : -8, -19, false)
      } else {
        const count = gesture === 'tap' ? 6 : 2
        const radius = gesture === 'tap' ? 48 : 30
        const phase = next * .8
        for (let i = 0; i < count; i++) {
          const angle = phase + i * 2 * Math.PI / count
          sparkAt(x, y, Math.cos(angle) * radius, Math.sin(angle) * radius, true)
        }
      }
      lastTime = now
      lastX = x
      lastY = y
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'mouse' && !event.buttons) emit(event.clientX, event.clientY, 'mouse')
    }

    function touch(event: TouchEvent) {
      if (event.touches.length === 1) {
        const finger = event.touches[0]
        emit(finger.clientX, finger.clientY, event.type === 'touchstart' ? 'tap' : 'swipe')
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
