import { flushSync } from 'react-dom'
import { getMotionEnabled } from './prefs'

const activeGhosts: HTMLElement[] = []

function clearGhosts() {
  while (activeGhosts.length) activeGhosts.pop()?.remove()
}

function pulseReturnRing(card: HTMLElement | null) {
  if (!card) return
  card.classList.remove('return-ring')
  void card.offsetWidth
  card.classList.add('return-ring')
  window.setTimeout(() => card.classList.remove('return-ring'), 600)
}

function spawnGhost(
  node: HTMLElement,
  fromRect: DOMRect,
  toRect: DOMRect,
  duration: number,
  zIndex: number,
  keepAspect = false,
) {
  if (fromRect.width < 2 || fromRect.height < 2 || toRect.width < 2 || toRect.height < 2) return
  const clone = node.cloneNode(true) as HTMLElement
  clone.setAttribute('aria-hidden', 'true')
  clone.classList.add('shijie-flip-ghost')
  const cs = getComputedStyle(node)
  clone.style.cssText =
    `position:fixed;left:${fromRect.left}px;top:${fromRect.top}px;` +
    `width:${fromRect.width}px;height:${fromRect.height}px;margin:0;pointer-events:none;` +
    `z-index:${zIndex};transform-origin:0 0;will-change:transform,opacity;` +
    `font:${cs.font};color:${cs.color};line-height:${cs.lineHeight};letter-spacing:${cs.letterSpacing};`
  document.body.appendChild(clone)
  activeGhosts.push(clone)

  let sx = toRect.width / fromRect.width
  let sy = toRect.height / fromRect.height
  let dx = toRect.left - fromRect.left
  let dy = toRect.top - fromRect.top
  if (keepAspect) {
    const s = Math.min(sx, sy)
    sx = s
    sy = s
    dx = toRect.left + (toRect.width - fromRect.width * s) / 2 - fromRect.left
    dy = toRect.top + (toRect.height - fromRect.height * s) / 2 - fromRect.top
  }
  const anim = clone.animate(
    [
      { transform: 'translate3d(0,0,0) scale(1,1)', opacity: 1 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity: 0.96, offset: 0.82 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity: 0 },
    ],
    { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'forwards' },
  )
  anim.onfinish = () => clone.remove()
}

function spawnShellMorph(
  fromRect: DOMRect,
  toRect: DOMRect,
  background: string,
  borderRadius: string,
  duration: number,
  fromOpacity: number,
) {
  if (fromRect.width < 2 || fromRect.height < 2 || toRect.width < 2 || toRect.height < 2) return
  const shell = document.createElement('div')
  shell.setAttribute('aria-hidden', 'true')
  shell.className = 'shijie-flip-ghost'
  shell.style.cssText =
    `position:fixed;left:${fromRect.left}px;top:${fromRect.top}px;` +
    `width:${fromRect.width}px;height:${fromRect.height}px;margin:0;pointer-events:none;` +
    `z-index:9970;transform-origin:0 0;will-change:transform,opacity;` +
    `background:${background};border-radius:${borderRadius};` +
    `box-shadow:0 12px 32px rgba(16, 42, 34, 0.14);`
  document.body.appendChild(shell)
  activeGhosts.push(shell)

  const sx = toRect.width / fromRect.width
  const sy = toRect.height / fromRect.height
  const dx = toRect.left - fromRect.left
  const dy = toRect.top - fromRect.top

  const anim = shell.animate(
    [
      { transform: 'translate3d(0,0,0) scale(1,1)', opacity: fromOpacity },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity: 0.18, offset: 0.72 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity: 0 },
    ],
    { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'forwards' },
  )
  anim.onfinish = () => shell.remove()
}

