/* Versioned one-time welcome and release notes. No study storage is changed. */
(()=>{
 'use strict';
 if(window.parent!==window)return; // Combined shell provides the UI; standalone pages support it too.
 const version='8.13';
 const GUIDE='studyQuestWelcomeSeen_v1',PENDING='studyQuestWelcomePending_v1',PATCH='studyQuestLastReleaseSeen_v1';
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const hadVisited=!!(read(GUIDE)||read('jeeBoardsDashboardMode_v1')||read('jeeDash2027')||read('gsebBoardsQuest2027_v1')||read('jeeDash2027AssessmentDismissed_v1')||read('gsebBoardsQuest2027AssessmentDismissed_v1'));
 // Detect genuine first visits before the shell saves its mode. Dismissing the
 // guide is not the same as finishing it; keep the entry point for new learners.
 const firstVisit=!hadVisited&&!read(PENDING);
 let guidePending=!read(GUIDE)&&(firstVisit||read(PENDING)==='1');
 if(firstVisit)write(PENDING,'1');
 const notes=[
  {version:'8.13',title:'Cleaner website structure',items:['The main dashboard now opens directly at the original root website link.','Older JEE, Boards and Dual Prep bookmarks automatically open the same pages at their new locations.','Progress, XP, collections, leaderboards, daily quests and Dual Prep storage are unchanged.']},
  {version:'8.12',title:'A more focused daily board',items:['One or two actual chapter objectives are assigned based on their estimated effort. A strong or revision chapter is preferred for the second objective when it fits.','An exact chapter objective clears its daily quest automatically. Existing daily awards, XP, progress and Pokémon stay intact.','First-time learners now see a prominent Quick guide, with a clear Start studying button.']},

  {version:'8.11',title:'Lighter, smarter daily quests',items:['Daily quests use the next unfinished chapter objectives and offer short, varied work instead of requiring a full chapter set.','Choose Light, Balanced or Intensive for the next daily set. Complete a linked chapter objective for automatic daily credit, or mark a smaller genuine study step done.','Existing daily awards, chapter XP, collections and milestones are preserved. Today’s previously issued quests stay available.']},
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
 let mode='patch',returnFocus,banner;
 function completeGuide(){write(GUIDE,'1');write(PENDING,'0');write(PATCH,version);guidePending=false;banner?.remove();banner=null}
 function showGuideBanner(){
  if(!guidePending||banner)return;
  banner=document.createElement('aside');banner.className='sq-u-start';banner.setAttribute('aria-label','First visit quick guide');
  banner.innerHTML='<div class="sq-u-start-inner"><div class="sq-u-start-icon" aria-hidden="true">✦</div><div class="sq-u-start-copy"><strong>New to Study Quest?</strong><span>Learn how to set your readiness and start your quests.</span></div><button type="button">Open quick guide →</button></div>';
  const shell=document.querySelector('.shell-nav');
  if(shell)shell.after(banner);else (document.querySelector('main')||document.body).prepend(banner);
  banner.querySelector('button').onclick=guide;
 }

 const finish=()=>{if(mode==='guide')completeGuide();else write(PATCH,version);if(dialog.open)dialog.close()};
 const dismiss=()=>{if(mode==='patch')write(PATCH,version);if(dialog.open)dialog.close()};
 dialog.addEventListener('close',()=>{if(mode==='patch')write(PATCH,version);if(mode==='guide'&&guidePending)showGuideBanner();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});else if(guidePending)banner?.querySelector('button')?.focus({preventScroll:true})});
 function display(content,nextMode){
  mode=nextMode;dialog.classList.toggle('sq-u-welcome',nextMode==='guide');if(!dialog.open)returnFocus=document.activeElement;
  dialog.innerHTML=content;dialog.querySelector('.sq-u-close').onclick=dismiss;
  if(!dialog.open)dialog.showModal();
 }
 const header=(title,sub)=>'<div class="sq-u-head"><div><span>'+sub+'</span><h2 id="sq-u-title">'+title+'</h2></div><button class="sq-u-close" aria-label="Close" type="button">×</button></div>';
 function guide(){
  display(header('Start your study quest','Welcome · Quick guide')+'<div class="sq-u-content"><p class="sq-u-lead">Three things to know before you begin.</p><div class="sq-u-step"><span>1</span><div><b>Choose your exam and assess your chapters</b><p>Choose JEE or Boards; Boards asks for your subjects. In Chapter Map, rate whole subjects or individual chapters as Weak, Moderate or Strong. You may skip the assessment.</p></div></div><div class="sq-u-step"><span>2</span><div><b>Follow your Quest Board</b><p>Your readiness and exam priority determine your chapter quests. Daily quests select one or two of those objectives based on effort. Complete the actual objective to earn XP; daily credit is automatic when linked.</p></div></div><div class="sq-u-step"><span>3</span><div><b>Watch your progress grow</b><p>Clear full chapter sets to earn bonus XP and mark chapters Strong. Unlock catches, companions and Vault rewards. On Boards, join a friends leaderboard.</p></div></div><div class="sq-u-guide-tip">You can change your readiness anytime in Chapter Map. No fixed schedule required.</div></div><div class="sq-u-actions"><button type="button" class="sq-u-primary">Start studying →</button></div>','guide');
  dialog.querySelector('.sq-u-primary').onclick=finish;
 }
 function patches(){
  const list=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
  const current=notes[0];
  display(header('What’s new','Version '+version)+'<div class="sq-u-content"><h3>'+current.title+'</h3>'+list(current.items)+'<details class="sq-u-previous"><summary>Previous releases</summary>'+notes.slice(1).map(n=>'<div><b>v'+n.version+' · '+n.title+'</b>'+list(n.items)+'</div>').join('')+'</details></div><div class="sq-u-actions"><button type="button" class="sq-u-guide">Quick guide</button><button type="button" class="sq-u-primary">Got it</button></div>','patch');
  dialog.querySelector('.sq-u-primary').onclick=finish;dialog.querySelector('.sq-u-guide').onclick=guide;
 }
 btn.onclick=()=>{document.querySelector('.sq-u-toast')?.remove();patches()};
 if(guidePending){showGuideBanner();if(firstVisit)guide()}
 else if(read(PATCH)!==version){
  // Returning users get only a small, non-blocking notice. It is shown once per release.
  write(GUIDE,'1');write(PATCH,version);
  const toast=document.createElement('aside');toast.className='sq-u-toast';toast.setAttribute('role','status');
  toast.innerHTML='<div><b>Updated to v'+version+'</b><span>A cleaner site structure. Old links still work.</span></div><button class="sq-u-toast-open" type="button">See changes</button><button class="sq-u-toast-dismiss" aria-label="Dismiss update notice" type="button">×</button>';
  document.body.append(toast);toast.querySelector('.sq-u-toast-open').onclick=()=>{toast.remove();patches()};toast.querySelector('.sq-u-toast-dismiss').onclick=()=>toast.remove();
  setTimeout(()=>toast.remove(),12000);
 }
})();
