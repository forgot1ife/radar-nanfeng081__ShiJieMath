import {useEffect,useRef,useState} from 'react'
export type Model='area'|'angle'|'wave'|'slope'|'ellipse'
const names:Record<Model,string>={area:'正弦定理',angle:'二面角',wave:'正弦曲线',slope:'割线与切线',ellipse:'椭圆'}
import liveUnified from './live-unified.css?raw'
import ellipse from '../research/reuse/gaoshu/dist/m01-ellipse.html?raw'
import slope from '../research/reuse/gaoshu/dist/m04-derivative.html?raw'
import angle from '../research/reuse/gaoshu/dist/m16-dihedral.html?raw'
import wave from '../research/reuse/math-viz-demos/k12/math-cases/高中/C-G02-sinx/index.html?raw'
import law from '../research/reuse/gaoshu/dist/m18-sinelaw.html?raw'

const style=`<style>:root{--bg:#fff;--card:#fff;--ink:#1a2e28;--ink-2:#3f534d;--muted:#526660;--faint:#526660;--line:#e5e8e1;--line-soft:#eff1eb;--brand:#156651;--brand-2:#124d3e;--brand-deep:#0f5240;--brand-soft:#e6f2ec;--brand-line:#b6d8c9;--teal:#156651;--teal-soft:#e6f2ec;--teal-line:#b6d8c9;--amber:#8a5210;--amber-soft:#fbf4e4}.nav,.phead,.tools,.walk,.layers,footer,h1,.sub,#btnCopy{display:none!important}html,body,.wrap,.stage,.stage-card,canvas,#scene {
  background:#f3f6f2!important; margin:0!important; padding:0!important;
  border:0!important; box-shadow:none!important; width:100%!important; max-width:none!important;
}
html,body { overflow:hidden; }
.grid,.layout {display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:8px!important}
.left,.panel,.stage-card {width:100%!important;min-width:0!important}
.stage {height:300px!important;border-radius:12px!important}
.layout .stage {height:auto!important}
#scene {display:block;max-height:305px;margin:auto!important}
#scene text {font-size:26px!important}
.panel,.box {padding:8px!important;border-radius:12px!important;box-shadow:none!important}
.layout .panel {padding:0!important;gap:8px!important}
.panel button {min-height:44px;background-image:none!important}
.panel button.pri,.panel .btn-primary {background-color:#156651!important}
button {touch-action:manipulation}
input[type=range]{touch-action:pan-y;min-height:44px;accent-color:#156651!important}
</style>`

const modesPillScript=`<script>(function(){let reduced=false;window.addEventListener("message",function(e){if(e.data&&e.data.name==="shijieMotion"){reduced=!!e.data.reduced;document.documentElement.dataset.reducedMotion=reduced?"true":"false"}});function isRM(){return reduced||document.documentElement.dataset.reducedMotion==="true"||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function init(){const bar=document.querySelector(".panel .modes");if(!bar||bar.querySelector(".sliding-pill-overlay"))return;bar.classList.add("has-sliding-pill");bar.setAttribute("role","tablist");const btns=Array.from(bar.querySelectorAll("button"));const overlay=document.createElement("div");overlay.className="sliding-pill-overlay";overlay.setAttribute("aria-hidden","true");btns.forEach(function(b){b.setAttribute("role","tab");const sp=document.createElement("span");sp.className="sliding-pill-label";sp.textContent=b.textContent;overlay.appendChild(sp)});bar.appendChild(overlay);bar.addEventListener("keydown",function(e){if(btns.length<=1)return;const cur=Math.max(0,btns.findIndex(b=>b.classList.contains("on")));let next=-1;if(e.key==="ArrowRight")next=(cur+1)%btns.length;else if(e.key==="ArrowLeft")next=(cur-1+btns.length)%btns.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=btns.length-1;if(next>=0&&next!==cur){e.preventDefault();btns[next].click();btns[next].focus()}});let prev=-1;let prevLeft=-1;let mounted=false;let lastW=bar.clientWidth;function place(idx,animate){const b=btns[idx];if(!b)return;const tw=bar.clientWidth,th=bar.clientHeight,bw=b.offsetWidth,bh=b.offsetHeight;if(tw<=0||bw<=0)return;const top=Math.max(0,Math.round(b.offsetTop*10)/10);const bottom=Math.max(0,Math.round((th-b.offsetTop-bh)*10)/10);const left=Math.max(0,Math.round(b.offsetLeft*10)/10);const right=Math.max(0,Math.round((tw-b.offsetLeft-bw)*10)/10);const dist=prevLeft>=0?Math.abs(left-prevLeft):bw;const curve=dist<=90?"310ms cubic-bezier(0.34,1.45,0.64,1)":dist<=185?"330ms cubic-bezier(0.34,1.32,0.64,1)":"360ms cubic-bezier(0.34,1.22,0.64,1)";overlay.style.transition=(!animate||isRM())?"none":"clip-path "+curve;overlay.style.clipPath="inset("+top+"px "+right+"px "+bottom+"px "+left+"px round 8px)";overlay.style.opacity="1";prevLeft=left}function sync(){const idx=btns.findIndex(b=>b.classList.contains("on"));if(idx<0)return;btns.forEach(function(b,i){b.setAttribute("aria-selected",i===idx?"true":"false");b.tabIndex=i===idx?0:-1});if(mounted&&idx===prev)return;place(idx,mounted);mounted=true;prev=idx}sync();const mo=new MutationObserver(sync);btns.forEach(b=>mo.observe(b,{attributes:true,attributeFilter:["class"]}));if(typeof ResizeObserver!=="undefined"){new ResizeObserver(function(){const w=bar.clientWidth;if(Math.abs(w-lastW)>0.5){lastW=w;if(prev>=0)place(prev,false)}}).observe(bar)}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",init)}else{init()}})()</script>`

