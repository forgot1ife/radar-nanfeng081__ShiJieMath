import { storage } from '../storage'

const MOTION_KEY = 'shijie-motion-pref'
const THUMB_MOTION_KEY = 'shijie-thumb-motion-pref'
const HAPTIC_KEY = 'shijie-haptic-pref'
const STAR_KEY = 'shijie-star-awarded-v1'

export function getMotionEnabled(): boolean {
  try {
    const v = storage.getItem(MOTION_KEY)
    if (v === 'off') return false
    if (v === 'on') return true
  } catch {}
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function setMotionEnabled(enabled: boolean) {
  try {
    storage.setItem(MOTION_KEY, enabled ? 'on' : 'off')
  } catch {}
  document.documentElement.dataset.reducedMotion = enabled ? 'false' : 'true'
  window.dispatchEvent(new CustomEvent('shijie:motion-pref-changed', { detail: { enabled } }))
}

/** 仅控制目录缩略图 15fps 装饰微动，不影响转场、金星与教学互动模型 */
export function getThumbMotionEnabled(): boolean {
  if (!getMotionEnabled()) return false
  try {
    const v = storage.getItem(THUMB_MOTION_KEY)
    if (v === 'off') return false
    if (v === 'on') return true
  } catch {}
  return true
}

export function setThumbMotionEnabled(enabled: boolean) {
  try {
    storage.setItem(THUMB_MOTION_KEY, enabled ? 'on' : 'off')
  } catch {}
  window.dispatchEvent(new CustomEvent('shijie:thumb-motion-pref-changed', { detail: { enabled } }))
}

export function isHapticSupported(): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return false
  const ua = navigator.userAgent || ''
  if (ua.includes('ShiJieOffline') || (typeof location !== 'undefined' && location.href.startsWith('file:///android_asset/'))) {
    return false
  }
  return true
}

export function getHapticEnabled(): boolean {
  if (!isHapticSupported()) return false
  try {
    return storage.getItem(HAPTIC_KEY) !== 'off'
  } catch {
    return true
  }
}

export function setHapticEnabled(enabled: boolean) {
  try {
    storage.setItem(HAPTIC_KEY, enabled ? 'on' : 'off')
  } catch {}
}

export function syncMotionPreference() {
  try {
    const v = storage.getItem(MOTION_KEY)
    if (v === 'off') document.documentElement.dataset.reducedMotion = 'true'
    else if (v === 'on') document.documentElement.dataset.reducedMotion = 'false'
  } catch {}
}

export function triggerHaptic(kind: 'complete' | 'correct') {
  if (!isHapticSupported() || !getHapticEnabled()) return
  try {
    navigator.vibrate(kind === 'complete' ? 16 : 8)
  } catch {}
}

export function readAwarded(): Record<string, true> {
  try {
    return JSON.parse(storage.getItem(STAR_KEY) || '{}') || {}
  } catch {
    return {}
  }
}

export function markAwarded(lessonId: string) {
  if (!lessonId) return
  const awarded = readAwarded()
  awarded[lessonId] = true
  try {
    storage.setItem(STAR_KEY, JSON.stringify(awarded))
  } catch {}
}

export function isStarAwarded(lessonId: string): boolean {
  if (!lessonId) return false
  return !!readAwarded()[lessonId]
}
