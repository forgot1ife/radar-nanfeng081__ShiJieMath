import {aliases,hotKeys,firstQuestions,groups,paths,mods,formatCatalogExamTag} from './catalogData'
import {BackupPanel} from './BackupPanel'
import {CatalogPicker} from './CatalogPicker'
import {CoverStairs} from './CoverStairs'
import {NormalChapter} from './NormalChapter'
import {storage} from './storage'
import {useEffect,useRef,useState} from 'react'
import {ChevronRight,ArrowLeft,BookOpen,Search,Sparkles,PauseCircle} from 'lucide-react'
import {BasicCourse} from './BasicCourse'
import {CourseThumb} from './CourseThumb'
import {courses as basicCourses} from './content'
import type {Progress as BasicProgress} from './courseProgress'
import {
 getHapticEnabled,getMotionEnabled,getThumbMotionEnabled,isHapticSupported,isStarAwarded,
 runContainerTransform,setHapticEnabled,setMotionEnabled,setThumbMotionEnabled,spawnCompletionStar,syncMotionPreference,
} from './motion'
import {sample} from './sample'
import apache from '../research/reuse/gaoshu/LICENSE?raw'
import mit from '../research/reuse/math-viz-demos/LICENSE?raw'
import three from '../node_modules/three/LICENSE?raw'
import './trial.css'
import './lesson-ui.css'
import {Focus,bands as titles} from './Focus'
import {units} from './units'
import {Foundation,badge,due,progress as foundationProgress,title} from './Foundation'
import {foundations} from './foundations'
import {ExamWalkthrough} from './ExamWalkthrough'
import {Live,type Model} from './Live'
import {Enlarge} from './Visual'
import {stageHints} from './mascotConfig'
import {MascotCard} from './Mascot'
import {SlidingTabs} from './SlidingTabs'

type Link={id:string;title:string;tip:string;status:string;url:string}
const basicIds=new Set(basicCourses.map(c=>c.id))

