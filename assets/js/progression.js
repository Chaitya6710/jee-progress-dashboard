/* Study Quest v8.3 — visual progression only. No writes to XP, chapter or catch storage. */
(()=>{
"use strict";
const mode=document.body.dataset.sqMode;
const key="studyQuestCosmetics_v1_"+mode;
const defaults={title:"default",frame:"default",accent:"default",card:"default",orb:"default",effect:"default",theme:"default",companion:"",companionFrame:"default",nicknames:{},cosmeticVersion:0,sunriseGrandfather:false};
const $=id=>document.getElementById(id);
const stages=[{min:1,name:"Trailblazer"},{min:10,name:"Pathfinder"},{min:25,name:"Adventurer"},{min:50,name:"Champion"},{min:75,name:"Elite"},{min:100,name:"Legend"}];
const groups=[
 {id:"title",name:"Trainer title",items:[["default","Original title",1],["seeker","Quest Seeker",5],["scholar","Arcane Scholar",25],["champion","Quest Champion",50],["legend","Living Legend",100]]},
 {id:"frame",name:"Crest frame",items:[["default","Classic",1],["silver","Silver filigree",10],["jade","Jade crest",25],["gold","Golden crest",75],["astral","Astral crest",100]]},
 {id:"accent",name:"Accent colour",items:[["default","Original palette",1],["amethyst","Amethyst",25],["ocean","Deep ocean",50],["rose","Rose quartz",75],["sunrise","Sunrise",100]]},
 {id:"card",name:"Quest card style",items:[["default","Original cards",1],["etched","Etched edges",35],["rune","Rune accents",60],["prism","Prismatic trim",100]]},
 {id:"orb",name:"Capture orb finish",items:[["default","Evolving orb",1],["ivory","Ivory finish",50],["nocturne","Nocturne finish",75],["aurora","Aurora finish",100]]},
 {id:"companionFrame",name:"Companion habitat",items:[["default","Quiet sanctuary",1],["grove","Moonlit grove",25],["cosmos","Starlight chamber",75]]},
 {id:"effect",name:"Completion celebration",items:[["default","Subtle",1],["spark","Stardust",75],["bloom","Aurora burst",100]]},
 {id:"theme",name:"Milestone themes",items:[["default","Original atmosphere",1],["twilight","Twilight",35],["master","Master's sanctuary",1,"complete"],["shiny","Secret shimmer",1,"shiny"]]}
];
// Old preferences remain in backups; retired decoration groups are never equipped.
const activeGroups=[groups[7],groups[0],groups[1]];
const activeGroupIds=new Set(activeGroups.map(g=>g.id));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function nickname(value){return typeof value==="string"?Array.from(value.trim().replace(/[\x00-\x1F\x7F]/g,"")).slice(0,24).join(""):""}
function clean(p){const n={...defaults,nicknames:{}};if(!p||typeof p!=="object")return n;for(const g of groups)if(g.items.some(i=>i[0]===p[g.id]))n[g.id]=p[g.id];if(typeof p.companion==="string"&&/^\d{1,3}:(0|1)$/.test(p.companion))n.companion=p.companion;
 if(p.nicknames&&typeof p.nicknames==="object"){for(const [id,value] of Object.entries(p.nicknames))if(/^\d{1,3}:(0|1)$/.test(id)&&nickname(value))n.nicknames[id]=nickname(value)}
 n.cosmeticVersion=p.cosmeticVersion===2?2:0;n.sunriseGrandfather=p.sunriseGrandfather===true;return n}
const validStatuses=new Set(["Not assessed","Not started","Weak","Moderate","Mostly done","Just revision","Strong"]);
function cleanAuto(obj){const next=Object.create(null);if(obj&&typeof obj==="object")for(const [id,value] of Object.entries(obj))if(id.length<220&&validStatuses.has(value))next[id]=value;return next}
let pref={...defaults,nicknames:{}},autoStrong=Object.create(null);try{const stored=JSON.parse(localStorage.getItem(key)||"null");pref=clean(stored);autoStrong=cleanAuto(stored?.autoStrong)}catch{}
function manualStatus(id){if(Object.hasOwn(autoStrong,id)){delete autoStrong[id];persist()}}
function autoStatus(id,current,wasComplete,isComplete){
 if(!wasComplete&&isComplete&&current!=="Strong"&&validStatuses.has(current)){autoStrong[id]=current;persist();return "Strong"}
 if(wasComplete&&!isComplete&&Object.hasOwn(autoStrong,id)){const old=autoStrong[id];delete autoStrong[id];persist();if(current==="Strong")return old}
 return current;
}
let snap=null,prior=null,signature="",vaultOpened=true,achievementsOpened=true,noticeTimer,editing="";
function persist(){try{localStorage.setItem(key,JSON.stringify({...pref,autoStrong}))}catch{notice("Cosmetics could not be saved in this browser.")}}
function owned(s){const map=new Map();for(const c of s.catches||[]){const id=Number(c?.id);if(!Number.isInteger(id)||id<1||id>151)continue;const k=id+":"+(c.shiny?1:0);if(!map.has(k))map.set(k,{id,key:k,name:String(c.name||"Pokémon"),shiny:!!c.shiny,rarity:String(c.rarity||"")})}return [...map.values()].sort((a,b)=>a.name.localeCompare(b.name)||Number(a.shiny)-Number(b.shiny))}
function normalize(raw){const total=Math.max(0,Number(raw.maxXP)||0),xp=Math.max(0,Number(raw.chapterXP)||0),sets=Math.max(0,Number(raw.sets)||0),count=Math.max(0,Number(raw.chapterCount)||0);const list=owned(raw);return {level:Math.max(1,Math.floor(Number(raw.level)||1)),xp,total,ratio:total?Math.min(1,xp/total):0,complete:total>0&&count>0&&sets>=count&&xp>=total,sets,count,list,unique:Math.max(0,Number(raw.unique)||0),totalXP:Math.max(0,Number(raw.totalXP)||0),shiny:list.some(c=>c.shiny)}}
function unlocked(item,s){return (item[0]==="sunrise"&&pref.sunriseGrandfather||s.level>=item[2])&&(!item[3]||(item[3]==="complete"?s.complete:item[3]==="shiny"?s.shiny&&s.level>=50:false))}
function requirement(i){return i[3]==="complete"?"Complete every theory quest set":i[3]==="shiny"?"Level 50 + a shiny catch":i[2]===1?"Available":"Level "+i[2]}
function effective(g,s){if(!activeGroupIds.has(g.id))return "default";const item=g.items.find(i=>i[0]===pref[g.id]);return item&&unlocked(item,s)?item[0]:"default"}
function tier(s){return s.complete?3:s.ratio>=.55?2:s.ratio>=.20?1:0}
const tierNames=["Basic Ball","Great Ball","Ultra Ball","Master Ball"];
const tierReq=["Starter","20% chapter XP","55% chapter XP","All theory quest sets"];
const tierColors=["#df786d","#719de9","#d9ae51","#a67ae0"];
const finishes={ivory:"#c8bda1",nocturne:"#697e9d",aurora:"#6ebdad"};
function orbSvg(t,finish="default"){
 const color=finishes[finish]||tierColors[t];
 const trim=t===3?"#eac6ff":t===2?"#f5df92":t===1?"#c1dcff":"#fff1dd";
 // An original fantasy capture-orb emblem, not a reproduction of game artwork.
 return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="21" fill="'+color+'" fill-opacity=".16" stroke="'+color+'" stroke-width="2.3"/><path d="M6 17Q18 6 30 10Q42 14 43 25Q32 19 24 27Q16 32 6 29Z" fill="'+color+'"/><path d="M6 29Q17 33 24 27Q32 19 43 25" stroke="'+trim+'" stroke-width="2"/><path d="M24 19L31 26L24 33L17 26Z" fill="'+trim+'" stroke="'+color+'" stroke-width="1.6"/>'+(t>=1?'<path d="M12 12L16 9M33 37L37 33" stroke="'+trim+'" stroke-width="2.8" stroke-linecap="round"/>':'')+(t>=2?'<circle cx="24" cy="24" r="17" stroke="'+trim+'" stroke-dasharray="2 8" stroke-width="1.5"/>':'')+(t===3?'<path d="M24 2L26 7L31 9L26 11L24 16L22 11L17 9L22 7Z" fill="'+trim+'"/>':'')+'</svg>';
}
function crestSvg(stage){return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none"><path d="M24 3 41 10v15c0 9-9 16-17 20C16 41 7 34 7 25V10Z" fill="currentColor" fill-opacity=".11" stroke="currentColor" stroke-width="2"/><path d="m24 12 3.2 8.8L36 24l-8.8 3.2L24 36l-3.2-8.8L12 24l8.8-3.2Z" fill="currentColor" fill-opacity=".32" stroke="currentColor" stroke-width="1.8"/>'+(stage>=2?'<path d="m3 17 4 8M45 17l-4 8M14 7l10-4 10 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'')+(stage>=4?'<path d="m9 39 5-2M39 39l-5-2M17 44l7 3 7-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'')+'</svg>'}
function stageIndex(s){return stages.filter(a=>s.level>=a.min).length-1}
function notice(message){let box=$("sq-notice");if(!box){box=document.createElement("div");box.id="sq-notice";box.setAttribute("role","status");document.body.append(box)}box.textContent=message;box.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.hidden=true,4200)}
function attach(){
 if($("sq-home"))return;
 const home=$("page-home"),rewards=$("page-rewards"),pokemon=$("page-pokemon");
 if(!home||!rewards||!pokemon)return;
 const homePanel=document.createElement("section");homePanel.id="sq-home";homePanel.className="sq-home";
 const heading=home.querySelector(".page-heading");if(heading)heading.after(homePanel);else home.prepend(homePanel);
 const vault=document.createElement("section");vault.id="sq-vault";vault.className="sq-vault";const anchor=rewards.querySelector(".page-heading");if(anchor)anchor.after(vault);else rewards.prepend(vault);
 const companion=document.createElement("section");companion.id="sq-pokemon-companion";companion.className="sq-companion-panel";const pkhead=pokemon.querySelector(".page-heading");if(pkhead)pkhead.after(companion);else pokemon.prepend(companion);
}
function lockSvg(){return '<svg class="sq-lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></svg>'}
function editSvg(){return '<svg class="sq-edit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L20 8a2 2 0 0 0-5-5L4 14Z"/></svg>'}
function starSvg(){return '<svg class="sq-star-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z"/></svg>'}
function companionMarkup(s,where="home"){
 const can=s.level>=5&&s.list.length>0,chosen=can&&s.list.find(c=>c.key===pref.companion);
 const habitat=effective(groups.find(g=>g.id==="companionFrame"),s);
 const image=chosen?'<img class="sq-companion-sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+(chosen.shiny?"shiny/":"")+chosen.id+'.png" alt="'+esc(chosen.name)+'"><span class="sq-sprite-fallback" hidden>'+starSvg()+'</span>':'<span class="sq-sprite-fallback">'+(can?starSvg():lockSvg())+'</span>';
 const nick=chosen?pref.nicknames[chosen.key]||"":"";
 const title=chosen?esc(nick||chosen.name):can?"Choose your companion":"Companion awaits";
 const desc=chosen?(nick?esc(chosen.name)+' · ':"")+(chosen.shiny?'<span class="sq-shiny">'+starSvg()+' Shiny</span> · ':"")+esc(chosen.rarity||"Partner"):can?"Choose a caught Pokémon directly from your Pokédex.":"Unlock at Level 5 · Own at least one Pokémon.";
 const edit=chosen&&editing===where?'<form class="sq-nickname-form" data-sq-nickname-form><label class="sq-select-label">Nickname<input name="nickname" maxlength="24" placeholder="'+esc(chosen.name)+'" value="'+esc(nick)+'" autocomplete="off"></label><div class="sq-name-actions"><button type="submit">Save name</button><button type="button" class="sq-text-button" data-sq-cancel-name>Cancel</button></div></form>':chosen?'<button class="sq-text-button sq-name-button" type="button" data-sq-name="'+where+'">'+editSvg()+(nick?"Rename":"Give a nickname")+'</button>':"";
 const actions=can?'<div class="sq-companion-actions">'+(where==="home"?'<button class="sq-text-button" type="button" data-sq-open="pokemon">'+(chosen?"Change companion":"Choose companion")+' →</button>': '<button class="sq-text-button" type="button" data-sq-browse>Browse caught Pokémon →</button>')+(chosen&&where!=="home"?'<button class="sq-text-button sq-rest-button" type="button" data-sq-rest>Let companion rest</button>':"")+'</div>':'<span class="sq-lock-progress">'+lockSvg()+' Level '+s.level+' / 5</span>';
 return '<div class="sq-companion '+(chosen?"sq-companion-equipped":"")+'" data-habitat="'+habitat+'"><div class="sq-companion-art">'+image+'</div><div class="sq-companion-info"><span class="sq-kicker">Your Pokémon companion</span><h3>'+title+'</h3><p>'+desc+'</p>'+edit+actions+'</div></div>';
}
// Buttons appear only on already-owned species; normal and shiny remain separate variants.
function cardActions(copies,id,level){
 if(!copies?.length)return "";
 const variants=[false,true].filter(shiny=>copies.some(c=>!!c.shiny===shiny));
 if(level<5)return '<div class="sq-card-companion-locked">'+lockSvg()+' Level 5</div>';
 return '<div class="sq-card-companion-actions">'+variants.map(shiny=>{
  const value=Number(id)+":"+(shiny?1:0),selected=pref.companion===value;
  const description=variants.length>1?(shiny?"Shiny":"Normal"):"";
  return '<button type="button" class="sq-card-pick" data-sq-pick="'+value+'" data-sq-variant="'+description+'" aria-pressed="'+selected+'">'+starSvg()+'<span>'+(selected?'Companion'+(description?' · '+description:''):'Choose'+(description?' '+description:' companion'))+'</span></button>';
 }).join("")+'</div>';
}
function syncCards(){
 for(const button of document.querySelectorAll("[data-sq-pick]")){
  const selected=button.dataset.sqPick===pref.companion,variant=button.dataset.sqVariant;
  button.setAttribute("aria-pressed",String(selected));button.querySelector("span").textContent=selected?"Companion"+(variant?" · "+variant:""):"Choose"+(variant?" "+variant:" companion");
 }
}
function browseCaught(scroll=true){
 const filter=$("pokeFilter");
 if(filter){filter.value="caught";filter.dispatchEvent(new Event("change",{bubbles:true}))}
 if(scroll)requestAnimationFrame(()=>$("pokemonGrid")?.scrollIntoView({block:"start",behavior:"smooth"}));
}
function achievements(s){
 return [{name:"First chapter cleared",ok:s.sets>=1,sub:s.sets+"/1 sets"},{name:"Decathlon",ok:s.sets>=10,sub:s.sets+"/10 sets"},{name:"Halfway hero",ok:s.ratio>=.5,sub:Math.floor(s.ratio*100)+"% chapter XP"},{name:"Collector",ok:s.unique>=50,sub:s.unique+"/50 species"},{name:"Shiny discovery",ok:s.shiny,sub:s.shiny?"Caught a shiny":"Find a shiny"},{name:"Complete Pokédex",ok:s.unique>=151,sub:s.unique+"/151 species"},{name:"Theory master",ok:s.complete,sub:s.sets+"/"+s.count+" sets"}];
}
function renderHome(s){
 const idx=stageIndex(s),st=stages[idx],next=stages[idx+1],t=tier(s);
 const customTitle=groups[0].items.find(i=>i[0]===effective(groups[0],s));
 $("sq-home").innerHTML=companionMarkup(s,"home")+'<div class="sq-profile"><div class="sq-crest" data-frame="'+effective(groups[1],s)+'">'+crestSvg(idx)+'</div><div class="sq-profile-copy"><span class="sq-kicker">Trainer crest · Level '+s.level+'</span><h3>'+esc(customTitle[0]==="default"?st.name:customTitle[1])+'</h3><p>'+(next?'Next evolution at Level '+next.min+' · '+next.name:'Highest prestige unlocked')+'</p><div class="sq-mini-track" aria-label="Progress toward next prestige"><i style="width:'+(next?Math.min(100,100*(s.level-st.min)/(next.min-st.min)):100)+'%"></i></div></div><div class="sq-home-orb">'+orbSvg(t,effective(groups[4],s))+'<span>'+tierNames[t]+'</span></div><button class="sq-text-button sq-vault-link" data-sq-open="vault" type="button">Customize in The Vault →</button></div>';
 $("sq-pokemon-companion").innerHTML=companionMarkup(s,"pokemon");syncCards();
}
function renderVault(s){
 const t=tier(s),items=activeGroups.flatMap(g=>g.items.filter(i=>i[0]!=="default")),n=items.filter(i=>unlocked(i,s)).length;
 const titles=activeGroups.map(g=>{
  const theme=g.id==="theme",frame=g.id==="frame";
  return '<section class="sq-vault-field sq-vault-field-'+g.id+'"><div class="sq-field-heading"><h3>'+esc(g.name)+'</h3><span>'+g.items.filter(i=>unlocked(i,s)).length+'/'+g.items.length+' available</span></div><div class="sq-cosmetic-options">'+g.items.map(i=>{
   const avail=unlocked(i,s),selected=effective(g,s)===i[0];
   const title=g.id==="title"&&i[0]==="default"?stages[stageIndex(s)].name:i[1];
   const preview=theme?'<span class="sq-theme-preview" data-preview="'+i[0]+'" aria-hidden="true"><span class="sq-preview-nav"><i></i><i></i><i></i></span><span class="sq-preview-body"><span class="sq-preview-heading"></span><span class="sq-preview-cards"><i></i><i></i><i></i><i></i></span></span></span>':frame?'<span class="sq-crest sq-frame-preview" data-frame="'+i[0]+'" aria-hidden="true">'+crestSvg(stageIndex(s))+'</span>':'';
   const state=selected?"Equipped":avail?"Ready to equip":requirement(i);
   return '<button type="button" class="sq-cosmetic-option" data-sq-pref="'+g.id+'" data-sq-value="'+i[0]+'" aria-pressed="'+selected+'" '+(avail?"":"disabled")+'>'+preview+'<span class="sq-option-copy"><b>'+esc(title)+'</b><small>'+(!avail?lockSvg():selected?'<span class="sq-option-check" aria-hidden="true">✓</span>':"")+esc(state)+'</small></span></button>';
  }).join("")+'</div></section>';
 }).join("");
 const earned=achievements(s),medals=earned.map(a=>'<div class="sq-achievement '+(a.ok?"earned":"")+'"><span class="sq-medal" aria-hidden="true">'+(a.ok?"✦":"◇")+'</span><div><b>'+esc(a.name)+'</b><small>'+esc(a.sub)+'</small></div>'+(a.ok?'<span class="sq-earned">Earned</span>':'')+'</div>').join("");
 $("sq-vault").innerHTML='<div class="sq-vault-header"><div><h2>Trainer progression</h2><p>'+n+' / '+items.length+' milestone rewards unlocked through studying.</p></div><div class="sq-vault-seal">'+crestSvg(stageIndex(s))+'</div></div><details class="sq-achievement-details" '+(achievementsOpened?"open":"")+'><summary>Study &amp; collection milestones <span>'+earned.filter(a=>a.ok).length+' / '+earned.length+' earned</span></summary><div class="sq-achievement-grid">'+medals+'</div></details><details class="sq-vault-details" '+(vaultOpened?"open":"")+'><summary>Customize your trainer <span>'+n+' unlocked</span></summary><div class="sq-vault-options">'+titles+'</div><div class="sq-vault-bottom"><button type="button" data-sq-reset class="sq-text-button">Restore original style</button><span>Companion and nicknames are kept.</span></div></details><div class="sq-vault-orbs"><h3>Capture orb evolution</h3><p>'+Math.floor(s.ratio*100)+'% of chapter XP earned · '+s.sets+' / '+s.count+' full-syllabus chapter sets cleared · Complete chapter quests to evolve your capture orb and discover all 151 species.</p><div class="sq-orb-track">'+tierNames.map((name,i)=>'<div class="sq-orb-step '+(i<=t?"available":"")+(i===t?" current":"")+'">'+orbSvg(i)+'<b>'+name+'</b><small>'+tierReq[i]+'</small><span>'+(i===t?"Equipped tier":i<t?"Unlocked":lockSvg()+" Locked")+'</span></div>').join("")+'</div></div>';

}
// Only equipped cosmetics, not catch history, notes, or the local cosmetic inventory.
function publicProfile(){
 const s=snap;if(!s)return null;
 const companion=s.level>=5?s.list.find(c=>c.key===pref.companion):null;
 return {title:effective(groups[0],s),frame:effective(groups[1],s),
  accent:effective(groups[2],s),habitat:effective(groups[5],s),stage:stageIndex(s),
  orb_tier:tier(s),orb_finish:effective(groups[4],s),companion_id:companion?.id||0,
  companion_shiny:!!companion?.shiny,companion_nickname:companion?nickname(pref.nicknames[companion.key]):""};
}
function profileArt(p){
 // Callers use a sanitized, whitelisted profile.
 return {title:p.title==="default"?stages[p.stage].name:groups[0].items.find(i=>i[0]===p.title)[1],
  crest:crestSvg(p.stage),orb:orbSvg(p.orb_tier),
  orbName:tierNames[p.orb_tier]};
}
function apply(s){
 const idx=stageIndex(s),t=tier(s),root=document.body;
 root.dataset.sqStage=idx;for(const g of groups)root.dataset["sq"+g.id[0].toUpperCase()+g.id.slice(1)]=effective(g,s);
 const finish=effective(groups[4],s);
 for(const el of document.querySelectorAll(".capture-orb-icon")){
  if(el.dataset.sqOrb===t+":"+finish)continue;
  const temp=document.createElement("span");temp.innerHTML=orbSvg(t,finish);const svg=temp.firstElementChild;svg.setAttribute("class",el.getAttribute("class")||"capture-orb-icon");svg.dataset.sqOrb=t+":"+finish;el.replaceWith(svg);
 }
 const payload={type:"studyquest-cosmetics",mode,stage:idx,frame:effective(groups[1],s)};
 if(window.parent!==window)window.parent.postMessage(payload,location.origin==="null"?"*":location.origin);
 if(mode==="boards")window.leaderboardSchedule?.();
}
function update(raw,force=false){
 const s=normalize(raw);snap=s;
 // Existing trainers who already qualified for Sunrise retain it after the swap.
 if(pref.cosmeticVersion!==2){pref.sunriseGrandfather=s.level>=35;pref.cosmeticVersion=2;persist()}
 attach();if(!$("sq-home"))return;
 const sig=JSON.stringify([s.level,s.xp,s.total,s.sets,s.count,s.unique,s.totalXP,s.list,pref]);
 if(!force&&sig===signature)return;signature=sig;
 const before=prior;prior=s;
 renderHome(s);renderVault(s);apply(s);
 if(before&&!force){const gains=activeGroups.flatMap(g=>g.items.filter(i=>i[0]!=="default"&&unlocked(i,s)&&!unlocked(i,before))).length;
 if(tier(s)>tier(before))notice(tierNames[tier(s)]+" unlocked!");
 else if(gains)notice(gains+" milestone reward"+(gains===1?"":"s")+" unlocked in The Vault!");
 else if(s.level>before.level)notice("Level "+s.level+" reached!");
 }
}
function rerender(){if(!snap)return;const s=snap;renderHome(s);renderVault(s);apply(s);signature=""}
document.addEventListener("submit",e=>{
 const form=e.target.closest("[data-sq-nickname-form]");if(!form)return;e.preventDefault();
 if(!snap||!snap.list.some(c=>c.key===pref.companion)||snap.level<5)return;
 const value=nickname(form.elements.nickname.value);if(value)pref.nicknames[pref.companion]=value;else delete pref.nicknames[pref.companion];editing="";persist();rerender();notice(value?"Nickname saved":"Original name restored");
});
document.addEventListener("toggle",e=>{if(e.target.matches?.(".sq-vault-details"))vaultOpened=e.target.open;else if(e.target.matches?.(".sq-achievement-details"))achievementsOpened=e.target.open},true);
document.addEventListener("click",e=>{
 const go=e.target.closest("[data-sq-open]");
 if(go){const page=go.dataset.sqOpen==="vault"?"rewards":"pokemon";window.showPage?.(page);if(page==="pokemon")browseCaught(true);else requestAnimationFrame(()=>$("sq-vault")?.scrollIntoView({block:"start",behavior:"smooth"}))}
 const pick=e.target.closest("[data-sq-pick]");
 if(pick&&snap&&snap.level>=5){const selected=snap.list.find(c=>c.key===pick.dataset.sqPick);if(selected){pref.companion=selected.key;editing="";persist();rerender();notice((pref.nicknames[selected.key]||selected.name)+" is your companion!")}}
 const name=e.target.closest("[data-sq-name]");
 if(name&&snap&&snap.level>=5&&snap.list.some(c=>c.key===pref.companion)){editing=name.dataset.sqName;renderHome(snap);document.querySelector("[data-sq-nickname-form] input")?.focus()}
 if(e.target.closest("[data-sq-cancel-name]")){editing="";if(snap)renderHome(snap)}
 if(e.target.closest("[data-sq-browse]"))browseCaught(true);
 if(e.target.closest("[data-sq-rest]")&&snap){pref.companion="";editing="";persist();rerender();notice("Companion resting")}
 const button=e.target.closest("[data-sq-pref][data-sq-value]");
 if(button&&snap){const g=activeGroups.find(a=>a.id===button.dataset.sqPref),item=g?.items.find(i=>i[0]===button.dataset.sqValue);if(item&&unlocked(item,snap)){pref[g.id]=item[0];vaultOpened=true;persist();rerender();document.querySelector('[data-sq-pref="'+g.id+'"][data-sq-value="'+item[0]+'"]')?.focus({preventScroll:true});notice(item[1]+" equipped")}}
 if(e.target.closest("[data-sq-reset]")){for(const g of activeGroups)pref[g.id]="default";persist();rerender();notice("Original style restored. Study progress unchanged.")}
 const menu=document.querySelector(".sq-nav-more");if(menu&&menu.open&&(e.target.closest(".sq-nav-menu button")||!menu.contains(e.target)))menu.open=false;
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const menu=document.querySelector(".sq-nav-more[open]");if(menu){menu.open=false;menu.querySelector("summary")?.focus()}}});
document.addEventListener("error",e=>{if(e.target.classList?.contains("sq-companion-sprite")){e.target.hidden=true;e.target.nextElementSibling.hidden=false}},true);
window.addEventListener("message",e=>{if(e.source===window.parent&&e.data?.type==="studyquest-request-cosmetics"&&snap&&(e.origin===location.origin||location.origin==="null"))apply(snap)});
window.StudyQuestCosmetics={update,cardActions,publicProfile,profileArt,backup:()=>({...pref,autoStrong:{...autoStrong}}),autoStatus,manualStatus,resetAuto:()=>{autoStrong=Object.create(null);persist()},restore:p=>{if(p&&typeof p==="object")pref=clean(p);autoStrong=cleanAuto(p?.autoStrong);persist();signature="";prior=null},inspect:()=>snap?{level:snap.level,tier:tier(snap),stage:stageIndex(snap),ratio:snap.ratio}:null};
})();
