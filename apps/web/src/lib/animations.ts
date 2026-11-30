import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Animate elements into view when they enter the viewport
 */
export const revealOnScroll = (
  element: HTMLElement | string,
  options?: {
    y?: number
    duration?: number
    delay?: number
    start?: string
    opacity?: number
  }
) => {
  if (prefersReducedMotion()) return

  gsap.fromTo(
    element,
    {
      opacity: options?.opacity ?? 0,
      y: options?.y ?? 35,
      willChange: 'transform, opacity'
    },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? 0.8,
      delay: options?.delay ?? 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: options?.start ?? 'top 88%',
        toggleActions: 'play none none none',
        once: true
      }
    }
  )
}

/**
 * Animate a group of items with staggered timing as their parent enters viewport
 */
export const staggerCardsOnScroll = (
  container: HTMLElement | string,
  itemSelector: string,
  options?: {
    y?: number
    stagger?: number
    duration?: number
    start?: string
  }
) => {
  if (prefersReducedMotion()) return

  const items = typeof container === 'string'
    ? document.querySelectorAll(`${container} ${itemSelector}`)
    : container.querySelectorAll(itemSelector)

  if (!items || items.length === 0) return

  gsap.fromTo(
    items,
    {
      opacity: 0,
      y: options?.y ?? 30,
      scale: 0.98,
      willChange: 'transform, opacity'
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: options?.duration ?? 0.7,
      stagger: options?.stagger ?? 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: options?.start ?? 'top 85%',
        toggleActions: 'play none none none',
        once: true
      }
    }
  )
}

/**
 * Hero entrance animation timeline
 */
export const animateHeroEntrance = (targets: {
  badge?: HTMLElement | null
  heading?: HTMLElement | null
  paragraph?: HTMLElement | null
  searchBox?: HTMLElement | null
  quickChips?: HTMLElement | null
}) => {
  if (prefersReducedMotion()) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  if (targets.badge) {
    tl.fromTo(
      targets.badge,
      { opacity: 0, y: -15, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6 }
    )
  }

  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.4'
    )
  }

  if (targets.paragraph) {
    tl.fromTo(
      targets.paragraph,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.5'
    )
  }

  if (targets.searchBox) {
    tl.fromTo(
      targets.searchBox,
      { opacity: 0, y: 25, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8 },
      '-=0.5'
    )
  }

  if (targets.quickChips) {
    tl.fromTo(
      targets.quickChips,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    )
  }

  return tl
}

export { gsap, ScrollTrigger }
