'use client'

import { Fragment } from 'react'
import { animationsEnabled } from '@/utilities/animationsEnabled'

export const introDropSpring = { type: 'spring', duration: 0.45, bounce: 0.1 } as const

export function IntroDropText({ text }: { text: string }) {
  if (!animationsEnabled) return text

  const letters = (moving: boolean) =>
    Array.from(text).map((letter, index) =>
      /\S/.test(letter) ? (
        <span
          className="intro-title-glyph"
          key={index}
          data-intro-drop={moving ? 'letter' : undefined}
        >
          {letter}
        </span>
      ) : (
        <Fragment key={index}>{letter}</Fragment>
      ),
    )

  return (
    <>
      {letters(true)}
      {/* Use the same glyph boxes for the fill so the handoff cannot change spacing. */}
      <span className="intro-title-paint" aria-hidden="true">
        {letters(false)}
      </span>
    </>
  )
}
