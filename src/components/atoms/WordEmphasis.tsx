'use client'

import { Fragment } from 'react'
import { motion, useReducedMotion, type MotionStyle } from 'motion/react'

export function getWordEmphasis(phase: number) {
  const lift = phase > 0 && phase < 1 ? Math.sin(Math.PI * phase) : 0

  return {
    y: -3 * lift,
    scale: 1 + 0.1 * lift,
    rotate: 5 * lift * Math.sin(2 * Math.PI * phase),
    '--word-emphasis': `${lift * 100}%`,
  }
}

export function WordEmphasis({ text, progress }: { text: string; progress: number }) {
  const reducedMotion = useReducedMotion()

  const tokens = text.split(/(\s+)/)
  const wordCount = tokens.filter((token) => /\S/.test(token)).length
  const firstWord = tokens[0] ? 0 : 1

  return tokens.map((token, index) => {
    if (!/\S/.test(token)) return <Fragment key={index}>{token}</Fragment>

    // The split keeps whitespace between words, including any leading space.
    const wordIndex = index / 2 - firstWord
    const style: MotionStyle & { '--word-emphasis': string } = getWordEmphasis(
      reducedMotion ? 0 : progress * wordCount - wordIndex,
    )

    return (
      <motion.span key={index} className="word-emphasis" style={style}>
        {token}
      </motion.span>
    )
  })
}
