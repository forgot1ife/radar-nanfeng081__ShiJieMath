import {useLayoutEffect,useRef,type KeyboardEvent,type ReactNode} from 'react'

export type SlidingTabItem={key:string;label:ReactNode}

function isReducedMotion(){
 if(typeof window==='undefined')return true
 if(document.documentElement.dataset.reducedMotion==='true')return true
 return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false
}

/* Zero-dependency GPU-composited sliding capsule pill.
 * Uses dual-layer clip-path: inset() (inspired by iOS segmented control & Emil Kowalski RECIPES.md, MIT)
 * so the capsule stays constant-width across long multi-tab jumps (no overly-long green bar)
 * and text inside the capsule is always crisp white while text outside stays crisp dark ink.
 * Measures pre-transform offsetLeft/offsetWidth so active press scaling can never skew targets.
 */
export function SlidingTabs({
 items,
 activeIndex,
 onSelect,
 className,
 ariaLabel,
 pillRadius=10,
 cols,
}:{
 items:SlidingTabItem[]
 activeIndex:number
 onSelect:(index:number)=>void
 className:string
 ariaLabel?:string
 pillRadius?:number
 cols?:number
}){
 const trackRef=useRef<HTMLDivElement>(null)
 const overlayRef=useRef<HTMLDivElement>(null)
 const btnRefs=useRef<(HTMLButtonElement|null)[]>([])
 const activeRef=useRef<number>(activeIndex)
 const prevIndexRef=useRef<number>(activeIndex)
 const prevLeftRef=useRef<number>(-1)
 const mountedRef=useRef<boolean>(false)
 const lastWidthRef=useRef<number>(0)

 activeRef.current=activeIndex

 const placePill=(idx:number,animate:boolean)=>{
  const track=trackRef.current,overlay=overlayRef.current,btn=btnRefs.current[idx]
  if(!track||!overlay||!btn)return
  const tw=track.clientWidth,th=track.clientHeight
  const bw=btn.offsetWidth,bh=btn.offsetHeight
  if(tw<=0||bw<=0)return
  const top=Math.max(0,Math.round(btn.offsetTop*10)/10)
  const bottom=Math.max(0,Math.round((th-btn.offsetTop-bh)*10)/10)
  const left=Math.max(0,Math.round(btn.offsetLeft*10)/10)
  const right=Math.max(0,Math.round((tw-btn.offsetLeft-bw)*10)/10)
  if(!animate||isReducedMotion()){
   overlay.style.transition='none'
  }else{
   // Distance-calibrated spring overshoot: constant ~5-8px overshoot & settle regardless of 1-tab or 4-tab jump,
   // while keeping single-tab width constant (no stretched green bar).
   const dist=prevLeftRef.current>=0?Math.abs(left-prevLeftRef.current):bw
   const curve=dist<=90
    ?'310ms cubic-bezier(0.34, 1.45, 0.64, 1)'
    :dist<=185
     ?'330ms cubic-bezier(0.34, 1.32, 0.64, 1)'
     :'360ms cubic-bezier(0.34, 1.22, 0.64, 1)'
   overlay.style.transition=`clip-path ${curve}`
  }
  overlay.style.clipPath=`inset(${top}px ${right}px ${bottom}px ${left}px round ${pillRadius}px)`
  overlay.style.opacity='1'
  prevLeftRef.current=left
 }

 useLayoutEffect(()=>{
  const changed=activeIndex!==prevIndexRef.current
  placePill(activeIndex,mountedRef.current&&changed)
  mountedRef.current=true
  prevIndexRef.current=activeIndex
 },[activeIndex,items.length,pillRadius])

 useLayoutEffect(()=>{
  const track=trackRef.current
  if(!track||typeof ResizeObserver==='undefined')return
  lastWidthRef.current=track.clientWidth
  const ro=new ResizeObserver(()=>{
   const w=track.clientWidth
   if(Math.abs(w-lastWidthRef.current)>0.5){
    lastWidthRef.current=w
    placePill(activeRef.current,false)
   }
  })
  ro.observe(track)
  return ()=>ro.disconnect()
 },[pillRadius])

 const onKeyDown=(e:KeyboardEvent<HTMLDivElement>)=>{
  const n=items.length
  if(n<=1)return
  let next=-1
  if(e.key==='ArrowRight')next=(activeIndex+1)%n
  else if(e.key==='ArrowLeft')next=(activeIndex-1+n)%n
  else if(e.key==='Home')next=0
  else if(e.key==='End')next=n-1
  if(next>=0&&next!==activeIndex){
   e.preventDefault()
   onSelect(next)
   btnRefs.current[next]?.focus()
  }
 }

 return <div ref={trackRef} className={`${className} has-sliding-pill`} style={cols?{gridTemplateColumns:`repeat(${cols}, minmax(0, 1fr))`}:undefined} role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
  {items.map((item,i)=>(
   <button
    key={item.key}
    ref={el=>{btnRefs.current[i]=el}}
    type="button"
    role="tab"
    aria-selected={activeIndex===i}
    tabIndex={activeIndex===i?0:-1}
    onClick={()=>onSelect(i)}
   >
    {item.label}
   </button>
  ))}
  <div ref={overlayRef} className="sliding-pill-overlay" aria-hidden="true">
   {items.map(item=>(
    <span key={item.key} className="sliding-pill-label">{item.label}</span>
   ))}
  </div>
 </div>
}
