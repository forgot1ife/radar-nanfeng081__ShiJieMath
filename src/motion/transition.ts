import { flushSync } from 'react-dom'
import { getMotionEnabled } from './prefs'

const running = new Set<Animation>()
let surface: HTMLElement | undefined
let pendingRaf = 0

function cancel() {
  if (pendingRaf) {
    cancelAnimationFrame(pendingRaf)
    pendingRaf = 0
  }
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

function play(el: HTMLElement, frames: Keyframe[], duration: number, delay = 0, easing = 'cubic-bezier(0.23,1,0.32,1)', cleanup = false, hold = false) {
  const animation = el.animate(frames, { duration, delay, easing, fill: el === surface || hold ? 'both' : 'none' })
  running.add(animation)
  animation.onfinish = animation.oncancel = () => {
    running.delete(animation)
    if (cleanup && surface === el) {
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
  const article = !enter ? main()?.querySelector('article') : null
  const previous = article?.getBoundingClientRect()
  const heading = article?.querySelector('h1')?.textContent?.trim() || ''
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
      ], 245, 0, 'cubic-bezier(0.2,0,0,1)')
    } else if (previous && target) {
      const startTop = Math.max(60, previous.top)
      const startHeight = Math.max(card.height, Math.min(innerHeight - 12, previous.bottom) - startTop)
      const startLeft = previous.left
      const startWidth = Math.max(card.width, previous.width)
      const cover = target.matches('.cover')

      const layer = document.createElement('div')
      layer.className = 'return-surface' + (cover ? ' is-cover' : '')
      layer.setAttribute('aria-hidden', 'true')
      Object.assign(layer.style, {
        top: startTop + 'px',
        left: startLeft + 'px',
        width: startWidth + 'px',
        height: startHeight + 'px',
      })
      let labelEl: HTMLSpanElement | undefined
      if (heading) {
        labelEl = document.createElement('span')
        labelEl.className = 'return-surface-title'
        labelEl.textContent = heading
        layer.appendChild(labelEl)
      }
      surface = layer
      document.body.appendChild(layer)

      // 延迟到目录首次提交绘制后的 rAF 启动，避免 WebView 挂载目录的布局耗时吃掉整个退场动画
      pendingRaf = requestAnimationFrame(() => {
        pendingRaf = 0
        if (surface !== layer) return
        const end = target.getBoundingClientRect()
        if (!end.width || !end.height) {
          cancel()
          return
        }
        const dx = end.left - startLeft
        const dy = end.top - startTop
        const sx = Math.max(0.08, end.width / startWidth)
        const sy = Math.max(0.08, end.height / startHeight)

        if (labelEl) {
          play(labelEl, [
            { opacity: 0.96 },
            { opacity: 0 },
          ], 90, 0, 'cubic-bezier(0.23,1,0.32,1)', false, true)
        }
        play(layer, [
          { transform: 'translate3d(0px,0px,0px) scale(1,1)' },
          { transform: `translate3d(${dx}px,${dy}px,0px) scale(${sx},${sy})` },
        ], 250, 0, 'cubic-bezier(0.23,1,0.32,1)', true)
        play(layer, [
          { opacity: 0.98, offset: 0 },
          { opacity: 0.86, offset: 0.55 },
          { opacity: 0, offset: 1 },
        ], 250, 0, 'linear')
        play(target, [
          { boxShadow: '0 0 0 2.5px rgba(21,102,81,0.42)', offset: 0 },
          { boxShadow: '0 0 0 0px rgba(21,102,81,0)', offset: 1 },
        ], 260, 165, 'cubic-bezier(0.23,1,0.32,1)')
      })
    }
  } catch { cancel() }
}
