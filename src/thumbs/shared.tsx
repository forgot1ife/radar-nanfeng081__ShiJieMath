import type { ReactNode } from 'react'
import { getThumbMotionEnabled } from '../motion'

export type ThumbRenderer = (sec: number) => ReactNode

export const INK = 'var(--brand-primary, #156651)'
export const INK_SOFT = '#6ea08f'
export const FILL_SOFT = '#dcece4'
export const GRID = '#b7c8bf'
export const ACCENT = '#c87725'
export const ACCENT_SOFT = '#f5e2c4'

export function Axes({ ox = 44, oy = 38 }: { ox?: number; oy?: number }) {
  return (
    <g stroke={GRID} strokeWidth="1.2" strokeLinecap="round">
      <line x1="10" y1={oy} x2="78" y2={oy} />
      <line x1={ox} y1="8" x2={ox} y2="58" />
    </g>
  )
}

const FPS = 15
const FRAME_MS = 1000 / FPS
const subscribers = new Set<(sec: number) => void>()
let rafId: number | null = null
let lastTick = 0
let originTime = 0
let scrolling = false
let scrollTimer: number | null = null

function startLoopIfReady() {
  if (rafId === null && subscribers.size && !document.hidden && !scrolling && getThumbMotionEnabled()) {
    lastTick = 0
    rafId = requestAnimationFrame(loop)
  }
}

function loop(now: number) {
  if (!subscribers.size || document.hidden || scrolling || !getThumbMotionEnabled()) {
    rafId = null
    return
  }
  if (!originTime) originTime = now
  if (now - lastTick >= FRAME_MS - 1) {
    lastTick = now
    const sec = (now - originTime) / 1000
    subscribers.forEach((fn) => fn(sec))
  }
  rafId = requestAnimationFrame(loop)
}

export function subscribeClock(fn: (sec: number) => void) {
  subscribers.add(fn)
  startLoopIfReady()
  return () => {
    subscribers.delete(fn)
    if (!subscribers.size && rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startLoopIfReady()
  })
}
if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      scrolling = true
      if (scrollTimer !== null) window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(() => {
        scrolling = false
        scrollTimer = null
        startLoopIfReady()
      }, 150)
    },
    { passive: true },
  )
}

export function hashPhaseOffset(id: string): number {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (((h >>> 0) % 1000) / 1000) * 4.7
}

export const f = (n: number) => n.toFixed(1)
export const wave01 = (sec: number, period: number, def = 0.5) =>
  sec < 0 ? def : 0.5 - 0.5 * Math.cos((sec * Math.PI * 2) / period)
