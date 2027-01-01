import { useEffect, useRef, useState } from 'react'
import { getThumbMotionEnabled } from './motion'
import { hashPhaseOffset, subscribeClock, type ThumbRenderer } from './thumbs/shared'
import { band0Thumbs } from './thumbs/band0'
import { band1Thumbs } from './thumbs/band1'
import { band2Thumbs } from './thumbs/band2'
import { band3Thumbs } from './thumbs/band3'
import { band4Thumbs } from './thumbs/band4'

const liveRenderers: Record<string, ThumbRenderer> = {
  ...band0Thumbs,
  ...band1Thumbs,
  ...band2Thumbs,
  ...band3Thumbs,
  ...band4Thumbs,
}

liveRenderers.rate = liveRenderers.diff
liveRenderers.reverse = liveRenderers.diff
liveRenderers.derivMono = liveRenderers.diff
liveRenderers.sumDiff = liveRenderers.sequence
liveRenderers.seqSum = liveRenderers.ratio

export function hasCourseThumb(id: string): boolean {
  return !!liveRenderers[id]
}

function LiveThumb({ id, render }: { id: string; render: ThumbRenderer }) {
  const hostRef = useRef<HTMLSpanElement>(null)
  const phaseOffsetRef = useRef(hashPhaseOffset(id))
  const [sec, setSec] = useState(-1)
  const [visible, setVisible] = useState(false)
  const [motionOn, setMotionOn] = useState(() => getThumbMotionEnabled())

  useEffect(() => {
    const onPref = () => setMotionOn(getThumbMotionEnabled())
    window.addEventListener('shijie:motion-pref-changed', onPref)
    window.addEventListener('shijie:thumb-motion-pref-changed', onPref)
    return () => {
      window.removeEventListener('shijie:motion-pref-changed', onPref)
      window.removeEventListener('shijie:thumb-motion-pref-changed', onPref)
    }
  }, [])

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.1)
      },
      { threshold: [0, 0.1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || !motionOn) {
      setSec(-1)
      return
    }
    return subscribeClock((t) => setSec(t + phaseOffsetRef.current))
  }, [visible, motionOn])

  return (
    <span ref={hostRef} className={'course-thumb' + (visible && motionOn ? ' is-live' : '')} aria-hidden="true">
      <svg viewBox="0 0 88 66" width="88" height="66" fill="none" xmlns="http://www.w3.org/2000/svg">
        {render(visible && motionOn ? sec : -1)}
      </svg>
    </span>
  )
}

export function CourseThumb({ id }: { id: string }) {
  const live = liveRenderers[id]
  if (!live) return null
  return <LiveThumb id={id} render={live} />
}

/** 供共享元素转场使用的静态矢量首帧模型（防 iframe 加载瞬间白屏） */
export function CourseModelHero({ id }: { id: string }) {
  const live = liveRenderers[id]
  if (!live) return null
  return (
    <svg viewBox="0 0 88 66" className="course-hero-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {live(-1)}
    </svg>
  )
}
