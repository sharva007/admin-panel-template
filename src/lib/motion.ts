import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type RefObject,
} from 'react'

/**
 * Honours both the OS prefers-reduced-motion media query and the Settings
 * `data-motion="reduced"` attribute on <html>.
 */
export function useReducedMotion(): boolean {
  const getReduced = () => {
    if (typeof window === 'undefined') return false
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const attr = document.documentElement.dataset.motion === 'reduced'
    return mq || attr
  }

  const [reduced, setReduced] = useState<boolean>(getReduced)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () =>
      setReduced(mq.matches || document.documentElement.dataset.motion === 'reduced')
    sync()
    mq.addEventListener('change', sync)
    const obs = new MutationObserver(sync)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
    return () => {
      mq.removeEventListener('change', sync)
      obs.disconnect()
    }
  }, [])

  return reduced
}

/**
 * Pointer-tracking specular sheen + subtle 3D liquid-glass tilt (max 5.5°).
 * Sets --mx, --my, and --tilt-transform via rAF; disabled on touch or reduced motion.
 */
export function usePointerSheen(enableTilt = false) {
  const raf = useRef<number>(0)

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return
      const target = e.currentTarget
      const r = target.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const nx = (x / Math.max(r.width, 1) - 0.5) * 2
      const ny = (y / Math.max(r.height, 1) - 0.5) * 2
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => {
        target.style.setProperty('--mx', `${x}px`)
        target.style.setProperty('--my', `${y}px`)
        if (enableTilt) {
          const rx = (-ny * 5.2).toFixed(2)
          const ry = (nx * 5.2).toFixed(2)
          target.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`
        }
      })
    },
    [enableTilt],
  )

  const onPointerLeave = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!enableTilt) return
      cancelAnimationFrame(raf.current)
      e.currentTarget.style.transform = ''
    },
    [enableTilt],
  )

  return { onPointerMove, onPointerLeave }
}

export function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  activeSelector: string,
  deps: readonly unknown[],
) {
  const [style, setStyle] = useState<CSSProperties>({ opacity: 0 })

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const active = container.querySelector<HTMLElement>(activeSelector)
    if (!active) {
      setStyle({ opacity: 0 })
      return
    }
    const cRect = container.getBoundingClientRect()
    const aRect = active.getBoundingClientRect()
    const x = aRect.left - cRect.left + container.scrollLeft
    const y = aRect.top - cRect.top + container.scrollTop
    const sx = aRect.width / 100
    const sy = aRect.height / 100
    setStyle({
      width: '100px',
      height: '100px',
      opacity: 1,
      transform: `translate3d(${x}px, ${y}px, 0) scale3d(${sx}, ${sy}, 1)`,
    })
  }, [containerRef, activeSelector])

  useLayoutEffect(() => {
    measure()
    const rafId = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps])

  return style
}

export function useVerticalSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  activeSelector: string,
  deps: readonly unknown[],
) {
  const [style, setStyle] = useState<CSSProperties>({ opacity: 0 })

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const active = container.querySelector<HTMLElement>(activeSelector)
    if (!active) {
      setStyle({ opacity: 0 })
      return
    }
    const cRect = container.getBoundingClientRect()
    const aRect = active.getBoundingClientRect()
    const y = aRect.top - cRect.top + container.scrollTop
    const x = aRect.left - cRect.left
    setStyle({
      left: `${x}px`,
      width: `${aRect.width}px`,
      height: `${aRect.height}px`,
      opacity: 1,
      transform: `translate3d(0, ${y}px, 0)`,
    })
  }, [containerRef, activeSelector])

  useLayoutEffect(() => {
    measure()
    const rafId = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps])

  return style
}

export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    setVisible(true)
  }, [])
  return { ref, visible }
}

const INTRO_KEY = 'hub:explorer-intro-played'

export function useExplorerIntro(): boolean {
  const reduced = useReducedMotion()
  const [shouldAnimate] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      if (sessionStorage.getItem(INTRO_KEY) === '1') return false
      sessionStorage.setItem(INTRO_KEY, '1')
      return true
    } catch {
      return false
    }
  })

  return shouldAnimate && !reduced
}

export function runViewTransition(update: () => void, onFallback?: () => void): boolean {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> }
  }
  const reduced =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motion === 'reduced'

  if (!reduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(update)
    return true
  }
  update()
  if (!reduced && onFallback) onFallback()
  return false
}
