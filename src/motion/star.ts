import { getMotionEnabled, isStarAwarded, markAwarded, triggerHaptic } from './prefs'

/**
 * 原理→真题完成金星奖励（660~780ms < 1s，不离开当前页）：
 * - 从按钮文字附近弹出，沿带随机系数的浅对数曲线 y = -H * ln(1 + k*t) / ln(1 + k) 向右上方轻盈飞出并淡出
 * - 每课首次达成触发并记录本地存储，重复浏览不反复触发
 */
export function spawnCompletionStar(
  anchor: HTMLElement | null | undefined,
  lessonId: string,
  options?: { force?: boolean },
): boolean {
  if (!options?.force && lessonId && isStarAwarded(lessonId)) return false
  if (lessonId) markAwarded(lessonId)
  triggerHaptic('complete')
  if (!getMotionEnabled()) return true

  const rect = anchor?.getBoundingClientRect()
  const startX = rect ? rect.left + rect.width * 0.56 : window.innerWidth * 0.6
  const startY = rect ? rect.top + rect.height * 0.36 : window.innerHeight * 0.72

  const el = document.createElement('div')
  el.className = 'shijie-star-burst'
  el.setAttribute('aria-hidden', 'true')
  el.style.cssText =
    `position:fixed;left:${startX}px;top:${startY}px;width:22px;height:22px;` +
    'margin:-11px 0 0 -11px;pointer-events:none;z-index:9999;will-change:transform,opacity;'
  el.innerHTML =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M12 2.2l2.75 5.88 6.45.82-4.74 4.46 1.22 6.39L12 16.62l-5.68 3.13 1.22-6.39-4.74-4.46 6.45-.82L12 2.2z" ' +
    'fill="#F4BF3A" stroke="#C78A12" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M12 5.4l1.45 3.1 3.4.43-2.5 2.35.64 3.36L12 13l-2.99 1.64.64-3.36-2.5-2.35 3.4-.43L12 5.4z" ' +
    'fill="#FFF2B8" opacity="0.72"/>' +
    '</svg>'
  document.body.appendChild(el)

  const rand = (min: number, max: number) => min + Math.random() * (max - min)
  const duration = Math.round(rand(660, 780))
  const maxX = rand(62, 88)
  const maxY = rand(36, 50)
  const logK = rand(3.5, 11.0)
  const logDenom = Math.log(1 + logK)
  const xPow = rand(0.78, 0.94)
  const maxRot = rand(18, 34)
  const t0 = performance.now()

  const tick = (now: number) => {
    const t = Math.min(1, (now - t0) / duration)
    const dx = maxX * Math.pow(t, xPow)
    const dy = -maxY * (Math.log(1 + logK * t) / logDenom)
    const scale = t < 0.2 ? 0.65 + (t / 0.2) * 0.45 : 1.1 - ((t - 0.2) / 0.8) * 0.54
    const rot = maxRot * t
    const opacity = t < 0.12 ? t / 0.12 : t < 0.56 ? 1 : Math.max(0, 1 - (t - 0.56) / 0.44)
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`
    el.style.opacity = opacity.toFixed(3)
    if (t < 1) requestAnimationFrame(tick)
    else el.remove()
  }
  requestAnimationFrame(tick)
  return true
}