function spawnFadeOutGhost(node: HTMLElement, rect: DOMRect, duration: number) {
  if (rect.width < 2 || rect.height < 2) return
  const clone = node.cloneNode(true) as HTMLElement
  clone.setAttribute('aria-hidden', 'true')
  clone.classList.add('shijie-flip-ghost')
  const cs = getComputedStyle(node)
  clone.style.cssText =
    `position:fixed;left:${rect.left}px;top:${rect.top}px;` +
    `width:${rect.width}px;height:${rect.height}px;margin:0;pointer-events:none;` +
    `z-index:9975;color:${cs.color};display:flex;align-items:center;justify-content:center;`
  document.body.appendChild(clone)
  activeGhosts.push(clone)
  const anim = clone.animate(
    [
      { opacity: 1, transform: 'translate3d(0,0,0)' },
      { opacity: 0, transform: 'translate3d(8px,0,0)' },
    ],
    { duration, easing: 'ease-out', fill: 'forwards' },
  )
  anim.onfinish = () => clone.remove()
}

/**
 * 全站非阻塞共享元素分层转场（WAAPI 多轨共享 FLIP）：
 * - 同步提交新页面，所有过渡层均 pointer-events:none，绝不阻塞点击、滑块与 3D 拖拽
 * - 首屏有教学模型的课程：容器背景 + 标题 + 数学模型三轨共享转场，返回时反向收缩
 * - 首屏无模型的课程：自动退化为「容器背景 + 标题」两轨转场，不强行拉伸
 * - 跨 Chrome / Edge / Safari / iOS PWA / 旧版 Android WebView 表现完全一致
 */