function embed(html:string,id:string){
 const hook='<script>let lastTap=null; document.addEventListener("pointerup",e=>{const b=e.target.closest("button");if(b&&e.pointerType==="touch"&&!b.disabled){lastTap=[b,performance.now()];b.click()}}); document.addEventListener("click",e=>{if(e.isTrusted&&e.detail&&lastTap&&e.target.closest("button")===lastTap[0]&&performance.now()-lastTap[1]<650){e.preventDefault();e.stopImmediatePropagation()}},true);new ResizeObserver(()=>parent.postMessage({name:"mathHeight",h:document.body.scrollHeight},"*")).observe(document.body);requestAnimationFrame(()=>requestAnimationFrame(()=>parent.postMessage({name:"mathReady"},"*")))</script>'
 if (id === 'wave') html = html.replace('viewBox="0 0 1000 720"', 'viewBox="-56 0 1120 720"')
 const extraStyle=id==='wave'?'':'<style>'+liveUnified+'</style>'
 const extraScript=id==='wave'?'':modesPillScript
 return html.replace(/Stage\.prototype\.grid = function \(step\) \{[^]*?\n  \};/, 'Stage.prototype.grid = function () { return this; };')
 .replace('</head>',style+extraStyle+'</head>').replace('</body>',hook+extraScript+'</body>')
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
const pages:Record<string,string>={
 area:embed(law.replace('A: 52, B: 63, R: 2.0','A: 75, B: 60, R: 1.5').replace('if (m.onInput) m.onInput(st, c.key);','if (m.onInput) m.onInput(st, c.key);syncControls();'),'area'),
 angle:embed(angle,'angle'),
 slope:embed(slope,'slope'),
 ellipse:embed(ellipse,'ellipse'),
 wave:embed(wave,'wave')
}
export function Live({id}:{id:Model}){
 const ref=useRef<HTMLIFrameElement>(null)
 const [h,size]=useState(900)
 useEffect(()=>{
  const syncMotion=()=>{
   const reduced=document.documentElement.dataset.reducedMotion==='true'
   ref.current?.contentWindow?.postMessage({name:'shijieMotion',reduced},'*')
  }
  const fn=(e:MessageEvent)=>{
   if(e.source!==ref.current?.contentWindow)return
   if(e.data?.name==='mathHeight'&&Number.isFinite(e.data.h))size(Math.min(3000,e.data.h+8))
   if(e.data?.name==='mathReady')syncMotion()
  }
  window.addEventListener('message',fn)
  const mo=new MutationObserver(syncMotion)
  mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-reduced-motion']})
  return ()=>{window.removeEventListener('message',fn);mo.disconnect()}
 },[id])
 return <div className="live-stage-wrap">
  <iframe ref={ref} title={names[id]} sandbox="allow-scripts" style={{height:h}} srcDoc={pages[id]}/>
 </div>
}
