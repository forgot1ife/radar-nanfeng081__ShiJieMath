import {Check,X} from 'lucide-react'
import {storage} from './storage'
import {QuestionArt,Citation,Enlarge} from './Visual'
import {useState} from 'react'
import {Text} from './ui'
import {BasicVisual,Table} from './BasicVisual'
import {foundations} from './foundations'
import {units} from './units'
import {bands} from './Focus'
import './foundation.css'
import {ReadPrompt} from './ReadPrompt'
import {QuickDiagnosis} from './QuickDiagnosis'
import {PaperCheck} from './PaperCheck'
import {Recall,hasRecall} from './Recall'
import {ExamWalkthrough} from './ExamWalkthrough'
import {MascotCard,personas,pickPersona} from './Mascot'
import {SlidingTabs} from './SlidingTabs'
import {hasCourseThumb} from './CourseThumb'
import {spawnCompletionStar,triggerHaptic} from './motion'

const day=86400000
const steps=['理解','原理','真题','自测']
type RecordStep={step?:number;due?:number;first?:boolean;recovered?:boolean;round?:number;recent?:boolean}
const cache:Record<string,RecordStep>={}
export function progress(id:string):RecordStep{
 if(cache[id])return cache[id]
 try{return JSON.parse(storage.getItem('base-v1-'+id)||'{}')||{}}catch{return {}}
}
export function due(id:string){const r=progress(id);return !!r.due&&r.due<=Date.now()}
export function badge(id:string){
 const r=progress(id)
 return due(id)?'到期 · 再做一次':r.due?r.recovered?'复习答对 · 一周后再看':r.recent===false?'需要巩固 · 一天后再试':r.first?'首次答对 · 明天再试':'需要巩固 · 明天再试':steps[r.step??-1]?'上次读到 · '+steps[r.step!]:''
}
export const title=(id:string)=>foundations[id]?.name||units[id]?.name||({sets:'交集与并集',quad:'二次函数图像',ellipse:'椭圆的两个焦点',normal:'线面垂直判定',practice:'指数换元 · 独立迁移',angle:'二面角 · 为什么要作两条垂线'} as Record<string,string>)[id]
export function Foundation({id,link,exit}:{id:string;link:(id:string)=>void;exit:()=>void}){
 const f=foundations[id]
 const [repeat]=useState(()=>due(id)),[round]=useState(()=>progress(id).round??0)
 const [reviewed,showResult]=useState(false)
 const [order]=useState(()=>{const a=f.options.map((_,idx)=>idx)
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a})
 const [step,change]=useState(()=>due(id)?3:progress(id).step??0)
 const [dir,setDir]=useState<''|'next'|'prev'>('')
 const [hint,reveal]=useState(0),[choice,answer]=useState(-1),[lost,warn]=useState(false)
 const save=(patch:RecordStep)=>{
 const r=cache[id]={...progress(id),...patch}
 try{storage.setItem('base-v1-'+id,JSON.stringify(r))}catch{warn(true)}
 }
 const go=(i:number)=>{setDir(i>=step?'next':'prev');change(i);save({step:i});window.scrollTo(0,0)}
 const select=(j:number)=>{
 const ok=f.correct===j,r=progress(id)
 if(ok)triggerHaptic('correct')
 if(choice===-1&&(!r.due||due(id)))save({step:3,first:r.first??ok,recovered:!!r.due&&ok,due:Date.now()+(r.due&&ok?7:1)*day})
 answer(j)
 }
 return <article className="leaf focus basic">
 <div className="lesson-hero-bar" data-lesson-hero="true"><h1>{f.name}</h1><small>{bands[f.stage]} 分　·　{f.book} · <span className="exam-ref">{f.exam}</span></small></div><Citation source={f.source}/>
 <SlidingTabs className="pathway" ariaLabel="课程步骤" activeIndex={step} onSelect={go} items={steps.map(s=>({key:s,label:s}))} pillRadius={8} cols={4}/>
 {lost&&<small>浏览器禁止保存，关闭页面后进度可能丢失。</small>}
 <div key={step} className={'step-pane'+(dir?' step-pane-'+dir:'')}>
 {step===0&&<><MascotCard id={id} stage={f.stage} size="chibi" mood="idle" richText={f.intro}/><div className="hero-model-box" data-hero-model={hasCourseThumb(id)?'true':undefined}><Enlarge><BasicVisual id={id}/></Enlarge></div></>}
 {step===1&&<><h2>为什么这样做？</h2><MascotCard id={id} stage={f.stage} size="chibi" mood="think" richText={f.why}/><div className="explain"><Text text={f.rule}/></div>
 <details><summary>带着这一步，再试一次</summary><Enlarge><BasicVisual id={id}/></Enlarge></details></>}
 {step===2&&<><small>按原题拆步，先自己想一步，再随时展开下方可视化原题讲解（不用翻试卷）。</small><p><Text text={f.ask}/></p>{id==='dataTable'&&<Table plain/>}<ReadPrompt id={id}/>
 {hint>0&&<MascotCard id={id} stage={f.stage} size="chibi" mood="think">
  {f.hints.slice(0,hint).map((x,k)=><p key={x} className="clue">{k===0&&<b>{personas[pickPersona(id,f.stage)].hintLead}</b>}<Text text={x}/></p>)}
 </MascotCard>}
 <PaperCheck id={id} link={link}/>{hint<f.hints.length&&<button className="reveal" onClick={()=>reveal(hint+1)}>只看一步提示　{hint}/{f.hints.length}</button>}
 <ExamWalkthrough id={id} exam={f.exam} ask={f.ask} steps={f.hints} result={f.result} visual={id==='dataTable'?<Table/>:<BasicVisual id={id}/>}/></>}
 {step===3&&repeat&&hasRecall(id)&&<><Recall id={id} round={round} record={ok=>{if(reviewed)return;save({step:3,round:round+1,recent:ok,recovered:ok,due:Date.now()+day*(ok?7:1)});showResult(true)}}/>{reviewed&&<small>{badge(id)}</small>}</>}
 {step===3&&(!repeat||!hasRecall(id))&&<><small>独立小测 · 改换条件，先写结果再选。只记录本轮第一次作答。</small><p><Text text={f.test}/></p>
 <Citation source={f.questionSource}/><QuestionArt figures={f.figures} answered={choice>=0} wrong={choice>=0&&choice!==f.correct}/>
 <div className="choices">{order.map(j=><button key={j} className={choice===j&&j!==f.correct?'is-wrong':undefined} disabled={choice===f.correct&&choice!==j} aria-pressed={choice===j} onClick={()=>select(j)}><Text text={f.options[j]}/>{choice===j&&(j===f.correct?<Check className="answer-ok" size={16} aria-label="正确"/>:<X className="answer-no" size={16} aria-label="错误"/>)}</button>)}</div>
 {choice>=0&&<><Citation source={f.solutionSource}/><MascotCard id={id} stage={f.stage} size="chibi" mood={choice===f.correct?'happy':'sad'} asStatus prefix={choice===f.correct?'这次答对了。':'再检查一下。'} richText={f.feedback[choice]}/><small>{badge(id)}。答对一道题还需要隔天复查。</small></>}
 {choice===f.correct&&hasRecall(id)&&<details><summary>不用选项，换数再算一次</summary><Recall id={id} round={round+2}/></details>}
 {choice>=0&&choice!==f.correct&&<QuickDiagnosis id={id} link={link}/>}
 {choice>=0&&choice!==f.correct&&<button className="jump" onClick={()=>go(1)}>回到这一步的原理</button>}
 </>}
 </div>
 <div className="turns"><button disabled={!step} onClick={()=>go(step-1)}>上一步</button><button onClick={e=>{if(step===1)spawnCompletionStar(e.currentTarget,id);if(step===3)exit();else go(step+1)}}>{['看原理','试做真题','独立做一次','回到目录'][step]}</button></div>
 {f.back&&<button className="jump" onClick={()=>link(f.back)}>← 先补　{title(f.back)}</button>}
 {f.next&&title(f.next)&&<button className="jump branch" onClick={()=>link(f.next)}>接着学　{title(f.next)} →</button>}
 </article>
}
