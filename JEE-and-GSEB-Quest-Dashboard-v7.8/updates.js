/* Versioned one-time welcome and release notes. No study storage is changed. */
(()=>{
 'use strict';
 if(window.parent!==window)return; // Combined shell provides the UI; standalone pages support it too.
 const version='8.10';
 const GUIDE='studyQuestWelcomeSeen_v1',PATCH='studyQuestLastReleaseSeen_v1';
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const hadVisited=!!(read(GUIDE)||read('jeeBoardsDashboardMode_v1')||read('jeeDash2027')||read('gsebBoardsQuest2027_v1')||read('jeeDash2027AssessmentDismissed_v1')||read('gsebBoardsQuest2027AssessmentDismissed_v1'));
 const notes=[
  {version:'8.10',title:'Quick subject assessment',items:['Set whole subjects to Weak, Moderate, Strong or another readiness level from the initial assessment or Chapter Map.','Individual chapter ratings can still be edited. Existing ratings are protected by default, and completed quest sets, XP and collections are unchanged.']},
  {version:'8.9',title:'Clearer study order & friends groups',items:['One personal study rank per chapter, Easy / Medium / Hard relative effort, and an Easy first view.','Lectures and AI notes sit together, with clearer links.','Join and switch between private Boards leaderboards. Previous progress and rewards stay intact.']},
  {version:'8.8',title:'Your JEE exam date',items:['Choose your own January Paper 1 date on the JEE Home page. The countdown and final Session 1 milestone use your choice.','No changes to existing study progress or rewards.']},
  {version:'8.7',title:'Lecture-to-notes helper',items:['Open NotebookLM from chapter video sections in JEE and Boards; copy the lecture URL and a chapter-specific exam prompt.','No new account setup inside Study Quest. Existing progress, XP and collections are unchanged.']},
  {version:'8.6',title:'Hindi/Hinglish Boards lectures',items:['Choose Next Toppers or Physics Wallah (NCERT Wallah) for every science chapter. Gujarati lecture recommendations removed.','Study progress, XP and collections are unchanged.']},
  {version:'8.5',title:'More Boards lecture choices',items:['PW Gujarat and NCERT Wallah alternatives in GSEB chapter videos and Study Material.','Existing video recommendations and progress remain unchanged.']},
  {version:'8.4',title:'Research & smarter quests',items:['Research-backed difficulty and priority ratings in both dashboards.','Open a chapter to see charts, sources and reasons; compare any two chapters.','A quick welcome guide and versioned updates. Existing chapter XP and collection entries are retained.']},
  {version:'8.3',title:'A simpler Vault',items:['Focused study milestones, achievements, themes, titles and companions.']},
  {version:'8.2',title:'Trainer profiles',items:['Opt-in companions and titles on the Boards leaderboard; full-syllabus progress tally.']},
  {version:'8.1',title:'Companions',items:['Choose a caught companion directly from your collection and name it.']},
  {version:'8.0',title:'Quest milestones',items:['Evolving capture emblems, milestone unlocks and automatic chapter readiness after clearing a set.']}
 ];
 const nav=document.querySelector('.shell-nav-inner')||document.querySelector('.top-controls')||document.querySelector('.top');
 if(!nav)return;
 const btn=document.createElement('button');btn.type='button';btn.className='sq-u-trigger';btn.innerHTML='<span aria-hidden="true">✦</span><span class="sq-u-trigger-label">What’s new</span>';btn.setAttribute('aria-label','What’s new · v'+version);nav.append(btn);
 const dialog=document.createElement('dialog');dialog.className='sq-u-dialog';dialog.setAttribute('aria-labelledby','sq-u-title');document.body.append(dialog);
 let mode='patch',returnFocus;
 const finish=()=>{if(mode==='guide'){write(GUIDE,'1');write(PATCH,version)}else write(PATCH,version);if(dialog.open)dialog.close()};
 dialog.addEventListener('close',()=>{if(mode==='guide'){write(GUIDE,'1');write(PATCH,version)}else write(PATCH,version);if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})});
 function display(content,nextMode){
  mode=nextMode;if(!dialog.open)returnFocus=document.activeElement;
  dialog.innerHTML=content;dialog.querySelector('.sq-u-close').onclick=finish;
  if(!dialog.open)dialog.showModal();
 }
 const header=(title,sub)=>'<div class="sq-u-head"><div><span>'+sub+'</span><h2 id="sq-u-title">'+title+'</h2></div><button class="sq-u-close" aria-label="Close" type="button">×</button></div>';
 function guide(){
  display(header('Welcome to Study Quest','Quick guide · 30 seconds')+'<div class="sq-u-content"><div class="sq-u-step"><span>1</span><div><b>Choose your exam</b><p>Switch between JEE and Boards at the top. Boards lets you select your subjects.</p></div></div><div class="sq-u-step"><span>2</span><div><b>Start with the Chapter Map</b><p>Rate an entire subject in Quick subject assessment, or mark individual chapters Weak, Moderate or Strong. Skip any you are unsure about. Your readiness, relative effort and exam value determine the study order.</p></div></div><div class="sq-u-step"><span>3</span><div><b>Complete your assigned quests</b><p>Check off objectives when you actually finish them. Clear a full set to earn bonus XP and mark the chapter Strong. Daily and milestone quests are extra.</p></div></div><div class="sq-u-step"><span>4</span><div><b>Collect rewards as you study</b><p>XP unlocks catches and Vault rewards. Join a private Boards leaderboard to compete with friends. Chapter analysis and comparison are inside the map.</p></div></div></div><div class="sq-u-actions"><button type="button" class="sq-u-primary">Start studying →</button></div>','guide');
  dialog.querySelector('.sq-u-primary').onclick=finish;
 }
 function patches(){
  const list=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
  const current=notes[0];
  display(header('What’s new','Version '+version)+'<div class="sq-u-content"><h3>'+current.title+'</h3>'+list(current.items)+'<details class="sq-u-previous"><summary>Previous releases</summary>'+notes.slice(1).map(n=>'<div><b>v'+n.version+' · '+n.title+'</b>'+list(n.items)+'</div>').join('')+'</details></div><div class="sq-u-actions"><button type="button" class="sq-u-guide">Quick guide</button><button type="button" class="sq-u-primary">Got it</button></div>','patch');
  dialog.querySelector('.sq-u-primary').onclick=finish;dialog.querySelector('.sq-u-guide').onclick=guide;
 }
 btn.onclick=()=>{document.querySelector('.sq-u-toast')?.remove();patches()};
 if(!hadVisited){guide()}
 else if(read(PATCH)!==version){
  // Returning users get only a small, non-blocking notice. It is shown once per release.
  write(GUIDE,'1');write(PATCH,version);
  const toast=document.createElement('aside');toast.className='sq-u-toast';toast.setAttribute('role','status');
  toast.innerHTML='<div><b>Updated to v'+version+'</b><span>Quick subject assessment.</span></div><button class="sq-u-toast-open" type="button">See changes</button><button class="sq-u-toast-dismiss" aria-label="Dismiss update notice" type="button">×</button>';
  document.body.append(toast);toast.querySelector('.sq-u-toast-open').onclick=()=>{toast.remove();patches()};toast.querySelector('.sq-u-toast-dismiss').onclick=()=>toast.remove();
  setTimeout(()=>toast.remove(),12000);
 }
})();