export function runContainerTransform(params: {
  direction: 'enter' | 'exit'
  lessonId?: string
  sourceEl?: HTMLElement | null
  fromKind?: 'cover' | 'card'
  commit: () => void
  afterCommit?: () => HTMLElement | null
}) {
  const { direction, sourceEl, fromKind = 'card', commit, afterCommit } = params
  clearGhosts()

  const hasWaapi = typeof HTMLElement !== 'undefined' && typeof HTMLElement.prototype.animate === 'function'
  if (!getMotionEnabled() || !hasWaapi) {
    flushSync(() => commit())
    const toCard = afterCommit?.() || null
    if (direction === 'enter') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    else if (getMotionEnabled()) pulseReturnRing(toCard)
    return
  }

  if (direction === 'enter') {
    const srcCardRect = sourceEl?.getBoundingClientRect()
    const srcCs = sourceEl ? getComputedStyle(sourceEl) : null
    const srcBg = srcCs?.backgroundImage && srcCs.backgroundImage !== 'none'
      ? srcCs.backgroundImage
      : srcCs?.backgroundColor || '#ffffff'
    const srcRadius = srcCs?.borderRadius || '18px'
    const srcTitle = sourceEl?.querySelector('strong, .course-meta > b') as HTMLElement | null
    const srcTitleRect = srcTitle?.getBoundingClientRect()
    const srcModel = fromKind === 'card' ? (sourceEl?.querySelector('.course-thumb') as HTMLElement | null) : null
    const srcModelRect = srcModel?.getBoundingClientRect()
    const srcArrow = sourceEl?.querySelector('.cover-arrow') as HTMLElement | null
    const srcArrowRect = srcArrow?.getBoundingClientRect()

    flushSync(() => commit())
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    afterCommit?.()

    const dstLeaf = document.querySelector('.trial main > article, .trial .leaf') as HTMLElement | null
    if (!dstLeaf || !srcCardRect) return
    const dstRect = dstLeaf.getBoundingClientRect()
    const dstHero = (dstLeaf.querySelector('[data-lesson-hero="true"]') as HTMLElement | null) || dstLeaf
    const dstHeroRect = dstHero.getBoundingClientRect()
    const dstTitle = dstLeaf.querySelector('h1') as HTMLElement | null
    const dstTitleRect = dstTitle?.getBoundingClientRect()
    const dstModel = srcModel ? (dstLeaf.querySelector('[data-hero-model="true"]') as HTMLElement | null) : null
    const dstModelRect = dstModel?.getBoundingClientRect()

    // Track 1: Card background shell smoothly expands into lesson surface / hero band
    const targetShellRect = fromKind === 'cover'
      ? new DOMRect(dstRect.left, dstRect.top, dstRect.width, Math.min(dstRect.height, window.innerHeight * 0.72))
      : new DOMRect(dstRect.left, dstRect.top, dstRect.width, Math.min(dstRect.height, Math.max(dstHeroRect.height + 220, 340)))
    spawnShellMorph(srcCardRect, targetShellRect, srcBg, srcRadius, 290, fromKind === 'cover' ? 0.92 : 0.78)

    // Track 2: Gentle opacity-only reveal on dstLeaf (no transform so hit-testing & coordinates stay 1:1 from t=0)
    dstLeaf.animate(
      [
        { opacity: 0.35 },
        { opacity: 1 },
      ],
      { duration: 240, easing: 'cubic-bezier(0.05, 0.7, 0.1, 1)', fill: 'backwards' },
    )

    // Track 3: Cover arrow fades out cleanly in place
    if (srcArrow && srcArrowRect) {
      spawnFadeOutGhost(srcArrow, srcArrowRect, 120)
    }

    // Track 4: Shared title glide
    if (srcTitle && srcTitleRect && dstTitle && dstTitleRect) {
      dstTitle.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: 270, fill: 'backwards' })
      spawnGhost(srcTitle, srcTitleRect, dstTitleRect, 280, 9980, true)
    }

    // Track 5: Shared math model thumbnail → live interactive model
    if (srcModel && srcModelRect && dstModel && dstModelRect) {
      dstModel.animate([{ opacity: 0.12 }, { opacity: 0.25, offset: 0.5 }, { opacity: 1 }], { duration: 300, fill: 'backwards' })
      spawnGhost(srcModel, srcModelRect, dstModelRect, 310, 9985, true)
    }
    return
  }

  // ===== EXIT: reverse shrink back to catalog card =====
  const srcLeaf = document.querySelector('.trial main > article, .trial .leaf') as HTMLElement | null
  const srcLeafRect = srcLeaf?.getBoundingClientRect()
  const srcTitle = srcLeaf?.querySelector('h1') as HTMLElement | null
  const srcTitleRect = srcTitle?.getBoundingClientRect()
  const srcModel = fromKind === 'card' ? (srcLeaf?.querySelector('[data-hero-model="true"]') as HTMLElement | null) : null
  const srcModelRect = srcModel?.getBoundingClientRect()

  flushSync(() => commit())
  const toCard = afterCommit?.() || null
  if (toCard) {
    const r = toCard.getBoundingClientRect()
    if (r.top < 62 || r.bottom > window.innerHeight - 16) {
      toCard.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior })
    }
  }

  const mainEl = document.querySelector('.trial main') as HTMLElement | null
  mainEl?.animate(
    [
      { opacity: 0.55 },
      { opacity: 1 },
    ],
    { duration: 220, easing: 'cubic-bezier(0.05, 0.7, 0.1, 1)', fill: 'backwards' },
  )

  const toCardRect = toCard?.getBoundingClientRect()
  if (srcLeafRect && toCardRect) {
    const clampedFrom = new DOMRect(
      srcLeafRect.left,
      Math.max(54, srcLeafRect.top),
      srcLeafRect.width,
      Math.min(srcLeafRect.height, window.innerHeight * 0.65),
    )
    spawnShellMorph(
      clampedFrom,
      toCardRect,
      fromKind === 'cover' ? 'linear-gradient(125deg, #0d4a3a 0%, #156651 58%, #1b785f 100%)' : 'rgba(255,255,255,0.92)',
      '18px',
      250,
      fromKind === 'cover' ? 0.55 : 0.65,
    )
  }

  const dstTitle = toCard?.querySelector('strong, .course-meta > b') as HTMLElement | null
  const dstTitleRect = dstTitle?.getBoundingClientRect()
  if (srcTitle && srcTitleRect && dstTitle && dstTitleRect) {
    spawnGhost(srcTitle, srcTitleRect, dstTitleRect, 250, 9980, true)
  }

  const dstModel = srcModel ? (toCard?.querySelector('.course-thumb') as HTMLElement | null) : null
  const dstModelRect = dstModel?.getBoundingClientRect()
  if (srcModel && srcModelRect && dstModel && dstModelRect) {
    spawnGhost(srcModel, srcModelRect, dstModelRect, 260, 9985, true)
  }

  window.setTimeout(() => pulseReturnRing(toCard), 220)
}
