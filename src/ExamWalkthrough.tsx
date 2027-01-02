import {Enlarge} from './Visual'
import {useRef,useState,type ReactNode} from 'react'
import {Text} from './ui'
import {MascotCard} from './Mascot'
import {examCards} from './examCards'

export function ExamWalkthrough({
 id,
 exam,
 ask,
 steps,
 result,
 visual,
 summaryText='展开可视化原题讲解与解析',
 onOpen
}:{
 id:string
 exam:string
 ask:string
 steps:string[]
 result:string
 visual?:ReactNode
 summaryText?:string
 onOpen?:(summaryEl:HTMLElement|null)=>void
}){
 const meta=examCards[id]
 const summaryRef=useRef<HTMLElement>(null)
 const [cur,setCur]=useState(0)
 const [showAll,setAll]=useState(false)
 const [showFig,setFig]=useState(false)
 const total=steps.length
 const single=total<=1
 const tagList=meta?.tags&&<div className="wt-tags">{meta.tags.map((t,i)=><span key={i} className={single||i<=cur||showAll?'wt-tag on':'wt-tag'}>{t}</span>)}</div>
 return <details className="walkthrough" onToggle={e=>{if(e.currentTarget.open)onOpen?.(summaryRef.current)}}>
  <summary ref={summaryRef}>{summaryText}</summary>
  <div className="wt-body">
   {single&&tagList?<MascotCard id={id} size="chibi" mood="think">{tagList}</MascotCard>:<MascotCard id={id} size="chibi" mood="think" richText={meta?.tags?.[Math.min(cur,(meta.tags.length||1)-1)]?`这一步重点看：${meta.tags[Math.min(cur,meta.tags.length-1)]}`:steps[cur]||ask}/>}
   <div className="wt-card">
    <div className="wt-head"><small>{exam}</small></div>
    <p className="wt-stem"><Text text={meta?.full||ask}/></p>
    {!single&&tagList}
   </div>
   {meta?.diagram&&<div className="wt-diagram">{meta.diagram(showAll?Math.max(0,total-1):cur)}</div>}
   {visual&&<div className="wt-figwrap">
    <button type="button" className="wt-figbtn" aria-pressed={showFig} onClick={()=>setFig(v=>!v)}>
     {showFig?'收起互动图示':'结合互动图示看原题'}
    </button>
    {showFig&&<div className="wt-figbox"><Enlarge>{visual}</Enlarge></div>}
   </div>}
   {total>0&&<div className="wt-steps">
    {!single&&<div className="wt-bar">
     <span>{showAll?`全部 ${total} 步解析`:`第 ${cur+1} / ${total} 步`}</span>
     <div className="wt-nav">
      {!showAll&&<button type="button" disabled={cur===0} onClick={()=>setCur(c=>Math.max(0,c-1))}>上一步</button>}
      {!showAll&&<button type="button" disabled={cur>=total-1} onClick={()=>setCur(c=>Math.min(total-1,c+1))}>下一步</button>}
      <button type="button" onClick={()=>setAll(v=>!v)}>{showAll?'逐条看':'展开全部'}</button>
     </div>
    </div>}
    {(showAll?steps:steps.slice(0,cur+1)).map((s,idx)=><div key={idx} className={!showAll&&idx===cur?'wt-step active':'wt-step'}>
     {!single&&<b>第 {idx+1} 步</b>}<p><Text text={s}/></p>
    </div>)}
   </div>}
   <div className="explain wt-ans"><b>最终结论与核对：</b><Text text={result}/></div>
  </div>
 </details>
}
