/* Study Quest v8.4 — read-only chapter research UI. No progress writes here. */
(() => {
 'use strict';
 const DB=window.SQResearchData;
 const escape=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const sources={
  nta:['NTA · JEE Main 2027 syllabus','https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf'],
  main:['Centile99 · chapter-tagged Main papers, 2016–26','https://centile99.com/pyq/jee-main/chapter-weightage'],
  advanced:['Official IIT-JEE / Advanced paper archive','https://jeeadv.ac.in/archive.html'],
  old:['Centile99 · historical IIT-JEE chapter counts','https://centile99.com/pyq/jee-advanced/chapter-weightage'],
  check:['Careers360 · 2026 session question counts','https://engineering.careers360.com/articles/jee-main-chapter-wise-weightage'],
  pdf:['Collegedunia · 2027 weightage reference','https://image-static.collegedunia.com/public/image/JEE_Main_2027_Chapter_wise_Weightage_19b9a37027fc7bfa03954609b1f50352.pdf'],
  gseb:['GSEB · 2027 registration and reduced syllabus, p. 13','https://hscsciexamreg.gseb.org/Help/studentreg_help_gujarati.pdf'],
  blueprint:['GSEB · 2025–26 science annual blueprint','https://www.gsebeservice.com/assets/news/std-12f_compressed.pdf'],
  science:['TickMark · chapter allocations transcribed from the board blueprint','https://www.tickmarkabhyas.in/gseb-std-12-science-paper-pattern/'],
  eng:['GSEB · English FL 2025–26 exam structure, p. 16','https://www.gsebeservice.com/assets/news/std-12f_compressed.pdf#page=16'],
  comp:['GSEB · Computer (331) theory blueprint, p. 27','https://www.gsebeservice.com/assets/news/std-12f_compressed.pdf#page=27'],
  sl:['GSEB · English SL first-term question bank, 2026–27','https://www.gsebeservice.com/assets/pdf/quepaper/12S/12S362140.pdf'],
  sans:['GSEB · Sanskrit (129) science 2023–24, pp. 113–115','https://www.gsebeservice.com/assets/news/Std-12%20%28Sci%29F.pdf#page=114'],
  papers:['Recent GSEB chapter-tagged board questions','https://www.tickmarkabhyas.in/gseb-board-papers/']
 };
 const key=(mode,c)=>mode==='jee'?c.subject+'::'+c.name:c.id;
 const get=(mode,c)=>DB?.[mode]?.[key(mode,c)];
 const weight=r=>r?1+(r.totalRanks-r.rank)/Math.max(1,r.totalRanks-1):1.5;
 const tag=(label,kind)=>'<span class="sq-r-tag sq-r-'+escape(kind.toLowerCase())+'">'+escape(label)+'</span>';
 const difficultyLabel=d=>({Low:'Easy',Medium:'Medium',High:'Hard'}[d]||d);
 const studyWeight=r=>weight(r)*(r?.difficulty==='Low'?1.12:r?.difficulty==='Medium'?1.04:1);
 const rewardDifficulty=(mode,c)=>get(mode,c)?.rewardDifficulty||c.difficulty;
 const studyRank=(rank,cleared)=>cleared?'<span class="sq-study-rank cleared" title="All three chapter objectives completed">✓ Set cleared</span>':'<span class="sq-study-rank" title="Personal study order: '+rank+'">#'+rank+'</span>';
 const mobileDifficulty=d=>'<span class="sq-mobile-difficulty">'+tag(difficultyLabel(d),d)+'</span>';
 const examValue=r=>r.priority==='Low'?'Lower exam value':r.priority+' exam value';
 const button=(mode,c)=>get(mode,c)?'<button type="button" class="sq-r-open" data-sq-research="'+escape(key(mode,c))+'">Chapter analysis <span aria-hidden="true">↗</span></button>':'';
 const number=n=>Number(n).toFixed(1).replace(/\.0$/,'');
 const palette=['var(--sq-r-chart1)','var(--sq-r-chart2)','var(--sq-r-rest)'];
 function donut(title,segments,center,unit){
  const total=segments.reduce((a,b)=>a+b.value,0);if(!(total>0))return '';
  let start=0;const stops=segments.map((s,i)=>{const end=start+s.value/total*100;const slice=palette[s.color??i]+' '+start+'% '+end+'%';start=end;return slice;});
  return '<section class="sq-r-figure"><h4>'+escape(title)+'</h4><div class="sq-r-ring" style="--sq-r-ring:conic-gradient('+stops.join(',')+')" role="img" aria-label="'+escape(segments.map(s=>s.label+': '+number(s.value)).join('; '))+'"><div><strong>'+escape(center)+'</strong><span>'+escape(unit)+'</span></div></div><div class="sq-r-legend">'+segments.map((s,i)=>'<div><i style="background:'+palette[s.color??i]+'"></i><span>'+escape(s.label)+'</span><b>'+escape(s.display??number(s.value))+'</b></div>').join('')+'</div></section>';
 }
 function chart(r){
  if(r.type==='jee'){
   if(r.recent===null)return '<div class="sq-r-empty"><b>Frequency not reliably comparable</b><p>Experimental Skills are often counted with other units. The independent 2026 analysis found 12 questions across 19 shifts (about 0.6 per shift); no unreliable pie is shown.</p></div>';
   return '<div class="sq-r-charts two">'+donut('Recent papers · 2024–26',[{label:'This unit',value:r.recent,display:number(r.recent)+' / 25',color:0},{label:'Other classified units',value:25-r.recent,display:number(25-r.recent)+' / 25',color:2}],number(r.recent),'per 25')+donut('Earlier papers · 2016–23',[{label:'This unit',value:r.historical,display:number(r.historical)+' / 25',color:1},{label:'Other classified units',value:25-r.historical,display:number(25-r.historical)+' / 25',color:2}],number(r.historical),'per 25')+'</div><p class="sq-r-note">Normalised shares of chapter-tagged questions, not guaranteed questions in a shift. Different exam formats and deleted topics are accounted for approximately.</p>';
  }
  if(r.type==='englishSL')return '<div class="sq-r-empty"><b>Annual chapter allocation not verified</b><p>Current first-term question bank supports the skill priorities. No numerical chapter share is assumed.</p></div>';
  if(r.type==='english')return '<div class="sq-r-charts">'+donut('Section share · 2025–26',[{label:r.groupLabel,value:r.groupMarks,color:0},{label:'Other sections',value:100-r.groupMarks,color:2}],r.groupMarks,'of 100 marks')+'</div><p class="sq-r-note">These marks belong to the entire section, not this chapter.</p>';
  if(r.type==='sanskrit')return '<div class="sq-r-charts">'+donut('Older reference · 2023–24',[{label:'Chapter / skill allocation',value:r.marks,color:0},{label:'Other topics',value:100-r.marks,color:2}],r.marks,'of 100 marks')+'</div><p class="sq-r-note">Provisional: the current annual Sanskrit blueprint has not been independently verified.</p>';
  const segments=[{label:'MCQ marks',value:r.mcq,color:0},{label:'Written marks',value:r.written,color:1},{label:'Rest of theory',value:100-r.marks,color:2}].filter(s=>s.value>0);
  return '<div class="sq-r-charts">'+donut('Theory marks · 2025–26',segments,r.marks,'of 100 marks')+'</div><p class="sq-r-note">'+(r.type==='computer'?'Computer theory is 100 MCQs; practicals are excluded.':'Written marks exclude additional choice questions. Individual chapter marks may vary; unit totals are the blueprint reference.')+'</p>';
 }
 function sourceLinks(r){
  let keys=r.type==='jee'?['nta','main','advanced','old','check','pdf']:r.type==='english'?['eng','gseb']:r.type==='englishSL'?['sl','gseb']:r.type==='sanskrit'?['sans','gseb']:r.type==='computer'?['comp']:['blueprint','science','gseb','papers'];
  return '<details class="sq-r-sources"><summary>Sources & methodology</summary><p>'+(r.type==='jee'?'172 JEE Main papers (2016–26) from a published tagged database; 58 recent and 114 earlier. Old IIT-JEE frequency uses 13 papers (2006–12). Selected originals were inspected, not independently solved or classified in full. Some tags overlap. Exam value is a relative editorial tier within each subject, balancing recurrence, return on effort and prerequisites, with old-IIT transfer as a small consideration. Difficulty estimates compare typical study effort within the exam, not official ratings.':'Exam value is a relative editorial tier within the subject, informed by available board allocations, standard question patterns and effort. Difficulty estimates compare typical study effort, not official ratings. The 2025–26 annual blueprint is a reference, not a guaranteed 2027 chapter allocation; older or incomplete sources are marked.')+'</p><ul>'+keys.map(k=>'<li><a target="_blank" rel="noopener noreferrer" href="'+escape(sources[k][1])+'">'+escape(sources[k][0])+' ↗</a></li>').join('')+'</ul></details>';
 }
 
 function metric(r){
  if(r.type==='jee')return r.recent===null?'Frequency uncertain':number(r.recent)+' / 25 recent';
  if(r.type==='english')return r.groupMarks+' section marks';
  if(r.type==='englishSL')return 'Not verified';
  return r.marks+' / 100'+(r.type==='sanskrit'?' (older)':'');
 }
 function scoring(r){
  if(r.type==='englishSL'||r.type==='sanskrit')return 'Provisional · practise standard question types';
  if(r.difficulty==='High')return r.priority==='High'?'High value, higher effort':'Higher effort';
  if(r.difficulty==='Low')return r.priority==='High'?'High return on study time':'Quick revision opportunity';
  return r.priority==='High'?'Good return on study time':'Balanced effort';
 }
 function rankCard(c,r,small){
  return '<article class="sq-r-analysis-card"><div class="sq-r-card-head"><div class="sq-r-label">'+escape(c.subject)+'</div><h3>'+escape(c.title||c.name)+'</h3><div class="sq-r-badges">'+tag(difficultyLabel(r.difficulty),r.difficulty)+tag(examValue(r),r.priority)+'</div><div class="sq-r-rank">'+escape(r.confidence)+' · Relative to this subject'+'</div><div class="sq-r-rank"><b>Scoring potential:</b> '+escape(scoring(r))+' <span title="Qualitative estimate based on difficulty and research exam value, not predicted marks.">(estimated)</span></div></div>'+chart(r)+'<div class="sq-r-reason"><h4>Why this rating?</h4><p>'+escape(r.why)+'</p></div>'+(r.type==='jee'?'<div class="sq-r-iit"><span>Historical IIT-JEE tags · 2006–12</span><strong>'+r.oldIIT+'</strong><p>Historical question count, not a prediction of repeated questions.</p></div>':'')+(!small&&c.topics?'<details class="sq-r-sources"><summary>Chapter syllabus & topics</summary><p>'+escape(c.topics)+'</p></details>':'')+sourceLinks(r)+'</article>';
 }
 let cfg,dialog,body,returnFocus;
 function ensure(){
  if(dialog)return;
  dialog=document.createElement('dialog');dialog.className='sq-r-dialog';dialog.setAttribute('aria-labelledby','sq-r-title');
  dialog.innerHTML='<header><div><div class="sq-r-label" id="sq-r-kicker">Chapter Map</div><h2 id="sq-r-title">Chapter analysis</h2></div><button type="button" class="sq-r-close" aria-label="Close analysis">×</button></header><div class="sq-r-body"></div>';
  document.body.appendChild(dialog);body=dialog.querySelector('.sq-r-body');
  dialog.querySelector('.sq-r-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null});
 }
 function show(title,content){
  ensure();if(!dialog.open)returnFocus=document.activeElement;
  dialog.querySelector('#sq-r-title').textContent=title;body.innerHTML=content;body.scrollTop=0;
  if(!dialog.open)dialog.showModal();
 }
 const list=()=>cfg.provider().filter(c=>get(cfg.mode,c));
 function openChapter(id){
  const c=list().find(c=>key(cfg.mode,c)===id);if(!c)return;const r=get(cfg.mode,c);
  show('Chapter analysis',rankCard(c,r,false)+'<button type="button" class="sq-r-compare-action" data-sq-r-compare="'+escape(id)+'">Compare with another chapter ↔</button>');
  body.querySelector('[data-sq-r-compare]').onclick=()=>compare(id);
 }
 function compare(first=''){
  const chapters=list(),byId=new Map(chapters.map(c=>[key(cfg.mode,c),c]));
  const groups=[...new Set(chapters.map(c=>c.subject))];
  const options='<option value="">Select a chapter</option>'+groups.map(s=>'<optgroup label="'+escape(s)+'">'+chapters.filter(c=>c.subject===s).map(c=>'<option value="'+escape(key(cfg.mode,c))+'">'+escape(c.title||c.name)+'</option>').join('')+'</optgroup>').join('');
  show('Compare chapters','<div class="sq-r-selects"><label>First chapter<select id="sq-r-a">'+options+'</select></label><label>Second chapter<select id="sq-r-b">'+options+'</select></label></div><div id="sq-r-comparison"></div>');
  const a=body.querySelector('#sq-r-a'),b=body.querySelector('#sq-r-b'),out=body.querySelector('#sq-r-comparison');
  if(byId.has(first))a.value=first;
  function update(){
   const x=byId.get(a.value),y=byId.get(b.value);
   if(!x||!y){out.innerHTML='<div class="sq-r-empty">Select two chapters to compare their difficulty, exam value and research.</div>';return}
   if(a.value===b.value){out.innerHTML='<div class="sq-r-empty">Choose a different second chapter.</div>';return}
   const r=get(cfg.mode,x),s=get(cfg.mode,y);
   let answer;
   if(x.subject===y.subject){answer=r.rank===s.rank?'Both have the same research-based exam value ranking. Choose based on your readiness.':(r.rank<s.rank?(x.title||x.name):(y.title||y.name))+' has the higher research-based exam value ranking. Your personal study order also depends on readiness and effort.'}
   else{answer='Exam value tiers are relative to each subject. '+(r.priority===s.priority?'Both have the same exam-value tier.':'Numerical rankings cannot be compared across different subjects.')+' Your preparation status determines which one to tackle first.'}
   out.innerHTML='<div class="sq-r-verdict"><b>Exam value comparison</b><p>'+escape(answer)+'</p><div class="sq-r-mini-grid">'+[r,s].map(t=>'<div><span>'+escape(difficultyLabel(t.difficulty))+' difficulty</span><strong>'+escape(metric(t))+'</strong></div>').join('')+'</div></div><div class="sq-r-compare-grid">'+rankCard(x,r,true)+rankCard(y,s,true)+'</div>';
  }
  a.onchange=b.onchange=update;update();
 }
 function bind(mode,provider){
  cfg={mode,provider};
  const control=document.getElementById('sq-r-compare');
  if(control)control.onclick=()=>compare();
  if(!document.documentElement.dataset.sqResearchBound){
   document.documentElement.dataset.sqResearchBound='1';
   document.addEventListener('click',e=>{const el=e.target.closest?.('[data-sq-research]');if(el){e.preventDefault();openChapter(el.dataset.sqResearch)}});
  }
 }
 window.SQResearch={get,key,weight,studyWeight,rewardDifficulty,studyRank,mobileDifficulty,difficultyLabel,button,bind};
})();
