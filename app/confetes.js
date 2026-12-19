'use client'

import dynamic from 'next/dynamic'
import { useSyncExternalStore } from 'react'

const Confetti = dynamic(() => import('react-confetti'), { ssr: false })
const consulta = '(prefers-reduced-motion: no-preference)'

function observarPreferencia(aoMudar) {
  const midia = window.matchMedia(consulta)
  midia.addEventListener('change', aoMudar)
  return () => midia.removeEventListener('change', aoMudar)
}

export default function Confetes() {
  const animar = useSyncExternalStore(
    observarPreferencia,
    () => window.matchMedia(consulta).matches,
    () => false,
  )

  if (!animar) return null

  return <Confetti recycle={false} aria-hidden="true" />
}
