'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Confetti = dynamic(() => import('react-confetti'), { ssr: false })

export default function Confetes() {
  const [animar, setAnimar] = useState(false)

  useEffect(() => {
    setAnimar(window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
  }, [])

  if (!animar) return null

  return <Confetti recycle={false} aria-hidden="true" />
}
