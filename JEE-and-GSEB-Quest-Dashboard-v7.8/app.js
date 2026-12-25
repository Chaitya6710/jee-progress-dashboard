
"use strict";
const DASHBOARD_MODE_KEY="jeeBoardsDashboardMode_v1";
const dashboardSources={jee:"jee/index.html",boards:"boards/index.html"};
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
