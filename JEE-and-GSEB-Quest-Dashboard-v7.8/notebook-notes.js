/* Optional lecture-to-notes helper. No accounts, API calls or progress writes. */
(()=>{
 'use strict';
 const notebookUrl='https://notebook.google.com/';
 const safe=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const icon='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4M3 12h4M3 17h4m5-9h5m-5 4h5m-5 4h3"/></svg>';
 function videoLink(raw){
  try{
   const u=new URL(String(raw??'').trim());
   if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.port)return '';
   const host=u.hostname.toLowerCase().replace(/^www\./,'');
   let id='';
   if(host==='youtu.be')id=u.pathname.split('/')[1];
   else if(['youtube.com','m.youtube.com','music.youtube.com'].includes(host)){
    if(u.pathname==='/watch')id=u.searchParams.get('v');
    else if(/^\/(shorts|live|embed)\//.test(u.pathname))id=u.pathname.split('/')[2];
   }
   return /^[A-Za-z0-9_-]{11}$/.test(id||'')?'https://www.youtube.com/watch?v='+id:'';
  }catch{return ''}
 }
 function prompt(mode,c){
  const exam=mode==='jee'?'JEE Main 2027':'GSEB HSC Science Class 12 Boards 2027';
  const subject=String(c.subject||''),chapter=String(c.name||''),topics=String(c.topics||c.detail||'').trim();
  const language=subject.startsWith('English')||subject==='Sanskrit';
  const writing=/grammar|writing|language skills|functions/i.test((c.group||'')+' '+chapter);
  const subjectPlan=subject==='Mathematics'?'Explain methods, assumptions and formula conditions; give worked examples with clear steps and alternative methods where helpful.':
   subject==='Physics'?'Explain laws, units, signs, assumptions, graphs and derivations. Use worked numericals and describe diagrams only if supported by the source.':
   subject==='Chemistry'?'Include balanced equations, mechanisms, reagents, conditions, exceptions, trends and numerical methods as relevant.':
   subject==='Biology'?'Include terminology, processes, comparisons, diagram-label checklists and examples. Flag any diagram not available in the source.':
   subject==='Computer'?'Explain key definitions, syntax, commands, code traces, output questions and concepts as appropriate; use the prescribed GSEB textbook conventions.':
   language&&writing?'Explain the prescribed grammar rules or writing format, clear examples, common mistakes and short practice exercises.':
   language?'Cover the text, themes, characters or ideas, key vocabulary, textual meanings, and extract/short-answer practice as relevant. Keep Sanskrit terms in the original script where useful, with English explanations.':'Explain central concepts and worked examples relevant to the chapter.';
  let lines=[
   'Act as my exam-focused study tutor. Create accurate, structured revision notes from the selected lecture/source(s).',
   'Exam: '+exam,'Subject: '+subject,'Chapter: '+chapter+(c.group?' ('+c.group+')':''),
   ...(topics?['Chapter scope to check against the source: '+topics]:[]),
   'Write explanations in clear English, even if the lecture is in Hindi or Hinglish. Keep technical terms, notation, equations and necessary original-language examples accurate.',
   'Focus only on this chapter, even if the source is a full-book or combined lecture.',
   '','Include:',
   '1. Essential concepts and definitions, organised by topic, with intuitive explanations.',
   '2. '+subjectPlan
  ];
  if(mode==='jee')lines.push(
   '3. A compact formula and result sheet, shortcuts and special cases, with conditions and limitations. Do not present a shortcut as universal.',
   '4. Typical JEE Main problem patterns, conceptual traps and common mistakes; show how to recognise the right method and solve representative problems step by step.',
   '5. Five original JEE Main-style MCQs/numerical-answer practice questions as appropriate, with a separate answer key and brief solutions. Do not label invented questions as PYQs.',
   '6. A one-page last-minute revision checklist of high-value concepts, formulas, exceptions and mistakes.'
  );
  else lines.push(
   '3. Exam-ready definitions, formulas, derivations, reactions, diagrams or writing formats wherever relevant; skip anything that does not apply to the subject.',
   '4. GSEB board-style answer structure: important points, steps and keywords. Do not invent official marks or marking schemes; use a scheme only when supported by an added official source.',
   '5. Five original board-style MCQs plus a few short or descriptive questions where relevant to the paper format (objective questions only for Computer if that is the format). Provide answers separately.',
   '6. A one-page last-minute revision sheet and a short list of textbook/past-paper topics I still need to check.'
  );
  lines.push('','Use source citations for claims and keep notes concise enough to revise. Clearly label generated practice questions. If the transcript does not cover an item, diagram, derivation or syllabus section, flag it as missing or uncertain instead of guessing. Do not invent citations, timestamps, exact PYQs or exam weightage. Finish with what I should verify in the official syllabus/textbook if the source is incomplete.');
  return lines.join('\n');
 }
 function button(mode,c,videos=[],options={}){
  const direct=videos.map(v=>({label:String(v.label||'Lecture'),url:videoLink(v.url)})).filter(v=>v.url);
  const payload={mode,chapter:{subject:c.subject,name:c.name,group:c.group||'',topics:c.topics||c.detail||''},videos:direct,sourceLabel:options.sourceLabel||""};
  return '<button type="button" class="sq-note-trigger'+(options.compact?' sq-note-compact':'')+'" title="NotebookLM study prompt and lecture" data-sq-notes="'+safe(JSON.stringify(payload))+'">'+icon+'<span>'+ (options.compact?'AI notes':'NotebookLM notes') +'</span><span aria-hidden="true" class="sq-note-arrow">↗</span></button>';
 }
 let dialog=null,returnFocus=null;
 function ensureDialog(){
  if(dialog)return dialog;
  dialog=document.createElement('dialog');dialog.className='sq-note-dialog';
  dialog.setAttribute('aria-labelledby','sq-note-title');document.body.appendChild(dialog);
  dialog.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})});
  dialog.addEventListener('click',e=>{if(e.target===dialog){
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  }});
  return dialog;
 }
 function fallbackCopy(value){
  const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');
  field.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
  dialog.append(field);field.select();
  let success=false;try{success=document.execCommand('copy')}catch{}
  field.remove();return success;
 }
 async function copy(value){
  if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(value);return true}catch{}}
  return fallbackCopy(value);
 }
 function show(payload,trigger){
  const {mode,chapter,videos,sourceLabel}=payload;
  if(!chapter?.name||!['jee','boards'].includes(mode))return;
  const d=ensureDialog();returnFocus=trigger;
  const unique=videos.filter((v,i)=>videos.findIndex(x=>x.url===v.url)===i);
  d.innerHTML='<div class="sq-note-head"><div><div class="sq-note-kicker">'+icon+' AI revision notes</div><h2 id="sq-note-title">'+safe(chapter.name)+'</h2><p>'+safe(mode==='jee'?'JEE Main · '+chapter.subject:'GSEB Boards · '+chapter.subject)+'</p></div><button class="sq-note-close" type="button" aria-label="Close notes">×</button></div>'+
   '<div class="sq-note-content">'+
   (unique.length?'<label class="sq-note-label" for="sq-note-video">Lecture</label><select id="sq-note-video">'+unique.map(v=>'<option value="'+safe(v.url)+'">'+safe(v.label)+'</option>').join('')+'<option value="custom">Use another YouTube lecture</option></select>':'<p class="sq-note-hint">Choose a video from YouTube'+(sourceLabel?' ('+safe(sourceLabel)+')':'')+', then paste its link below.</p>')+
   '<div class="sq-note-custom" '+(unique.length?'hidden':'')+'><label class="sq-note-label" for="sq-note-custom-url">YouTube video URL</label><input type="url" id="sq-note-custom-url" placeholder="https://www.youtube.com/watch?v=…" autocomplete="off" spellcheck="false"></div>'+
   '<button type="button" class="sq-note-primary">1. Copy lecture &amp; open NotebookLM ↗</button>'+
   '<p class="sq-note-hint">Paste the copied link into Add sources. Then return here and copy the study prompt into the notebook chat.</p>'+
   '<div class="sq-note-actions"><button type="button" class="sq-note-copy-prompt">2. Copy study prompt</button><a href="'+notebookUrl+'" target="_blank" rel="noopener noreferrer">Open NotebookLM ↗</a></div>'+
   '<details class="sq-note-preview"><summary>View study prompt</summary><textarea class="sq-note-prompt" readonly aria-label="Chapter-specific study prompt"></textarea></details>'+
   '<p class="sq-note-status" role="status" aria-live="polite" hidden></p><textarea class="sq-note-fallback" aria-label="Text to copy manually" readonly hidden></textarea>'+
   '<p class="sq-note-caption">Public captioned videos are supported. Check AI notes and equations against your textbook or lecture.</p></div>';
  const q=s=>d.querySelector(s),studyPrompt=prompt(mode,chapter);
  q('.sq-note-prompt').value=studyPrompt;
  const status=(message,value='')=>{
   q('.sq-note-status').textContent=message;q('.sq-note-status').hidden=false;
   const fallback=q('.sq-note-fallback');fallback.hidden=!value;fallback.value=value;
   if(value){fallback.focus();fallback.select()}
  };
  q('.sq-note-close').onclick=()=>d.close();
  const select=q('#sq-note-video');
  if(select)select.onchange=()=>{q('.sq-note-custom').hidden=select.value!=='custom';q('.sq-note-status').hidden=true;q('.sq-note-fallback').hidden=true;if(select.value==='custom')q('#sq-note-custom-url').focus()};
  q('.sq-note-primary').onclick=async()=>{
   const url=videoLink(select&&select.value!=='custom'?select.value:q('#sq-note-custom-url').value);
   if(!url){status('Paste a link to an individual YouTube video, not a search page or playlist.');q('#sq-note-custom-url').focus();return}
   if(!(await copy(url))){status('Clipboard access unavailable. Copy this link manually, then open NotebookLM.',url);return}
   status('Lecture URL copied. Paste it into Add sources in NotebookLM.');
   window.open(notebookUrl,'_blank','noopener,noreferrer');
  };
  q('.sq-note-copy-prompt').onclick=async()=>{
   if(await copy(studyPrompt))status('Study prompt copied. Paste it into the NotebookLM chat after adding the lecture.');
   else status('Clipboard access unavailable. Copy this study prompt manually.',studyPrompt);
  };
  if(!d.open)d.showModal();
 }
 document.addEventListener('click',event=>{
  const trigger=event.target.closest?.('[data-sq-notes]');
  if(!trigger)return;
  try{show(JSON.parse(trigger.dataset.sqNotes),trigger)}catch(e){console.warn('NotebookLM helper could not open',e)}
 });
 window.SQNotebookNotes={button,prompt,videoLink};
})();
