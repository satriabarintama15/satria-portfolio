import type { Variants } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1] as const

// transitionEnd removes the filter so backdrop-filter on glass descendants keeps working.
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: EASE },
    transitionEnd: { filter: 'none' },
  },
}

// No blur: used for the live Tableau frame wrapper.
export const plainItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export const groupVariants = (stagger: number, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
