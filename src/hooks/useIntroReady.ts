'use client'

import { useEffect, useState } from 'react'
import { animationsEnabled } from '@/utilities/animationsEnabled'

export const introCompleteEvent = 'portfolio:intro-complete'

export function useIntroReady() {
  const [ready, setReady] = useState(!animationsEnabled)

  useEffect(() => {
    if (!animationsEnabled) return

    function complete() {
      setReady(true)
    }

    // The loader may have finished before this component subscribed.
    if (document.documentElement.dataset.introComplete === 'true') complete()

    window.addEventListener(introCompleteEvent, complete)

    return () => window.removeEventListener(introCompleteEvent, complete)
  }, [])

  return ready
}
