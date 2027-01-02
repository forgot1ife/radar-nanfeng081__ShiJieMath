import { flushSync } from 'react-dom'
import { getMotionEnabled } from './prefs'

const running = new Set<Animation>()
let surface: HTMLElement | undefined

function cancel() {
  for (const animation of running) {
    animation.onfinish = animation.oncancel = null
    animation.cancel()
  }
  running.clear()
  surface?.remove()
  surface = undefined
}

window.addEventListener('shijie:motion-pref-changed', cancel)
window.addEventListener('pagehide', cancel)

function play(el: HTMLElement, frames: Keyframe[], duration: number, delay = 0) {
  const easing = el === surface ? 'cubic-bezier(0.3,0,0.8,1)' : 'cubic-bezier(0.2,0,0,1)'
  const animation = el.animate(frames, { duration, delay, easing, fill: el === surface ? 'backwards' : 'none' })
  running.add(animation)
  animation.onfinish = animation.oncancel = () => {
    running.delete(animation)
    if (surface === el) {
      el.remove()
      surface = undefined
    }
  }
}

function inset(box: DOMRect, card: DOMRect) {
  return `inset(${card.top-box.top}px ${box.right-card.right}px ${box.bottom-card.bottom}px ${card.left-box.left}px round 16px)`
}

type Navigation = {
  direction: 'enter' | 'exit'
  lessonId?: string
  sourceEl?: HTMLElement | null
  fromKind?: 'cover' | 'card'
  commit: () => void
  afterCommit?: () => HTMLElement | null
}
export function runContainerTransform(params: Navigation) {
  cancel()
  const enter = params.direction === 'enter'
  const source = params.sourceEl?.getBoundingClientRect()
  const main = () => document.querySelector<HTMLElement>('.trial > main')
  const previous = !enter && main()?.querySelector('article')?.getBoundingClientRect()
  flushSync(params.commit)
  if (enter) window.scrollTo({ top: 0, behavior: 'instant' })
  const target = params.afterCommit?.()
  const page = main()
  if (!page) return
  if (target) {
    const r = target.getBoundingClientRect()
    if (r.bottom <= 55 || r.top >= innerHeight)
      target.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
  if (!getMotionEnabled() || typeof page.animate !== 'function') return

  const card = enter ? source : target?.getBoundingClientRect()
  if (!card?.width || !card.height) return
  const full = 'inset(0px 0px 0px 0px round 0px)'
  try {
    if (enter) {
      play(page, [
        { clipPath: inset(page.getBoundingClientRect(), card), backgroundColor: '#fff' },
        { clipPath: full, backgroundColor: '#fff' },
      ], 245)
    } else if (previous && target) {
      const top = Math.max(55, previous.top)
      const cover = target.matches('.cover')
      surface = document.createElement('div')
      surface.className = 'return-surface'
      surface.setAttribute('aria-hidden', 'true')
      Object.assign(surface.style, {
        top: top+'px', left: previous.left+'px', width: previous.width+'px',
        height: Math.max(0, Math.min(innerHeight, previous.bottom)-top)+'px',
        backgroundColor: cover ? '#0d4a3a' : '#f7f6ee',
      })
      document.body.appendChild(surface)
      play(surface, [
        { clipPath: full, opacity: cover ? 0.65 : 0.52 },
        { clipPath: inset(surface.getBoundingClientRect(), card), opacity: 0 },
      ], 210)
      play(target, [
        { outline: '3px solid rgba(21,102,81,.38)', outlineOffset: '2px' },
        { outline: '3px solid rgba(21,102,81,0)', outlineOffset: '4px' },
      ], 450, 210)
    }
  } catch { cancel() }
}
