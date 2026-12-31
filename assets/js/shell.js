
"use strict";
const DASHBOARD_MODE_KEY="jeeBoardsDashboardMode_v1";
const dashboardSources={jee:"jee/index.html?v=8.13",boards:"boards/index.html?v=8.13"};
const buttons=[...document.querySelectorAll("[data-dashboard]")];
const frames=[...document.querySelectorAll("[data-panel]")];
const loaded=new Set();
let active="";
function validMode(value){return value==="jee"||value==="boards"}
function hashMode(){const value=location.hash.slice(1).toLowerCase();return validMode(value)?value:null}
function savedMode(){try{const value=localStorage.getItem(DASHBOARD_MODE_KEY);return validMode(value)?value:null}catch(e){return null}}
function showDashboard(mode,{updateHash=true}={}){
 if(!validMode(mode))return;
 active=mode;
 document.documentElement.dataset.mode=mode;
 document.querySelector('meta[name="theme-color"]').content=mode==="boards"?"#faf7ef":"#0b1020";
 for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.dashboard===mode));
 for(const frame of frames){
   const visible=frame.dataset.panel===mode;
   frame.hidden=!visible;
   if(visible&&!loaded.has(mode)){
     loaded.add(mode);
     frame.src=dashboardSources[mode];
   }
 }
 document.title=(mode==="jee"?"JEE Progress":"GSEB Boards Quest")+" · Study Quest";
 try{localStorage.setItem(DASHBOARD_MODE_KEY,mode)}catch(e){}
 if(updateHash&&hashMode()!==mode){
   try{history.replaceState(null,"","#"+mode)}catch(e){location.hash=mode}
 }
}
buttons.forEach(button=>button.addEventListener("click",()=>showDashboard(button.dataset.dashboard)));
window.addEventListener("hashchange",()=>{const requested=hashMode();if(requested&&requested!==active)showDashboard(requested,{updateHash:false})});
showDashboard(hashMode()||savedMode()||"jee");

// Cosmetic trainer crests are derived from the active iframe; no progress is written here.
const crestCache=new Map();
function setShellCrest(info){
 const mark=document.querySelector(".brand-mark");
 if(!mark)return;
 const stage=Math.max(0,Math.min(5,Number(info?.stage)||0));
 const frame=["default","silver","jade","gold","astral"].includes(info?.frame)?info.frame:"default";
 mark.dataset.stage=stage;mark.dataset.frame=frame;
 if(stage===0&&frame==="default"){mark.textContent="Q";return}
 mark.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true" fill="none"><path d="M24 3 41 10v15c0 9-9 16-17 20C16 41 7 34 7 25V10Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.7"/><path d="m24 12 3.2 8.8L36 24l-8.8 3.2L24 36l-3.2-8.8L12 24l8.8-3.2Z" fill="currentColor" fill-opacity=".4" stroke="currentColor" stroke-width="2"/>'+(stage>=4?'<path d="m4 15 3 11M44 15l-3 11M17 44l7 3 7-3" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>':'')+'</svg>';
}
window.addEventListener("message",event=>{
 const m=event.data;if(!m||m.type!=="studyquest-cosmetics"||!validMode(m.mode))return;
 const frame=frames.find(f=>f.dataset.panel===m.mode);
 if(!frame||frame.contentWindow!==event.source||(location.origin!=="null"&&event.origin!==location.origin))return;
 crestCache.set(m.mode,{stage:m.stage,frame:m.frame});if(active===m.mode)setShellCrest(crestCache.get(active));
});
function requestCrest(){setShellCrest(crestCache.get(active));const frame=frames.find(f=>f.dataset.panel===active);frame?.contentWindow?.postMessage({type:"studyquest-request-cosmetics"},location.origin==="null"?"*":location.origin)}
buttons.forEach(b=>b.addEventListener("click",requestCrest));window.addEventListener("hashchange",requestCrest);frames.forEach(f=>f.addEventListener("load",()=>{if(f.dataset.panel===active)requestCrest()}));
