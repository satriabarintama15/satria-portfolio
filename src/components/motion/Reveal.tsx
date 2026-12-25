import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { groupVariants, itemVariants, plainItemVariants } from './variants'

type Props = { children: ReactNode; className?: string }

export function RevealGroup({ children, className, stagger = 0.1 }: Props & { stagger?: number }) {
  return (
    <motion.div
      className={className}
      variants={groupVariants(stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className, plain }: Props & { plain?: boolean }) {
  return (
    <motion.div className={className} variants={plain ? plainItemVariants : itemVariants} data-reveal="">
      {children}
    </motion.div>
  )
}
