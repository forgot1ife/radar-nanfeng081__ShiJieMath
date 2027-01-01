import {useEffect,useRef,useState} from 'react'
import {CourseModelHero,hasCourseThumb} from './CourseThumb'
export type Model='area'|'angle'|'wave'|'slope'|'ellipse'
const names:Record<Model,string>={area:'正弦定理',angle:'二面角',wave:'正弦曲线',slope:'割线与切线',ellipse:'椭圆'}
import ellipse from '../research/reuse/gaoshu/dist/m01-ellipse.html?raw'
import slope from '../research/reuse/gaoshu/dist/m04-derivative.html?raw'
import angle from '../research/reuse/gaoshu/dist/m16-dihedral.html?raw'
import wave from '../research/reuse/math-viz-demos/k12/math-cases/高中/C-G02-sinx/index.html?raw'
import law from '../research/reuse/gaoshu/dist/m18-sinelaw.html?raw'
const style='<style>:root{--bg:#fff;--card:#fff;--ink:#1a2e28;--ink-2:#3f534d;--muted:#526660;--faint:#526660;--line:#e5e8e1;--line-soft:#eff1eb;--brand:#156651;--brand-2:#124d3e;--brand-deep:#0f5240;--brand-soft:#e6f2ec;--brand-line:#b6d8c9;--teal:#156651;--teal-soft:#e6f2ec;--teal-line:#b6d8c9;--amber:#8a5210;--amber-soft:#fbf4e4}.nav,.phead,.tools,.walk,.layers,footer,h1,.sub,#btnCopy{display:none!important}html,body{width:100%!important;background:#fff!important;margin:0;padding:0;overflow:hidden}.wrap{width:100%!important;max-width:none!important;padding:4px!important}.grid,.layout{display:grid!important;grid-template-columns:1fr!important;gap:10px!important}.left,.panel,.stage-card{width:100%!important;min-width:0!important}.panel{padding:10px!important;border-radius:12px!important;box-shadow:none!important}.stage{height:300px!important;max-height:315px;width:100%!important}.stage-card{padding:4px!important;border-radius:12px!important;box-shadow:none!important}button{touch-action:manipulation;transition:transform 130ms cubic-bezier(.2,0,0,1),background 180ms}.panel button{min-height:44px}.panel button:active{transform:scale(.98)}input[type=range]{touch-action:pan-y;min-height:36px;accent-color:#156651!important}#scene{max-height:305px}#scene text{font-size:26px!important}</style>'
function embed(html:string,id:string){
 const hook='<script>let lastTap=null; document.addEventListener("pointerup",e=>{const b=e.target.closest("button");if(b&&e.pointerType==="touch"&&!b.disabled){lastTap=[b,performance.now()];b.click()}}); document.addEventListener("click",e=>{if(e.isTrusted&&e.detail&&lastTap&&e.target.closest("button")===lastTap[0]&&performance.now()-lastTap[1]<650){e.preventDefault();e.stopImmediatePropagation()}},true);new ResizeObserver(()=>parent.postMessage({name:"mathHeight",h:document.body.scrollHeight},"*")).observe(document.body);requestAnimationFrame(()=>requestAnimationFrame(()=>parent.postMessage({name:"mathReady"},"*")))</script>'
 return html.replace('</head>',style+'</head>').replace('</body>',hook+'</body>')
 .replace('只有垂直于棱的那两条射线，才量得出二面角。','按定义作两条垂直于棱的射线，就能稳定地量出二面角。')
 .replace('两条焦半径此消彼长','两段长度随动点改变')
 .replace('if (trace.length > 1){','if (th > 0){trace=Array.from({length:121},(_,j)=>({t:j*th/120,y:Math.sin(j*th/120)}));')
 .replace('S.seg(P, f1,', "if(g.state==='none'){S.dot(f1,4.5,'#D93B4A');S.dot(f2,4.5,'#D93B4A');return} S.seg(P, f1,")
 .replace("verdict: function (st, v) {",id==='ellipse'?"verdict: function (st, v) {document.getElementById('meter').hidden=st.c>st.a;if(st.c===0)return {html:'焦点重合时，每段距离都为 a，轨迹是圆。'};":"verdict: function (st, v) {")
 .replace('椭圆没消失，只是退化了。','这时不满足教材中椭圆的定义。')


  .replace("color: '#0E9384'","color: '#156651'")
  .replace("color: '#D93B4A'","color: '#a83228'")
  .replace("color: '#B8730A'","color: '#8a5210'")
  .replace("S.text(14, 38, '红虚线：随意连线，角会变', { size: 12, color: '#D93B4A' });","S.text(14, 38, '红虚线：随意连线，角会变', { size: 12, color: '#3f534d' });")
 .replace('data-invariant="1"','data-invariant="1" data-book="'+id+'"')
}
const pages:Record<string,string>={area:embed(law.replace('A: 52, B: 63, R: 2.0','A: 75, B: 60, R: 1.5').replace('if (m.onInput) m.onInput(st, c.key);','if (m.onInput) m.onInput(st, c.key);syncControls();'),'area'),angle:embed(angle,'angle'),slope:embed(slope,'slope'),ellipse:embed(ellipse,'ellipse'),wave:embed(wave,'wave')}
export function Live({id}:{id:Model}){
 const ref=useRef<HTMLIFrameElement>(null)
 const [h,size]=useState(900)
 const [ready,setReady]=useState(false)
 const isPilot=hasCourseThumb(id)
 useEffect(()=>{
  setReady(false)
  const timer=window.setTimeout(()=>setReady(true),360)
  const fn=(e:MessageEvent)=>{
   if(e.source!==ref.current?.contentWindow)return
   if(e.data?.name==='mathHeight'&&Number.isFinite(e.data.h))size(Math.min(3000,e.data.h+8))
   if(e.data?.name==='mathReady')setReady(true)
  }
  window.addEventListener('message',fn)
  return ()=>{window.clearTimeout(timer);window.removeEventListener('message',fn)}
 },[id])
 return <div className={'live-stage-wrap'+(isPilot?' is-hero-pilot':'')+(ready?' is-ready':'')}>
  {isPilot&&<div className="live-hero-preview" data-hero-model="true" aria-hidden="true"><CourseModelHero id={id}/></div>}
  <iframe ref={ref} title={names[id]} sandbox="allow-scripts" style={{height:h}} srcDoc={pages[id]}/>
 </div>
}