export function Trial({list,basic,Mark}:{list:Link[];basic?:BasicProgress;Mark:()=>React.JSX.Element}){
 const [basicState,setBasicState]=useState<BasicProgress>(()=>basic||{course:basicCourses[0].id,steps:{},work:{}})
 const [at,select]=useState(()=>{try{const n=Number(storage.getItem('trial-stage'))||0;return Math.min(Math.max(0,n),groups.length-1)}catch{return 0}})
 const [active,open]=useState('')
 const [query,setQuery]=useState('')
 const [filter,apply]=useState(0)
 const [pathIndex,setPath]=useState(()=>{try{return Number(storage.getItem('lesson-path-'+at)??-1)}catch{return -1}})
 useEffect(()=>{try{storage.setItem('lesson-path-'+at,String(pathIndex))}catch{}},[at,pathIndex])
 const path=paths[at]?.[pathIndex]
 const shown:[string,string[]][]=path?[[path[0],path[2]]]:groups[at]
 const submenu=path?.[2].indexOf(active)??-1
 const [last,remember]=useState(()=>{try{return storage.getItem('foundation-last')||''}catch{return ''}})
 const current=groups[at].flatMap(([,ids])=>ids)
 const pick=path?(path[2].includes(last)?last:path[2][0]):current.includes(last)?last:['dataTable','parallel','cosine','area','speed'][at]
 const matches=(id:string)=>!filter||(filter===1?firstQuestions.includes(id):due(id))
 const count=current.filter(due).length
 const [motionOn,setMotionOn]=useState(()=>getMotionEnabled())
 const [thumbMotionOn,setThumbMotionOn]=useState(()=>getThumbMotionEnabled())
 const hapticSupported=isHapticSupported()
 const [hapticOn,setHapticOn]=useState(()=>getHapticEnabled())
 const scrollYRef=useRef(0)
 const originRef=useRef<{kind:'cover'|'card';id:string}>({kind:'cover',id:''})
 useEffect(()=>{
  syncMotionPreference()
 },[])
 const toggleHaptic=(v:boolean)=>{setHapticEnabled(v);setHapticOn(v)}
 const isItemCompleted=(id:string):boolean=>{
  if(basicIds.has(id)){
   const c=basicCourses.find(x=>x.id===id)
   return !!c&&c.steps.filter(s=>basicState.work[c.id+'/'+s.id]?.done).length===c.steps.length
  }
  if(foundations[id]){const r=foundationProgress(id);return !!r.due||(r.step??0)>=3}
  if(id==='normal'){try{return Number(storage.getItem('normal-step'))>=10}catch{return false}}
  if(mods[id])return isStarAwarded(id)
  if(units[id]){try{return Number(storage.getItem('level-progress-'+id))>=units[id].steps.length}catch{return false}}
  const old=list.find(l=>l.id===id)
  return old?.status==='已完成'||old?.status==='已答对'
 }
 const bandCompleted=current.filter(isItemCompleted).length
 const bandLitSteps=bandCompleted<=0?0:Math.max(1,Math.min(5,Math.round((bandCompleted/Math.max(1,current.length))*5)))
 const bandAllDone=current.length>0&&bandCompleted>=current.length
 const choose=(n:number,id='')=>{if(at!==n){apply(0);setPath(-1)}
  select(n);open(id);if(id)remember(id);try{if(id)storage.setItem('foundation-last',id);storage.setItem('trial-stage',String(n))}catch{}window.scrollTo({top:0,behavior:'instant' as ScrollBehavior})}
 const openWithTransition=(n:number,id:string,sourceEl?:HTMLElement|null,fromKind:'cover'|'card'='card')=>{
  if(active){originRef.current={kind:'card',id};choose(n,id);return}
  scrollYRef.current=window.scrollY;originRef.current={kind:fromKind,id}
  runContainerTransform({direction:'enter',lessonId:id,sourceEl,fromKind,commit:()=>{choose(n,id)}})
 }
 const backToCatalog=()=>{
  const origin=originRef.current,savedY=scrollYRef.current
  runContainerTransform({
   direction:'exit',lessonId:origin.id,fromKind:origin.kind,commit:()=>{open('')},
   afterCommit:()=>{
    window.scrollTo({top:savedY,behavior:'instant' as ScrollBehavior})
    return (origin.kind==='cover'?document.querySelector('.trial .cover'):document.querySelector(`[data-item="${origin.id}"]`)||document.querySelector('.trial .cover')) as HTMLElement|null
   }
  })
 }
 const m=mods[active]
 const link=(id:string,sourceEl?:HTMLElement|null,fromKind:'cover'|'card'='card')=>{
  const n=groups.findIndex(g=>g.some(([,ids])=>ids.includes(id)))
  if(n<0)return
  if(basicIds.has(id)){openWithTransition(n,id,sourceEl,fromKind);return}
  const old=list.find(l=>l.id===id)
  if(old){choose(n);location.href=old.url}else openWithTransition(n,id,sourceEl,fromKind)
 }
 const basicStatus=(id:string)=>{
  const c=basicCourses.find(x=>x.id===id)
  if(!c)return ''
  const done=c.steps.filter(s=>basicState.work[c.id+'/'+s.id]?.done).length
  return done===c.steps.length?'已完成':done>0?`${done} / ${c.steps.length} 步`:''
 }
 const qClean=query.trim().toLowerCase()
 const hits=qClean?groups.flatMap((secList,stage)=>secList.flatMap(([sec,ids])=>ids.map(id=>{
  const old=list.find(l=>l.id===id),t=mods[id],u=foundations[id]||units[id]
  const name=t?.[0]||old?.title||u?.name||sample.name,sub=t?.[1]||old?.tip||u?.aim||sample.exam
  const hay=[name,sub,sec,u?.exam||'',u?.book||'',aliases[id]||''].join(' ').toLowerCase()
  const ok=qClean.split(/\s+/).every(tok=>tok==='指数对数'?(hay.includes('指数')||hay.includes('对数')):hay.includes(tok))
  return ok?{id,stage,name,sub}:null
 }).filter(Boolean) as {id:string;stage:number;name:string;sub:string}[])):[]
 return <div className={active?'trial in-lesson':'trial'}><header><div className="top wrap"><div className="brand"><Mark/>拾阶数学</div>{active?<button type="button" data-back-to-catalog="true" onClick={backToCatalog}><ArrowLeft size={16}/>课程目录</button>:<div className="top-right-tools"><button type="button" className={'thumb-toggle-btn'+(thumbMotionOn?' is-on':'')} aria-pressed={thumbMotionOn} aria-label={thumbMotionOn?'小图动效，点击关闭':'小图动效，点击开启'} onClick={()=>{const v=!thumbMotionOn;setThumbMotionOn(v);setThumbMotionEnabled(v)}}>{thumbMotionOn?<Sparkles size={13}/>:<PauseCircle size={13}/>}<span>小图动效</span></button><small className="region-badge">全国Ⅰ卷·2027</small></div>}</div></header>
 <main>
 {basicIds.has(active)?<BasicCourse initial={{...basicState,course:active}} embedded onExit={backToCatalog} onProgress={setBasicState}/>:foundations[active]?<Foundation key={active} id={active} link={link} exit={backToCatalog}/>:active==='normal'?<NormalChapter link={link}/>:units[active]&&!m?<Focus key={active} id={active} link={link} lab={active==='area'?<Live id="area"/>:null}/>:m?<article className="leaf focus mod-leaf"><div className="mod-head" data-lesson-hero="true"><h1>{m[0]}</h1><small>{titles[at]} 分 · <span className="exam-ref">{m[2]}</span></small></div><div className="mod-body-reveal"><MascotCard id={active} stage={at} size="chibi" mood="idle" text={m[3]}/></div><div className="mod-stage"><Enlarge heading={m[1]}><Live id={active as Model}/></Enlarge></div><div className="mod-body-reveal"><ExamWalkthrough id={active} exam={m[2]} ask={m[3]} steps={[m[4]]} result="可结合上方互动图重新拖动验证每一步条件。" summaryText="回到高考 · 可视化原题讲解" onOpen={summaryEl=>spawnCompletionStar(summaryEl,active)}/>{active==='ellipse'&&<button className="jump branch" onClick={e=>link('focus26',e.currentTarget,'card')}>2026 首问 · 自己写方程 →</button>}{active==='wave'&&<button className="jump" onClick={e=>link('trig',e.currentTarget,'card')}>← 回看特殊角</button>}{active==='wave'&&<button className="jump branch" onClick={e=>link('even',e.currentTarget,'card')}>进阶 · 根据对称性找相位 →</button>}</div></article>:<>
 <h1 className="sr-only">拾阶数学 · 2027 新高考全国Ⅰ卷课程目录</h1>
 <div className="searchbox" role="search">
  <div className="s-row">
   <Search size={16} className="s-icon" aria-hidden="true"/>
   <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索知识点或真题，如：二次函数、椭圆、2025第15题" aria-label="搜索知识点"/>
   {query&&<button type="button" className="s-clear" aria-label="清空搜索" onClick={()=>setQuery('')}>×</button>}
  </div>
  <div className="s-chips" aria-label="常用搜索词">{hotKeys.map(k=><button key={k} type="button" onClick={()=>setQuery(k)}>{k}</button>)}</div>
  {qClean&&<div className="s-list">{hits.length?hits.slice(0,12).map(h=><button key={h.id} type="button" className="s-hit" onClick={e=>{setQuery('');link(h.id,e.currentTarget,'card')}}>
   <div><b>{h.name}</b><small>{h.sub}</small></div><span className="s-band">{titles[h.stage]} 分</span>
  </button>):<div className="s-empty">没找到匹配项，试试“函数”“二次函数”“一次函数”“数列”或年份题号</div>}</div>}
 </div>
 <button className="cover" data-lit-steps={bandLitSteps} onClick={e=>link(pick,e.currentTarget,'cover')}>
  <CoverStairs litSteps={bandLitSteps} allDone={bandAllDone}/>
  <div className="cover-main">
   <small><BookOpen size={14}/>{titles[at]} 分 · {pick===last?'上次学到':path?'本组第一课':'建议起点'}{bandCompleted>0&&` · 已学 ${bandCompleted}/${current.length}`}</small>
   <strong>{mods[pick]?.[0]||list.find(v=>v.id===pick)?.title||title(pick)}</strong>
   {at===0&&pick!==last&&!path&&<span className="cover-sub">2025 第 15 题首问 · 点表格找分母</span>}
  </div>
  <span className="cover-arrow" aria-hidden="true">
   <svg viewBox="0 0 32 24" width="28" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12H25M17.5 4.5L25.5 12L17.5 19.5" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
  </span>
 </button>
 <SlidingTabs className="bands" ariaLabel="选择学习阶段" activeIndex={at} onSelect={i=>choose(i)} items={titles.map(s=>({key:s,label:s}))} pillRadius={10}/>
 <MascotCard stage={at} size="compact" text={stageHints[at]}/>
 <div className="catalog-controls">
  <div className="catalog-controls-row">
   {paths[at]?.length>0&&<div className="routebox"><CatalogPicker value={pathIndex} options={[{value:-1,label:'按目标选课 · 每组 2～4 节'},...paths[at].map(([label],value)=>({value,label}))]} onChange={value=>{setPath(value);apply(0)}}/></div>}
   {at<4&&<div className="tools filters">{['全部','大题首问',...(at<2?['待复习 '+count]:[])].map((s,i)=><button key={s} aria-pressed={!path&&filter===i} onClick={()=>{apply(i);setPath(-1)}}>{s}</button>)}</div>}
  </div>
  {path&&<p className="note">{path[1]}</p>}
  {filter===2&&!count&&<p className="note">本段暂无到期自测。新课自测首次作答后，隔一天再来复习。</p>}
  {filter===1&&<p className="note">包含首问的准备步骤。进入同一道题的不同课时，分数只算一次。</p>}
 </div>
 {shown.map(([name,all])=>{const ids=all.filter(matches);return ids.length>0&&<section key={name} className="catalog-group"><h2>{name}</h2>{ids.map(id=>{
  const old=list.find(l=>l.id===id),t=mods[id],isBasic=basicIds.has(id),u=foundations[id]||units[id],st=isBasic?basicStatus(id):badge(id)
  const body=<><div className="course-meta"><b>{t?.[0]||old?.title||u?.name||sample.name}</b><small>{t?.[1]||old?.tip||u?.aim||'2025 年第 17 题首问 · 整题 15 分，首问未单列'}</small>{u&&<small className="examtag">{formatCatalogExamTag(u.exam)}</small>}{st&&<small className="saved">{st}</small>}</div><div className="course-right"><CourseThumb id={id}/><ChevronRight size={17}/></div></>
  return old&&!isBasic?<a key={id} data-item={id} href={old.url}>{body}</a>:<button key={id} data-item={id} onClick={e=>openWithTransition(at,id,e.currentTarget,'card')}>{body}</button>})}</section>})}
 <p className="note">选用 2024—2026 年真题。整题分值仅供参考，同一道题的分数不重复计算。阅读进度不代表掌握。建议始终用同一浏览器打开同一份文件。</p>
 <BackupPanel/>
 <details className="prefs-panel"><summary>{hapticSupported?'动效与触觉反馈设置':'动效设置'}</summary>
  <label><span>小图动效（目录缩略图微动）</span><input type="checkbox" checked={thumbMotionOn} onChange={e=>{const v=e.target.checked;setThumbMotionOn(v);setThumbMotionEnabled(v)}}/></label>
  <label><span>页面转场与完成星星动效</span><input type="checkbox" checked={motionOn} onChange={e=>{const v=e.target.checked;setMotionOn(v);setMotionEnabled(v);if(!v)setThumbMotionOn(false);else setThumbMotionOn(getThumbMotionEnabled())}}/></label>
  {hapticSupported&&<label><span>答对与完成时轻柔触觉反馈</span><input type="checkbox" checked={hapticOn} onChange={e=>toggleHaptic(e.target.checked)}/></label>}
  <small>{hapticSupported?'自动遵循系统“减弱动态效果”设置；不支持震动的设备会自动静默降级。':'自动遵循系统“减弱动态效果”设置；当前环境保持零权限运行，无需震动权限。'}</small>
 </details>
 <details><summary>模型来源与开源许可</summary><p>正弦定理、椭圆、割线和二面角取自 qzp001 的不变量动态模型实验室（gitcode.com/qzp001/gaoshu，8acf7a1，代码 Apache 2.0，文档 CC BY 4.0，creativecommons.org/licenses/by/4.0/）。正弦曲线来自一知未来 math-viz-demos（2c3a88d）。已调整手机排版、导航、说明和拖动轨迹。立体几何样章用 Three.js 投影。教学文字与教材例图对应，非教材原文。</p><pre>{apache+'\n'+mit+'\n'+three}</pre></details></>}
 {active&&path&&submenu>=0&&<div className="routebox routed"><small>{path[0]} · 第 {submenu+1} / {path[2].length} 节</small>
 {path[2][submenu+1]?<button className="jump" onClick={()=>link(path[2][submenu+1])}>本组下一节 · {mods[path[2][submenu+1]]?.[0]||title(path[2][submenu+1])} →</button>:<button className="jump" onClick={()=>choose(at)}>回到本组目录</button>}</div>}</main></div>
}
