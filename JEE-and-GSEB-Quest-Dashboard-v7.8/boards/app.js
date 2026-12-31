
"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key="gsebBoardsQuest2027_v1";
const defaults=()=>({version:1,profile:null,status:{},quests:{},practicalPrep:{},logs:[],catches:[],claimedLevel:1});
let state=defaults();
try{const s=JSON.parse(localStorage.getItem(key)||"null");if(s?.version===1)state={...defaults(),...s}}catch(e){}
const validProfile=p=>p&&["Mathematics","Biology"].includes(p.stream)&&["Computer","Sanskrit"].includes(p.elective)&&["English FL","English SL"].includes(p.english);
if(!validProfile(state.profile))state.profile=null;
if(!Array.isArray(state.catches))state.catches=[];if(!Number.isFinite(state.claimedLevel))state.claimedLevel=1;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(e){console.warn("Progress storage unavailable",e)}};
const name=s=>s.startsWith("English")?"English":s==="Mathematics"?"Mathematics":s;
const code={Chemistry:"052",Physics:"054",Mathematics:"050",Biology:"056","English FL":"006","English SL":"013",Computer:"331",Sanskrit:"129"};
const pcode={Chemistry:"053",Physics:"055",Biology:"057",Computer:"332"};
const subjects=()=>state.profile?["Chemistry",state.profile.english,"Physics",state.profile.stream,state.profile.elective]:[];
const statusOptions=["Not assessed","Not started","Weak","Moderate","Mostly done","Just revision","Strong"];
const values={"Not assessed":0,"Not started":0,Weak:20,Moderate:50,"Mostly done":75,"Just revision":90,Strong:100};
const priorities={"Not assessed":2.7,"Not started":3.3,Weak:3,Moderate:2,"Mostly done":1.1,"Just revision":.7,Strong:.2};
const diff={Low:1,Medium:2,High:3};
// Stable, readiness-aware assignments. The same 3 saved goal IDs apply to both routes.
// Changing readiness only changes future instructions; it never creates extra XP-bearing goals.
const isQuickQuest=c=>["Strong","Just revision"].includes(c.status);
function questVariant(c,slot,options){
 let h=2166136261;for(const ch of c.subject+"|"+c.name+"|"+slot){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}
 return options[(h>>>0)%options.length];
}
function questGoalMarkup(c,isDone,renderGoal){
 const ids=[0,1,2],completed=ids.filter(isDone),pending=ids.filter(i=>!isDone(i));
 if(!isQuickQuest(c)||!pending.length)return ids.map(renderGoal).join("");
 const active=renderGoal(pending[0]);
 return active+(completed.length?`<details class="quest-round-history"><summary>${completed.length} completed revision objective${completed.length===1?"":"s"}</summary>${completed.map(renderGoal).join("")}</details>`:"");
}
function tasks(c){
 const variant=(slot,...options)=>questVariant(c,slot,options);
 const n={Low:6,Medium:9,High:12}[window.SQResearch.rewardDifficulty("boards",c)]||9,language=c.subject.startsWith("English")||c.subject==="Sanskrit",writing=/grammar|writing|language skills|functions/i.test(c.group||"")||/writing|grammar/i.test(c.name);
 if(c.mode==="mock")return ["Review the experiment aim, apparatus and procedure.","Rehearse the assigned experiment or program; record observations.","Check precautions, calculations, journal and viva questions."];
 if(c.mode==="practical")return ["Correct your mock practical mistakes.","Rehearse the assigned experiment or program independently.","Final-check your journal, results and viva preparation."];
 if(isQuickQuest(c)){
  if(language&&writing)return [variant(0,"Complete 5 grammar or language-use questions from a past paper.","Attempt 5 short language exercises without notes."),variant(1,"Complete 5 different grammar items or one prescribed writing-format question.","Write one timed answer in the required format, or complete 5 new exercises."),variant(2,"Check the corrections and retry 3 missed grammar or format items.","Review common errors; write 3 corrected examples without notes.")];
  if(language)return [variant(0,"Answer 5 short board-style textbook or past-paper questions.","Recall the text, then answer 5 short questions without notes."),variant(1,"Attempt 5 new extract, comprehension or translation questions, as relevant.","Write 5 brief answers or translations from a different part of the text."),variant(2,"Correct errors and retest yourself on 3 key questions.","Recall the key meanings or ideas and write 3 accurate answers from memory.")];
  if(c.subject==="Computer")return [variant(0,"Solve 5 board MCQs without checking the textbook.","Attempt 5 previous-year MCQs and note your uncertain answers."),variant(1,"Try 5 new concept, syntax or output MCQs as relevant.","Answer 5 different chapter MCQs under a short timer."),variant(2,"Correct your mistakes and solve 3 fresh MCQs.","Review the rules behind wrong answers, then retry 3 questions.")];
  if(c.subject==="Biology")return [variant(0,"Attempt 5 board MCQs or short questions from memory.","Answer 5 quick board-style questions without notes."),variant(1,"Solve 5 different questions; label a relevant diagram if the topic has one.","Try 5 new past-paper questions, including processes or terminology."),variant(2,"Review missed terms or diagram labels, then answer 3 new questions.","Correct the misses and recall 3 essential facts or processes.")];
  return [variant(0,"Solve 5 past-paper questions without notes.","Attempt 5 timed board-style questions, showing steps where needed."),variant(1,"Solve 5 new board questions from a different subtopic.","Try 5 different MCQs or written questions; check the method."),variant(2,"Correct your missed questions and solve 3 fresh ones.","Recall the key formulas, concepts or reactions and retry 3 questions.")];
 }
 if(language&&writing)return [
  variant(0,"Review the prescribed grammar rules or writing formats and make a checklist.","Study 2 model answers or examples; identify the required structure.","Revise the language rules and note recurring format or usage mistakes."),
  variant(1,`Complete ${n} grammar or language items, or 2 prescribed writing tasks, as relevant.`,`Practise a past-paper section with ${n} short items or 2 full-format answers.`),
  variant(2,"Check your answers against the prescribed format and correct every error.","Rewrite the weakest response or redo 3 missed language questions without hints.")];
 if(language)return [
  variant(0,"Read the prescribed text closely; summarise its main ideas, meanings or themes.","Read the chapter or poem and note central events, vocabulary and key lines.","Revisit the text and prepare a short recall sheet of its important details."),
  variant(1,`Answer ${n} board-style short questions, extracts or translations as relevant.`,`Practise ${n} textbook or board questions using clear, accurate answers.`),
  variant(2,"Correct language errors and rewrite 3 weak answers using accurate textual details.","Recall the important meanings or themes, then redo 3 of the difficult questions.")];
 if(c.subject==="Computer")return [
  variant(0,"Read the textbook and build a concise sheet of key terms, commands or concepts.","Study the chapter and work through examples or code traces where relevant.","Review important definitions and syntax; note differences between related concepts."),
  variant(1,`Attempt ${n} board MCQs, mixing theory and output or syntax questions where relevant.`,`Solve ${n} MCQs from the textbook exercises and past papers.`),
  variant(2,"Identify why each wrong option is incorrect and retry the missed MCQs.","Revisit the confusing definitions or syntax and answer 3 fresh MCQs.")];
 if(c.subject==="Biology")return [
  variant(0,"Study the textbook and make a short sheet of terms, processes and relevant diagrams.","Read the chapter and reconstruct its main processes from memory.","Prepare a concept map of the key structures, functions and relationships."),
  variant(1,`Attempt ${n} board MCQs or written questions, including diagram-based items where relevant.`,`Solve ${n} previous-year or textbook questions from different subtopics.`),
  variant(2,"Correct the missed terminology and labels; redraw a relevant diagram or revise 3 answers.","Check the marking points, then rewrite 3 difficult answers accurately.")];
 if(c.subject==="Physics")return [
  variant(0,"Study the textbook and make a formula sheet with units and conditions.","Review the key laws and derivations; reconstruct one representative example.","Understand the major concepts and note the diagrams or relations you need to remember."),
  variant(1,`Practise ${n} board MCQs and written or numerical questions across the chapter.`,`Solve ${n} textbook and past-paper questions, showing the steps needed for marks.`),
  variant(2,"Check units, derivation steps and missed marking points; redo 3 questions.","Correct wrong calculations or concepts and rewrite 3 answers clearly.")];
 if(c.subject==="Mathematics")return [
  variant(0,"Review the theorem, formulas and textbook examples; write a short method sheet.","Study 2 representative worked examples and reproduce them independently.","Revisit the main methods and list when to use each one."),
  variant(1,`Solve ${n} textbook and board-paper problems, including written steps.`,`Attempt ${n} mixed questions with no worked-solution hints.`),
  variant(2,"Redo the incorrect solutions and check that each step would earn marks.","Review algebra or method mistakes and solve 3 of the hardest questions again.")];
 return [
  variant(0,"Study the chapter in the textbook; note key reactions, facts or formulas.","Review the main concepts and build a short recall sheet with important examples.","Revisit the textbook explanations and organise essential trends, methods or reactions."),
  variant(1,`Attempt ${n} board MCQs and short or descriptive questions as relevant.`,`Solve ${n} chapter questions from textbook exercises and past board papers.`),
  variant(2,"Correct all mistakes and rewrite 3 answers using the required equations or keywords.","Check reaction conditions, units or marking points; retry the missed questions.")];
}
const entries=(mode="theory",ss=subjects())=>ss.flatMap(subject=>(mode!=="theory"?practicals[subject]||[]:syllabus[subject]||[]).map((c,i)=>{
 const index=c.originalIndex??i,id=mode+"::"+subject+"::"+index,item={...c,subject,mode,index,id,status:state.status[id]||"Not assessed"};
 const r=mode==="theory"?window.SQResearch.get("boards",item):null;if(r){item.difficulty=r.difficulty;item.priority=r.priority}return item;
}));
// Direct YouTube links checked against public video titles/descriptions in December 2026.
// View counts are rounded snapshots, not a live YouTube feed.
const videoCatalog={};
const watch=(id,channel,views,kind="Chapter one-shot",t=0)=>({id,channel,views,kind,t});
function mapVideos(subject,items,channel){videoCatalog[subject]={};items.forEach(([id,views,kind,t],i)=>{if(id&&syllabus[subject][i])videoCatalog[subject][syllabus[subject][i].name]=[watch(id,channel,views,kind,t)]})}
const nt="Next Toppers · 12th Science", pw="NCERT Wallah", dear="Dear Sir", flex="Flexy Teacher";
mapVideos("Chemistry",[
 ["wLE1BT_wDo4","4.7M"],["GuML-l3I7IQ","1.7M","Rapid revision"],["Sag2IkxobkA","1.1M","Rapid revision"],["KG5t1LDP63U","2.7M"],["HjW525Oqb_g","2.5M"],["CyC5v-5a1-4","3.7M"],["7yCbbjWrE6A","1.6M"],["tfM6-iEd6Ac","1.2M"],["wc0_IIyLqTc","844K"],["qew8jac0z7g","1.5M"]
],nt);
mapVideos("Physics",[
 ["nDUpKE0pWJE","719K","25-min rapid revision"],["wKBMy5jPXxs","352K"],["Swg0bDvRvQo","358K"],["zE5_w0xi9xE","286K","Rapid revision"],["YNgcF0mMKSg","233K"],["jUlybN1-Bys","246K"],["TmkQRcytaxk","218K"],["0usnal1wDew","199K","Rapid revision"],["XukujZ2f0TE","389K"],["goUfu2zcvLs","233K","Rapid revision"],["0CiFQP2dNJk","199K","Rapid revision"],["EDsJpOIx4sU","172K","35-min revision"],["I4Q5TUXVlxs","148K","29-min revision"],["W3-xzKartaA","277K","Rapid revision"]
],nt);
mapVideos("Mathematics",[
 ["GyNe-4asNgE","932K"],["Djife9uhmkM","889K"],["4e4xqoYdylo","1.2M"],["0AVQoPxFlCc","260K"],["HG4M27VaM5Y","505K"],["m2TSPZOTw50","879K"],["MT2VtVznb-8","1.4M"],["YAdRd9ErCz8","361K"],["eIWyfpXQn2Q","290K"],["u_kYr_rVK9E","997K"],["9ateilXQNsU","196K"],["ftSbCp2i1y4","558K"],["oqQDUjpI4BU","972K"]
],pw);
mapVideos("Biology",[
 ["bJyyUSEH_ao","2.2M"],["ZfIqkLKyvBo","1.6M"],["iUrP6J2NfHY","923K"],["NyHhIWm3B-g","629K"],["R_EkwKXvslk","512K"],["UhNT6wM9sng","1.1M"],["uySMYvvV1H4","1.4M"],["Z0P6lgBxEY8","534K"],["mIlGZyFx_H0","178K"],["lPPj-OJaiwY","776K"],["Bb428wu6_Pg","306K"],["042LD-Xnt3A","937K"],["AwprWoMGoaQ","248K"]
],pw);
videoCatalog.Physics["Electric Charges and Fields"].push(watch("PKE3NhcOays",nt,"1.1M","Full chapter one-shot"));
videoCatalog["English FL"]={};
const poemStarts=[90,1938,3695,5681,7910],vistasStarts=[51,1034,1696,2110,2820,3390];
let pi=0,vi=0;
for(const c of syllabus["English FL"]){
 if(c.group==="Flamingo")videoCatalog["English FL"][c.name]=[watch("UHVUdfcRL8w",dear,"710K","Flamingo book one-shot")];
 else if(c.group==="Poems")videoCatalog["English FL"][c.name]=[watch("2xuLim72YTU","Sunil Panda · The Educator","162K","Poem revision (chapter timestamp)",poemStarts[pi++])];
 else if(c.group==="Vistara · supplementary reader"&&vi<6)videoCatalog["English FL"][c.name]=[watch("5_XqxvBIKIY",dear,"3.5M","Vistas story revision (chapter timestamp)",vistasStarts[vi++])];
 else if(c.name==="Writing Skills")videoCatalog["English FL"][c.name]=[watch("xEvIAificGc",dear,"3.2M","Writing formats · use GSEB prescribed formats only")];
}
videoCatalog["English SL"]={};
mapVideos("Computer",[
 ["d-nrZlthET0","2.3K","GSEB English-medium chapter"],["Bct0kCb95PU","667","GSEB English-medium chapter"],["93NQT-ipqWg","315","GSEB English-medium chapter"],["CdufnEqumCQ","930","GSEB English-medium chapter"],["kD_JN6S6o_Y","1K","GSEB English-medium chapter"],["w5AZiitvPgU","1.5K","GSEB English-medium chapter"],["XZ8fprOXCUo","1.5K","GSEB English-medium chapter"],["HVKrMFupDHg","248","GSEB English-medium chapter"],[null],["icbTgADfGFM","140","GSEB English-medium chapter"]
],flex);
videoCatalog.Sanskrit={};
const fullMarathons={
 Chemistry:[watch("Oj52Aec5d38",nt,"577K","Full Chemistry board marathon")],
 Physics:[watch("bplDwHQXspQ",nt,"250K","Full Physics board marathon")],
 Mathematics:[watch("wzTWDunekwU",nt,"166K","Full Maths board marathon"),watch("nbruaXpyTjk",pw,"2M","Maths book 1 marathon"),watch("mgsOU4kHZK8",pw,"859K","Maths book 2 marathon")],
 Biology:[watch("EukMASapbQk",nt,"77K","Full Biology board marathon")]
};
// v8.6: two direct, chapter-matched science lecture providers; no Gujarati-medium routes.
const scienceSubjects=new Set(["Chemistry","Physics","Mathematics","Biology"]);
function addAlternatives(subject,channel,items){
 items.forEach((entry,i)=>{
  const [id,kind]=typeof entry==="string"?[entry,"Chapter one-shot"]:entry;
  const chapter=syllabus[subject][i];
  if(chapter&&id)(videoCatalog[subject][chapter.name]??=[]).push(watch(id,channel,"",kind));
 });
}
addAlternatives("Chemistry",pw,[
 "rAchBEU49SQ","94Gq-VdBoAY","C0ctzb1sQoo","atz_SW4Ovg8","RgEnbei373Q","2GT9GM7k9_k","Eb2fM6QRFzw","uxZlQlbrvmw","_ICiy7jCaCQ","kFxwfHcyY4M"
]);
addAlternatives("Physics",pw,[
 "9nU2YZ2HVPA","2tG-hx2JHr8","vUCDSDWyX4c","lYqCUYI9D7Y","lWbUXCr3FOk","9rPnWjacpWY","U2jk7mvlnvI","u3xjIJeydZg","V3JXWwBXv-4","-xZ_CO3axoU","7naR68Z6xEs",["YuU3gaY34dI","Atoms & Nuclei one-shot"],["YuU3gaY34dI","Atoms & Nuclei one-shot"],"XGc2OCsjIdk"
]);
addAlternatives("Mathematics",nt,[
 ["GuCCuLbcSho","Combined chapter revision"],["GuCCuLbcSho","Combined chapter revision"],"IGRkeEuYIdM","yh0_kxyBPNk","4QHCF6nUxEk","3czseEZaHss",["5CDjSgPpq60","Combined chapter revision"],["5CDjSgPpq60","Combined chapter revision"],"ridiz1JFyYM","GE2eugP2928","AxcLk3RA3-4","3C9k-tJRlzs","w5bwS2CDxv4"
]);
addAlternatives("Biology",nt,[
 "Amu0xgVZqSk","eTdddRChf8k","pPUJa885Tqc","x3P5hUbKudw","SRrd2z1mfos","y0sM7NF7-nA","wWFXEWWxaiY","TOGM4upgEEU","VwmRRgHeeds","6fIkO93oq2g","zpleoOVh1sU","dggIrBKRuLQ","1UlDTgzjkBk"
]);
const videoUrl=v=>"https://www.youtube.com/watch?v="+v.id+(v.t?"&t="+v.t+"s":"");
const videoLinks=(videos,showChannel=true,c=null)=>videos.map(v=>`<div class="sq-lecture-row"><a class="video-link" href="${esc(videoUrl(v))}" target="_blank" rel="noopener noreferrer"><b>▶ ${esc(v.kind)} ↗</b> <span class="small">${showChannel?"· "+esc(v.channel):""}${v.views?" · ~"+esc(v.views)+" views":""}</span></a>${c?(window.SQNotebookNotes?.button("boards",c,[{label:v.channel+" · "+v.kind,url:videoUrl(v)}],{compact:true,sourceLabel:v.channel+" · "+v.kind})||""):""}</div>`).join("");
function lectureChoices(c){
 const videos=videoCatalog[c.subject]?.[c.name]||[];
 if(!scienceSubjects.has(c.subject))return videoLinks(videos,true,c);
 return '<div class="lecture-choices">'+[[nt,"Next Toppers"],[pw,"PW · NCERT Wallah"]].map(([channel,label])=>{
  const list=videos.filter(v=>v.channel===channel);
  return list.length?'<div class="lecture-provider"><b>'+esc(label)+'</b>'+videoLinks(list,false,c)+'</div>':"";
 }).join("")+'</div>';
}
function notebookButton(c){
 const videos=(videoCatalog[c.subject]?.[c.name]||[]).map(v=>({label:v.channel+" · "+v.kind,url:videoUrl(v)}));
 return window.SQNotebookNotes?.button("boards",c,videos)||"";
}
function recommendedVideos(c){
 const videos=videoCatalog[c.subject]?.[c.name]||[];
 return '<div class="video-recs"><b>Lectures &amp; AI notes</b>'+ (videos.length?lectureChoices(c)+'<div class="small">'+(scienceSubjects.has(c.subject)?"Hindi/Hinglish NCERT-based board lectures. Follow your GSEB textbook and exam pattern.":c.subject==="Computer"?"GSEB English-medium reference.":"Board English reference; follow the prescribed GSEB text and writing formats.")+' · View counts, where shown, checked Dec 2026.</div>':'<div class="small">Feature not available yet</div>')+(videos.length?"":notebookButton(c))+'</div>';
}
function videoLibraryRender(){
 $("videoLibrary").innerHTML=subjects().map(subject=>{
  const items=entries("theory",[subject]).filter(c=>videoCatalog[subject]?.[c.name]?.length);
  return `<details class="video-subject"><summary><b>${esc(name(subject))}</b><span class="count">${items.length} units with video resources</span></summary><div class="video-subject-content">${(fullMarathons[subject]||[]).length?'<div class="video-recs"><b>Full syllabus revision</b>'+videoLinks(fullMarathons[subject])+'</div>':''}${items.map(c=>'<div class="video-library-row"><strong>'+esc(chapterTitle(c))+'</strong>'+lectureChoices(c)+'</div>').join("")||'<p class="note">Feature not available yet</p>'}</div></details>`;
 }).join("");
}

const chapterTitle=c=>c.chapterNumber?"Chapter "+c.chapterNumber+" · "+c.name:c.name;
const englishGroups=subject=>[...new Set((syllabus[subject]||[]).map(c=>c.group))];
const selectedEnglishSections={};
const englishSection=subject=>{const groups=englishGroups(subject);return groups.includes(selectedEnglishSections[subject])?selectedEnglishSections[subject]:groups[0]};
const englishSectionLabel=group=>group==="Vistara · supplementary reader"?"Vistara":group;
function renderEnglishTabs(id,subject){
 const root=$(id), visible=subject?.startsWith("English");
 root.hidden=!visible;
 if(!visible){root.innerHTML="";return}
 const section=englishSection(subject);
 root.innerHTML='<span class="english-tabs-label">English sections</span><div class="english-tabs-row">'+englishGroups(subject).map(group=>`<button type="button" class="tab ${group===section?"active":""}" data-english-group="${esc(group)}" aria-pressed="${group===section}" title="${esc(group)}">${esc(englishSectionLabel(group))}</button>`).join("")+'</div>';
 root.querySelectorAll("[data-english-group]").forEach(button=>button.onclick=()=>{
  selectedEnglishSections[subject]=button.dataset.englishGroup;
  mapRender();
  [...root.querySelectorAll("[data-english-group]")].find(b=>b.dataset.englishGroup===button.dataset.englishGroup)?.focus({preventScroll:true});
 });
}
const all=()=>entries("theory");
const pct=c=>values[c.status]??0;
const mean=arr=>arr.length?Math.round(arr.reduce((a,c)=>a+pct(c),0)/arr.length):0;
// A skipped assessment leaves a common baseline factor, so unassessed chapters are assigned by difficulty and syllabus order.
const score=c=>(priorities[c.status]??priorities["Not assessed"])*window.SQResearch.studyWeight(window.SQResearch.get("boards",c));
const goalKey=(c,i)=>c.id+"::"+i;
const done=c=>[0,1,2].filter(i=>state.quests[goalKey(c,i)]===true).length;
function migrateResearchRewards(){
 if(state.researchRewardsVersion===1 && state.researchRates && typeof state.researchRates==="object")return;
 const rates={};
 for(const [subject,chapters] of Object.entries(syllabus))chapters.forEach((c,i)=>{
  const id="theory::"+subject+"::"+(c.originalIndex??i);
  if([0,1,2].some(j=>state.quests[id+"::"+j]===true))rates[id]=({Low:5,Medium:10,High:20}[c.difficulty]??10);
 });
 state.researchRates=rates;state.researchRewardsVersion=1;save();
}
const xpPer=c=>{const old=state.researchRates?.[c.id];return [5,10,20].includes(old)?old:({Low:5,Medium:10,High:20}[window.SQResearch.rewardDifficulty("boards",c)]??10)};
function lockResearchRate(c){if(c&&state.researchRates&&![5,10,20].includes(state.researchRates[c.id])){state.researchRates[c.id]=xpPer(c);save()}}

const missionBonus=c=>xpPer(c)*9;
const maxMissionXP=c=>xpPer(c)*3+missionBonus(c);
const missionXP=c=>done(c)*xpPer(c)+(done(c)===3?missionBonus(c):0);
const indiaDate=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
function todayISO(){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",day:"2-digit",month:"2-digit",year:"numeric"}).formatToParts(new Date());return ["year","month","day"].map(k=>p.find(x=>x.type===k).value).join("-")}
const fmt=d=>new Date(d+"T12:00:00+05:30").toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"short",year:"numeric",weekday:"short"});
const days=d=>Math.round((Date.parse(d+"T00:00:00+05:30")-Date.parse(todayISO()+"T00:00:00+05:30"))/86400000);
const phaseNames={pre:"Pre-board theory",mock:"Mock practicals",prac:"Board practicals",board:"Board theory"};
function exams(){
 const ss=subjects(), selected=state.profile, has=s=>ss.includes(s), english=selected.english;
 const e=(phase,subject,date,time,note="",extra={})=>({phase,subject,date,time,note,...extra});
 const pre=[e("pre","Physics","2027-01-04","7:45–11:00 AM"),e("pre",english,"2027-01-05","7:45–11:00 AM"),e("pre","Chemistry","2027-01-06","7:45–11:00 AM"),e("pre",selected.elective,"2027-01-07",selected.elective==="Computer"?"8:00–10:00 AM":"7:45–11:00 AM"),e("pre",selected.stream,"2027-01-08","7:45–11:00 AM")];
 const mock=[["Computer","2027-01-09"],["Physics","2027-01-11"],["Chemistry","2027-01-12"],["Biology","2027-01-13"]].filter(([s])=>has(s)).map(([s,d])=>e("mock",s,d,"9:00 AM–noon (confirm)","School sheet prints 12:00 AM as the end time; noon appears intended. Report at 8:15 AM."));
 const prac=["Physics","Chemistry","Biology"].filter(has).map(s=>e("prac",s,"2027-02-05","From 5 February · exact slot TBA","Board practical exams commence 5 February; confirm your subject-specific date and time with school.",{window:true}));if(has("Computer"))prac.push(e("prac","Computer",null,"School-conducted · date TBA","School submits practical marks by 25 February 2027; this deadline is not your exam date.",{deadline:"2027-02-25"}));
 const board=[e("board","Physics","2027-03-02","3:00–6:30 PM"),e("board","Chemistry","2027-03-04","3:00–6:30 PM"),e("board",selected.stream,selected.stream==="Biology"?"2027-03-08":"2027-03-12","3:00–6:30 PM"),e("board",english,english==="English FL"?"2027-03-15":"2027-03-16","3:00–6:30 PM"),e("board",selected.elective,selected.elective==="Computer"?"2027-03-18":"2027-03-19",selected.elective==="Computer"?"3:00–5:15 PM":"3:00–6:30 PM")];
 return [...pre,...mock,...prac,...board];
}
// One countdown, based on the first dated exam in each phase for the selected subjects.
function nextMilestone(records,today=todayISO()){
 const starts=Object.keys(phaseNames).map(phase=>records.filter(e=>e.phase===phase&&e.date).sort((a,b)=>a.date.localeCompare(b.date))[0]).filter(Boolean);
 return starts.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date))[0]||null;
}
function milestoneRender(){
 if(!state.profile)return;
 const records=exams(),next=nextMilestone(records);
 if(next){
  const remaining=days(next.date);
  $("milestoneDays").textContent=remaining===0?"Today":remaining+" "+(remaining===1?"day":"days");
  $("milestoneName").textContent=phaseNames[next.phase];
  $("milestoneDate").textContent=(next.window?"From ":"")+fmt(next.date);
 }else{
  const remainingPapers=records.some(e=>e.phase==="board"&&e.date>=todayISO());
  $("milestoneDays").textContent=remainingPapers?"Boards underway":"Exams complete";
  $("milestoneName").textContent=remainingPapers?"Board theory":"All dated exam phases finished";
  $("milestoneDate").textContent=remainingPapers?"See Exam Checkpoints for your remaining papers.":"";
 }
}
function nextExam(){return exams().filter(e=>e.date&&days(e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0]||null}
function examLabel(e){return name(e.subject)+(e.phase==="mock"||e.phase==="prac"?" Practical":"")+(e.subject.startsWith("English")?" ("+e.subject.split(" ")[1]+")":"")}
function examDescription(e){return e.date?(e.window?"From ":"")+fmt(e.date):"Date to be announced"}
function examList(){
 const next=nextExam();
 $("examList").innerHTML=Object.entries(phaseNames).map(([phase,label])=>{const records=exams().filter(e=>e.phase===phase);let notes=phase==="pre"?"Report 7:30 AM. School will not conduct reassessment for absentees. Chapter-wise scope not specified in the date sheet; confirm any exclusions with school.":phase==="mock"?"Report 8:15 AM in school uniform. Bring practical materials and wear a lab coat for Physics, Chemistry and Biology. The PDF prints 12:00 AM as the end time; confirm the likely noon end with school.":phase==="prac"?"Exact individual practical dates and times are not provided by the board notice. Computer practical is school-conducted.":"Reach exam centre as instructed by your hall ticket; dates and sessions are from the supplied official science-stream timetable.";return `<div class="exam-group"><div class="subjecthead"><h3>${label}</h3><span class="count">${records.length} subjects</span></div><p class="note">${notes}</p>${records.map(e=>`<div class="exam-row ${e.date&&days(e.date)<0&&!e.window?"past":""} ${next&&next.phase===e.phase&&next.date===e.date?"next":""}"><div><b>${esc(examLabel(e))}</b> <span class="tag">${e.phase==="mock"||e.phase==="prac"?pcode[e.subject]:code[e.subject]}</span><div class="small">${esc(e.time)}</div>${e.note?`<div class="small">${esc(e.note)}</div>`:""}</div><div class="date">${esc(examDescription(e))}${e.date&&days(e.date)>=0&&!e.window?`<div class="small">${days(e.date)===0?"Today":days(e.date)+" days left"}</div>`:""}</div></div>`).join("")}</div>`}).join("");
 $("nextCheckpoint").innerHTML=next?`<div class="mini-label">${phaseNames[next.phase]}</div><div class="v">${esc(examLabel(next))}</div><div>${esc(examDescription(next))} · ${esc(next.time)}</div>`:"<p>All dated theory checkpoints have passed. Review your completed objectives.</p>";
}
let active="Chemistry", boostIndex=0;
function showPage(page){if(!state.profile||assessmentBlocked())return;document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));window.scrollTo({top:0,behavior:"smooth"});if(page==="leaderboard"){leaderboardRender();leaderboardSync(true)}}
document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>{if(b.dataset.page==="quests"){resetQuestView();questRender()}showPage(b.dataset.page)});
document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{if(b.dataset.jump==="quests"){resetQuestView();questRender()}showPage(b.dataset.jump)});
function openSetup(){document.body.classList.remove("assessment-locked");assessmentVisible=false;const p=state.profile;$("dashboard").hidden=true;$("setup").hidden=false;$("settingsBtn").hidden=true;$("cancelSetup").hidden=!p;for(const r of $("setupForm").querySelectorAll("input"))r.checked=p?.[r.name]===r.value}
function openDashboard(){if(!state.profile){openSetup();return}migrateResearchRewards();$("setup").hidden=true;$("dashboard").hidden=false;$("settingsBtn").hidden=false;if(!subjects().includes(active))active="Chemistry";$("questSubject").innerHTML='<option value="all">All selected subjects</option>'+subjects().map(s=>`<option value="${esc(s)}">${esc(name(s))}</option>`).join("");render()}
$("settingsBtn").onclick=openSetup;$("cancelSetup").onclick=openDashboard;
$("setupForm").onsubmit=e=>{e.preventDefault();const p=Object.fromEntries(new FormData(e.target));if(!validProfile(p))return;state.profile=p;save();active="Chemistry";openDashboard();showPage("home")};
$("filter").innerHTML='<option value="all">All statuses</option>'+statusOptions.map(s=>`<option>${s}</option>`).join("");
function mapRender(){
 const ss=subjects(),mode="theory";
 $("tabs").innerHTML=ss.map(s=>`<button class="tab ${s===active?"active":""}" data-sub="${esc(s)}">${esc(name(s))}</button>`).join("");
 document.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>{active=b.dataset.sub;mapRender()});
 renderEnglishTabs("englishMapTabs",active);
 let list=entries(mode,[active]).filter(c=>!active.startsWith("English")||c.group===englishSection(active));
 const ordered=[...list].sort((a,b)=>Number(done(a)===3)-Number(done(b)===3)||score(b)-score(a));
 const ranks=new Map(ordered.filter(c=>done(c)!==3).map((c,i)=>[c.id,i+1]));
 const sort=$("sort").value;
 let arr=(sort==="syllabus"?list:ordered).filter(c=>chapterTitle(c).toLowerCase().includes($("search").value.toLowerCase())&&($("filter").value==="all"||c.status===$("filter").value));
 if(sort==="name")arr.sort((a,b)=>a.name.localeCompare(b.name));else if(sort==="difficulty")arr.sort((a,b)=>diff[a.difficulty]-diff[b.difficulty]);
 $("mapTitle").textContent=mode!=="theory"?(mode==="mock"?"Mock practical checklist":"Board practical checklist"):"Chapter checklist";
 $("chapterCount").textContent=`${list.length} ${mode!=="theory"?"preparation objectives":"syllabus units"} · ${list.filter(c=>pct(c)>=90).length} ready`;
 $("chapterCaveat").innerHTML=mode!=="theory"?(list.length?'<div class="warning">Practical topics are preparation prompts, not a verified exhaustive GSEB practical list. Match them to your prescribed school journal and ask your teacher about missing experiments.</div>':""):(active!=="Computer"&&!active.startsWith("English")&&caveats[active])?`<div class="warning">${esc(caveats[active])}</div>`:"";
 const chapterRow=c=>`<tr><td><div class="chapter sq-ranked-name">${window.SQResearch.studyRank(ranks.get(c.id),done(c)===3)}<span>${esc(chapterTitle(c))}</span></div><div class="small">${esc(c.group)}</div>${window.SQResearch.button("boards",c)} ${window.SQResearch.mobileDifficulty(c.difficulty)}<div class="actions"><button style="padding:5px 8px;font-size:12px" data-openquest="${esc(c.id)}">View quest</button></div></td><td class="difficulty-col"><span class="tag ${c.difficulty.toLowerCase()}">${window.SQResearch.difficultyLabel(c.difficulty)}</span></td><td><select class="status" aria-label="Readiness for ${esc(c.name)}" data-status="${esc(c.id)}">${statusOptions.map(s=>`<option ${s===c.status?"selected":""}>${s}</option>`).join("")}</select></td></tr>`;
 window.SQResearch.bind("boards",()=>all().map(c=>({...c,title:chapterTitle(c),topics:c.detail})));
 $("rows").innerHTML=arr.length?arr.map(chapterRow).join(""):`<tr><td colspan="3" class="note">No matching objectives.</td></tr>`;
 document.querySelectorAll("[data-status]").forEach(sel=>sel.onchange=()=>{window.StudyQuestCosmetics?.manualStatus(sel.dataset.status);state.status[sel.dataset.status]=sel.value;save();render()});
 document.querySelectorAll("[data-openquest]").forEach(b=>b.onclick=()=>openSpecificQuest(list.find(c=>c.id===b.dataset.openquest)));
}
const QUESTS_PER_SUBJECT=2,QUEST_ARCHIVE_SIZE=6;
let questRequestedId=null,questArchivePage=0;
function resetQuestView(){questRequestedId=null;questArchivePage=0;$("questUpdate").hidden=true}
function openSpecificQuest(c){
 if(!c)return;
 resetQuestView();questRequestedId=c.id;$("questScope").value="alltheory";$("questSubject").value=c.subject;questRender();showPage("quests");challengeTab("chapter");
}
// v7: dated, persistent challenge missions. Existing chapter goals remain the sole
// syllabus-completion measure; all bonus claims are stored inside the existing backup.
const challengeDate=()=>{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());return ["year","month","day"].map(k=>p.find(x=>x.type===k).value).join("-")};
const challengeDateLabel=d=>new Date(d+"T12:00:00+05:30").toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"short",year:"numeric"});
const challengeEarned=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const challengeFresh=()=>({version:7,lastDay:"",daily:null,milestones:{},ever:{},dailyXP:0,milestoneXP:0});
function challengeStore(owner){
 if(!owner.challengeV7||owner.challengeV7.version!==7||typeof owner.challengeV7.milestones!=="object"||!owner.challengeV7.milestones||typeof owner.challengeV7.ever!=="object"||!owner.challengeV7.ever)owner.challengeV7=challengeFresh();
 return owner.challengeV7;
}
function challengeXP(owner,base,max){
 const st=challengeStore(owner),daily=challengeEarned(st.dailyXP),milestone=challengeEarned(st.milestoneXP),bonus=daily+milestone;
 // Keep v6 chapter maximum and catch curve unchanged. Bonus is earned permanently;
 // at most 10% of earned chapter XP can help the catch curve/leaderboard.
 const applied=Math.min(bonus,Math.floor(base*.1),Math.max(0,max-base));
 return {base,max,daily,milestone,bonus,applied,total:base+bonus,eligible:base+applied};
}
const challengeLabel=c=>c.subjectLabel+" · "+c.name;
const challengeQuick=c=>["Strong","Just revision"].includes(c.status);
const challengeStudied=c=>["Strong","Just revision","Mostly done","Moderate"].includes(c.status);
const challengeHash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const challengeRank=cs=>[...cs].sort((a,b)=>b.score-a.score);
function challengePick(pool,seed){return pool.length?pool[challengeHash(seed)%pool.length]:null}
function challengeChoose(pools,used,seed){
 for(const p of pools){const a=p.filter(c=>!used.has(c.id));if(a.length)return challengePick(a,seed)}
 for(const p of pools)if(p.length)return challengePick(p,seed);
 return null;
}
function challengeTask(kind,action,chapters,xp,extra={}){
 return {kind,action,chapters:chapters.map(c=>({id:c.id,label:challengeLabel(c)})),xp,claimed:false,hits:[],...extra};
}
function challengePlanMilestone(ctx,st){
 const focus=ctx.focus;if(!focus)return null;
 const ranked=challengeRank(focus.chapters),fresh=ranked.filter(c=>c.done<3&&!st.ever[c.id]);
 // Spread across subjects for JEE; the next Boards paper is already a single subject.
 const selected=[],usedSubjects=new Set();
 for(const c of fresh)if(!usedSubjects.has(c.subject)){selected.push(c);usedSubjects.add(c.subject);if(selected.length>=focus.targetCount)break}
 for(const c of fresh)if(selected.length<focus.targetCount&&!selected.some(s=>s.id===c.id))selected.push(c);
 const practice=selected.length?selected:ranked.slice(0,Math.min(focus.targetCount,ranked.length));
 if(!practice.length)return null;
 const tasks=[
  selected.length?challengeTask("auto","Clear the full chapter quest "+(selected.length===1?"set":"sets")+" for:",selected,10+10*selected.length):challengeTask("manual",ctx.mode==="jee"?"Complete 10 additional JEE practice questions on:":"Complete a fresh set of textbook or board-style questions on:",practice,20),
  challengeTask("manual",ctx.mode==="jee"?"Attempt a timed test section (at least 15 questions) covering:":"Attempt a timed written practice section (at least 20 marks) covering:",practice,20),
  challengeTask("manual","Check the timed practice against solutions, correct the mistakes and record 3 lessons from:",practice,15,{requires:1})
 ];
 return {key:focus.key,label:focus.label,date:focus.date,tasks,bonus:25,bonusClaimed:false};
}
function challengePlanDailyLegacy(ctx,st,milestone){
 const ranked=challengeRank(ctx.chapters),scope=challengeRank(ctx.dailyScope.length?ctx.dailyScope:ctx.chapters);
 const today=ctx.today,used=new Set();
 // Pick the actual future set first; prefer the assigned milestone chapters.
 const targetIds=milestone?.tasks[0]?.kind==="auto"?milestone.tasks[0].chapters.map(c=>c.id):[];
 const available=scope.filter(c=>c.done<3&&!st.ever[c.id]);
 const target=available.find(c=>targetIds.includes(c.id))||available[0]||null;
 if(target)used.add(target.id);
 const practice=challengeChoose([scope.filter(challengeQuick),ranked.filter(challengeQuick),scope.slice(0,Math.max(1,Math.min(5,scope.length))),ranked],used,today+"|practice");
 if(practice)used.add(practice.id);
 const review=challengeChoose([scope.filter(challengeStudied),ranked.filter(challengeStudied),scope.slice(0,Math.min(6,scope.length)),ranked],used,today+"|review");
 const finalTarget=target||challengeChoose([scope,ranked],used,today+"|extra");
 if(!practice||!review||!finalTarget)return null;
 const practiceAction=challengeQuick(practice)
   ?(ctx.mode==="jee"?"Solve 5 fresh JEE Main PYQs from:":"Attempt 5 past-board questions or short exam-style questions from:")
   :(ctx.mode==="jee"?"Work through 3 basic practice questions from:":"Study one textbook concept and answer 3 related questions from:");
 const reviewAction=challengeStudied(review)
   ?"Recall 3 key concepts, formulas or textual points from memory, then check your notes for:"
   :"Read the core textbook/notes and write 3 key takeaways from:";
 return {date:today,tasks:[
  challengeTask("manual",practiceAction,[practice],5),
  challengeTask("manual",reviewAction,[review],5),
  target?challengeTask("auto","Complete the remaining objectives in the chapter quest set for:",[target],10):challengeTask("manual",ctx.mode==="jee"?"Attempt 5 extra timed questions on:":"Complete a fresh written practice exercise on:",[finalTarget],10)
 ],bonus:10,bonusClaimed:false};
}
function challengeClaimTask(st,record,index,category){
 const t=record?.tasks[index];if(!t||t.claimed||t.requires!==undefined&&!record.tasks[t.requires]?.claimed)return false;
 t.claimed=true;const key=category==="daily"?"dailyXP":"milestoneXP";st[key]=challengeEarned(st[key])+t.xp;
 if(record.tasks.every(x=>x.claimed)&&!record.bonusClaimed){record.bonusClaimed=true;st[key]+=record.bonus}
 return true;
}
function challengeReconcile(record,fresh,ids){
 if(!record||!fresh)return false;
 let changed=false;
 // Profile changes may replace unavailable unclaimed assignments, but never
 // reset claimed slots or the bonus. Choosing an alternative is not a reroll.
 for(let i=0;i<record.tasks.length;i++){
  const t=record.tasks[i];if(!t.claimed&&t.chapters.some(c=>!ids.has(c.id))&&fresh.tasks[i]){
   record.tasks[i]={...fresh.tasks[i],xp:t.xp};changed=true;
  }
 }
 return changed;
}
function challengeSyncAuto(st,record,ctx,category){
 if(!record)return false;
 let changed=false;const done=new Set(ctx.chapters.filter(c=>c.done===3).map(c=>c.id));
 for(let i=0;i<record.tasks.length;i++){
  const t=record.tasks[i];if(t.kind!=="auto"||t.claimed)continue;
  for(const c of t.chapters)if(done.has(c.id)&&!t.hits.includes(c.id)&&!st.ever[c.id]){t.hits.push(c.id);changed=true}
  if(t.chapters.length&&t.chapters.every(c=>t.hits.includes(c.id)))changed=challengeClaimTask(st,record,i,category)||changed;
 }
 return changed;
}
function challengeUpdate(ctx,st){
 if(st.lastDay&&ctx.today<st.lastDay)return {daily:st.daily,milestone:null,locked:true,changed:false};
 let changed=false;
 // Existing completions are not credited retroactively, nor are they ever
 // eligible again if a completed chapter is unchecked and rechecked.
 if(!st.lastDay){
  for(const c of ctx.chapters)if(c.done===3)st.ever[c.id]=true;
  changed=true;
 }
 const ids=new Set(ctx.chapters.map(c=>c.id));
 let milestone=null;
 if(ctx.focus){
  const fresh=challengePlanMilestone(ctx,st),key=ctx.focus.key;
  milestone=st.milestones[key]||null;
  if(!milestone&&fresh){milestone=st.milestones[key]=fresh;changed=true}
  else if(milestone&&fresh){
   changed=challengeReconcile(milestone,fresh,ids)||changed;
   if(milestone.date!==fresh.date||milestone.label!==fresh.label){milestone.date=fresh.date;milestone.label=fresh.label;changed=true}
  }
 }
 // Keep an already-issued daily set (including old v8.10 records) intact until tomorrow.
 // Baseline genuinely completed goals before assigning new ones; once seen, a goal
 // cannot earn an automatic daily reward again by being unchecked and rechecked.
 const isNewDay=st.lastDay!==ctx.today||!st.daily;
 if(isNewDay||!st.dailyGoalSeen)changed=window.SQDaily.markSeen(st,ctx)||changed;
 if(isNewDay){
  st.daily=window.SQDaily.plan(ctx,st,milestone);st.lastDay=ctx.today;
  window.SQDaily.remember(st,st.daily);changed=true;
 }else if([811,812].includes(st.daily.schema)){
  if(st.daily.tasks.some(t=>!t.claimed&&t.chapters.some(c=>!ids.has(c.id)))){
   const fresh=window.SQDaily.plan(ctx,{...st,dailyMode:st.daily.mode},milestone);
   if(window.SQDaily.reconcile(st.daily,fresh,ids)){window.SQDaily.remember(st,st.daily);changed=true}
  }
 }else{
  // Only replace unavailable unclaimed legacy slots using the original planner.
  const fresh=challengePlanDailyLegacy(ctx,st,milestone);
  changed=challengeReconcile(st.daily,fresh,ids)||changed;
 }
 changed=window.SQDaily.sync(st,st.daily,ctx,challengeClaimTask)||changed;
 changed=window.SQDaily.markSeen(st,ctx)||changed;
 // Both the daily and milestone can recognize the same genuine completion;
 // record the historical completion only after both have been checked.
 changed=challengeSyncAuto(st,st.daily,ctx,"daily")||changed;
 changed=challengeSyncAuto(st,milestone,ctx,"milestone")||changed;
 for(const c of ctx.chapters)if(c.done===3&&!st.ever[c.id]){st.ever[c.id]=true;changed=true}
 return {daily:st.daily,milestone,locked:false,changed};
}
let challengeActiveTab="daily",challengeDateRendered="";
function challengeTab(tab){
 if(!["daily","chapter","milestone"].includes(tab))return;
 challengeActiveTab=tab;
 for(const b of document.querySelectorAll("[data-challenge-tab]")){
  const selected=b.dataset.challengeTab===tab;b.setAttribute("aria-selected",String(selected));b.classList.toggle("challenge-active",selected);b.tabIndex=selected?0:-1;
 }
 for(const e of document.querySelectorAll("[data-challenge-pane]"))e.hidden=e.dataset.challengePane!==tab;
}
function challengeRender(){
 const ctx=challengeContext(),st=challengeStore(ctx.owner),view=challengeUpdate(ctx,st);
 challengeDateRendered=ctx.today;if(view.changed)ctx.persist();
 const safe=ctx.escape,byId=new Map(ctx.chapters.map(c=>[c.id,c])),el=id=>document.getElementById(id);
 const stats=challengeXP(ctx.owner,ctx.base,ctx.max);
 const prefs=el("dailyWorkload"),chosen=window.SQDaily.mode(st);
 if(prefs){
  prefs.value=chosen;
  prefs.onchange=()=>{
   if(!window.SQDaily.validMode(prefs.value))return;
   // No reroll of today's tasks or rewards when changing workload.
   st.dailyMode=prefs.value;ctx.persist();challengeRender();
  };
  const active=view.daily?.schema===812?view.daily.mode:null;
  el("dailyWorkloadHint").textContent=active?(active===chosen?"Today's focus: "+active+". One or two objectives, matched to the remaining work.":"Today's focus: "+active+". Your new preference starts with the next daily set."):"Your current quests stay as assigned. The new daily format starts with the next daily set.";
 }
 function section(record,category){
  if(!record)return '<div class="challenge-empty">No '+(category==="daily"?"chapter assignments are available.":"upcoming theory exams are scheduled.")+'</div>';
  const n=record.tasks.filter(t=>t.claimed).length;
  return '<div class="challenge-section-head"><div><h3>'+safe(category==="daily"?"Today’s quests":record.label)+'</h3><p>'+safe(category==="daily"?challengeDateLabel(record.date)+" · Resets at midnight IST":"Available through "+challengeDateLabel(record.date)+" · Theory only")+'</p></div><span class="challenge-count">'+n+'/'+record.tasks.length+' cleared</span></div>'+
  '<div class="challenge-list">'+record.tasks.map((t,i)=>{
   const locked=t.requires!==undefined&&!record.tasks[t.requires]?.claimed;
   const unavailable=t.chapters.some(c=>!byId.has(c.id));
   const controls=t.claimed?'<span class="challenge-claimed">✓ Cleared</span>':t.fullLinked?
    '<span class="challenge-autotext">'+(unavailable?'Chapter is not in your selected subjects.':'Clears automatically with the chapter objective.')+'</span>':t.kind==="auto"?
    '<span class="challenge-autotext">'+t.hits.length+'/'+t.chapters.length+' sets cleared · automatic</span>':
    '<button type="button" class="challenge-claim" data-challenge-claim="'+category+':'+i+'" '+(locked||view.locked||unavailable?'disabled':'')+' title="'+(locked?'Finish timed practice first':unavailable?'Chapter is not in your selected subjects':'Confirm you actually completed this objective')+'">'+(locked?'Locked':'Mark done')+'</button>';
   return '<article class="challenge-card '+(t.claimed?'challenge-cleared':'')+'"><div class="challenge-card-head"><span class="challenge-type-icon" aria-hidden="true">'+(category==="daily"?"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.22\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 1.8 14.6 9.4 22.2 12 14.6 14.6 12 22.2 9.4 14.6 1.8 12 9.4 9.4Z\"/><path d=\"M12 6.5 13.4 10.6 17.5 12 13.4 13.4 12 17.5 10.6 13.4 6.5 12 10.6 10.6Z\"/></svg>":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.22\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 1.5 22.5 12 12 22.5 1.5 12Z M12 5.5 18.5 12 12 18.5 5.5 12Z\"/><path d=\"M12 8.6 12.9 11.1 15.4 12 12.9 12.9 12 15.4 11.1 12.9 8.6 12 11.1 11.1Z\"/></svg>")+'</span><span class="challenge-xp">+'+t.xp+' XP</span></div><div class="challenge-card-top"><div>'+(t.linked?'<span class="daily-role">'+safe(t.role==="main"?"Main objective":t.role==="revision"?"Revision objective":"Second objective")+'</span>':'')+'<strong>'+safe(t.action)+'</strong><div class="challenge-chapters">'+t.chapters.map(c=>'<div class="challenge-chapter-row"><span class="challenge-chapter">'+(c.label.includes(" · ")?'<span class="challenge-subject">'+safe(c.label.slice(0,c.label.indexOf(" · ")))+'</span><span class="challenge-chapter-divider" aria-hidden="true">·</span> <span class="challenge-chapter-name">'+safe(c.label.slice(c.label.indexOf(" · ")+3))+'</span>':safe(c.label))+'</span>'+(!t.claimed&&(t.kind==="auto"||t.linked)&&byId.has(c.id)&&!t.hits.includes(c.id)?' <button type="button" class="challenge-link" data-challenge-open="'+safe(c.id)+'">Open quest →</button>':t.hits.includes(c.id)?' <span class="challenge-autotext">✓</span>':'')+'</div>').join("")+'</div>'+(t.linked&&!t.fullLinked?'<details class="daily-source-goal"><summary>'+safe(t.review?"Revision of chapter quest":"Linked chapter objective "+(t.goalIndex+1))+'</summary><p>'+safe(t.goalText)+'</p></details>':'')+'</div></div><div class="challenge-card-bottom">'+controls+(t.linked&&!t.fullLinked&&!t.claimed&&!unavailable?'<small>'+safe(t.autoEligible?"Auto-clears if the full linked objective is completed. Mark done if you completed this smaller slice.":"Mark done after completing this fresh practice.")+'</small>':'')+(t.claimed?'':locked?'<small>Unlocks after timed practice</small>':'')+'</div></article>';
  }).join("")+'</div><div class="challenge-bonus"><span>'+ (record.bonusClaimed?"✓ Full set bonus earned":"Clear all "+record.tasks.length+" for the set bonus")+'</span><strong>+'+record.bonus+' XP</strong></div>';
 }
 el("challengeDailyContent").innerHTML=section(view.daily,"daily");
 el("challengeMilestoneContent").innerHTML=section(view.milestone,"milestone");
 el("challengeDailyCount").textContent=view.daily?view.daily.tasks.filter(t=>t.claimed).length+"/"+view.daily.tasks.length:"";
 el("challengeMilestoneCount").textContent=view.milestone?view.milestone.tasks.filter(t=>t.claimed).length+"/"+view.milestone.tasks.length:"";
 el("challengeBalance").textContent=view.locked?"Your device date is earlier than your saved quest date. Claims are paused until the date is corrected.":stats.bonus+" challenge XP earned · "+stats.applied+" currently counts toward catches"+(ctx.mode==="boards"?" and rankings":"")+". Up to 10% of earned chapter XP can count; the rest stays in your lifetime total.";
 el("challengeXpSummary").textContent=stats.base+" chapter + "+stats.bonus+" challenge XP";
 document.querySelectorAll("[data-challenge-claim]").forEach(b=>b.onclick=()=>{
   const [category,ix]=b.dataset.challengeClaim.split(":"),now=challengeContext(),saved=challengeStore(now.owner),latest=challengeUpdate(now,saved);
   if(latest.changed)now.persist();
   const rec=category==="daily"?latest.daily:latest.milestone,t=rec?.tasks[+ix];
   // Never claim a refreshed period's task using a stale button.
   const shown=category==="daily"?view.daily:view.milestone;
   if(latest.locked||!rec||!shown||rec.date!==shown.date||rec.key!==shown.key||t?.kind!=="manual"||t.fullLinked||t.action!==shown.tasks[+ix]?.action||t.chapters.map(c=>c.id).join("|")!==shown.tasks[+ix]?.chapters.map(c=>c.id).join("|")||t.chapters.some(c=>!now.chapters.some(a=>a.id===c.id)))return now.refresh();
   if(challengeClaimTask(saved,rec,+ix,category))now.persist();
   now.refresh();
 });
 document.querySelectorAll("[data-challenge-open]").forEach(b=>b.onclick=()=>ctx.open(b.dataset.challengeOpen));
 challengeTab(challengeActiveTab);
}
function challengeInit(){
 for(const b of document.querySelectorAll("[data-challenge-tab]")){
  b.onclick=()=>{challengeTab(b.dataset.challengeTab)};
  b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const tabs=[...document.querySelectorAll("[data-challenge-tab]")],i=tabs.indexOf(b),j=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;challengeTab(tabs[j].dataset.challengeTab);tabs[j].focus()};
 }
 const update=()=>{if(challengeDateRendered&&challengeDate()!==challengeDateRendered)render()};
 window.addEventListener("focus",update);document.addEventListener("visibilitychange",()=>{if(!document.hidden)update()});setInterval(update,30000);
}


function challengeContext(){
 const today=challengeDate(),chapters=all().map(c=>({...c,score:score(c),name:chapterTitle(c),subjectLabel:name(c.subject),goalDone:[0,1,2].map(i=>state.quests[goalKey(c,i)]===true),goalText:tasks(c),done:done(c)}));
 const upcoming=exams().filter(e=>(e.phase==="pre"||e.phase==="board")&&e.date&&e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)),next=upcoming[0];
 const slot=next?(next.subject===state.profile.stream?"stream":next.subject===state.profile.elective?"elective":next.subject===state.profile.english?"english":next.subject):"";
 const focus=next?{key:"boards:"+next.phase+":"+slot,label:phaseNames[next.phase]+" · "+examLabel(next),date:next.date,chapters:chapters.filter(c=>c.subject===next.subject),targetCount:2}:null;
 const live=new Set(next?upcoming.filter(e=>e.phase===next.phase).map(e=>e.subject):subjects());
 const dailyScope=chapters.filter(c=>live.has(c.subject));
 const original=all(),base=original.reduce((n,c)=>n+missionXP(c),0),max=original.reduce((n,c)=>n+maxMissionXP(c),0);
 return {mode:"boards",today,chapters,dailyScope,focus,owner:state,base,max,persist:save,escape:esc,refresh:render,open:id=>{const c=all().find(x=>x.id===id);if(c)openSpecificQuest(c)}};
}

function questRender(){
 // Preserve expanded resource sections while ticking goals.
 const expanded=new Set([...document.querySelectorAll("#page-quests [data-quest-detail][open]")].map(el=>el.dataset.questDetail));
 const scope=$("questScope").value,next=exams().filter(e=>(e.phase==="pre"||e.phase==="board")&&e.date&&days(e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0]||null;
 let ss=subjects(),focus="";
 if(scope==="auto"&&next){
   const phase=next.phase;
   ss=ss.filter(s=>exams().some(e=>e.phase===phase&&e.subject===s&&(!e.date||days(e.date)>=0)));
   focus=`<strong>Next: ${esc(examLabel(next))} · ${esc(examDescription(next))}</strong><br>Priority uses board research and your readiness.`;
 }else if(scope==="auto")focus="All dated theory exams have passed. Showing full-syllabus revision priorities.";
 else focus=scope==="alltheory"?"Priorities across the full theory syllabus.":`${esc(phaseNames[scope])} · full theory syllabus.`;
 const subjectFilter=$("questSubject").value;
 if(subjectFilter!=="all")ss=ss.filter(s=>s===subjectFilter);
 // All English sections compete together in the same subject queue.
 const list=entries("theory",ss),byPriority=(a,b)=>score(b)-score(a)||a.index-b.index;
 if(list.some(c=>c.status==="Not assessed"||!statusOptions.includes(c.status)))focus+="<br>Unassessed chapters follow board-research priorities.";
 const activeList=list.filter(c=>done(c)<3);
 const completed=ss.flatMap(s=>list.filter(c=>c.subject===s&&done(c)===3).sort(byPriority));
 const buckets=ss.map(s=>({subject:s,active:activeList.filter(c=>c.subject===s).sort(byPriority)})).filter(g=>g.active.length);
 const visible=buckets.reduce((n,g)=>n+Math.min(QUESTS_PER_SUBJECT,g.active.length),0);
 const selected=questRequestedId?list.find(c=>c.id===questRequestedId):null;
 if(!selected)questRequestedId=null;
 $("questBoardTitle").textContent=selected?"Selected quest":"Your assigned quests";
 $("questCount").textContent=selected?name(selected.subject):`${visible} shown · ${activeList.length-visible} queued`;
 $("examFocus").innerHTML=selected?"Opened from the Chapter Map. Return to the assigned quest queue whenever you like.":focus;
 const fullTheory=all(),fullCleared=fullTheory.filter(c=>done(c)===3).length;
 $("examFocus").innerHTML+='<br><span class="sq-syllabus-tally"><b>'+fullCleared+' / '+fullTheory.length+' full-syllabus theory sets cleared</b> · All sets are required to fill the Pokédex.</span>';
 $("questFilters").hidden=!!selected;
 $("questSelectedActions").hidden=!selected;
 $("questArchive").hidden=!!selected;
 $("completedQuestCount").textContent=completed.length+" completed";
 function card(c,includeSubject=false){
   const d=done(c),ts=tasks(c),id="quest-"+c.id.replaceAll("::","-"),quick=isQuickQuest(c);
   const subjectLine=[includeSubject?name(c.subject):"",c.subject.startsWith("English")?englishSectionLabel(c.group):"",c.status].filter(Boolean).join(" · ");
   return `<article id="${esc(id)}" class="quest-card ${d===3?"complete":""}" data-quest-card="${esc(c.id)}">
     <div class="quest-card-top"><div class="quest-card-title"><h4><svg class="ui-icon chapter-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z"/></svg>${esc(chapterTitle(c))}${d===3?" · ✓":""}</h4><small>${esc(subjectLine)}</small></div><div><span class="tag ${c.difficulty.toLowerCase()}">${esc(window.SQResearch.difficultyLabel(c.difficulty))}</span></div></div>
     <div class="quest-card-meta"><span>${quick?"Quick revision · ":""}${d}/3 ${quick?"objectives":"goals"}</span><span class="quest-earned">${missionXP(c)} / ${maxMissionXP(c)} XP</span></div>
     <div class="quest-card-meter" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<d?"filled":""}"></i>`).join("")}</div>
     ${quick&&d<3?`<div class="quest-quick-tag">Solo revision quest · ${d+1}/3</div>`:""}
     <div class="quest-goals">${questGoalMarkup(c,i=>state.quests[goalKey(c,i)]===true,i=>`<label class="quest-check ${state.quests[goalKey(c,i)]?"done":""}"><input type="checkbox" data-goal="${esc(goalKey(c,i))}" ${state.quests[goalKey(c,i)]?"checked":""}><span class="quest-task">${esc(ts[i])}</span><span class="xp-chip">+${xpPer(c)} XP</span></label>`)}</div>
     <div class="quest-card-bottom"><span class="quest-bonus">${d===3?"Set bonus earned":"Full set bonus"} +${missionBonus(c)} XP</span><span>${maxMissionXP(c)} XP total</span></div>
     <details class="quest-card-resources" data-quest-detail="${esc(c.id)}" ${expanded.has(c.id)?"open":""}><summary>Chapter topics, lectures &amp; AI notes</summary><div class="detail-text">${esc(c.detail)}</div>${recommendedVideos(c)}</details>
   </article>`;
 }
 if(selected){
   $("objectives").innerHTML=`<div class="quest-single-card">${card(selected,true)}</div>`;
 }else{
   $("objectives").innerHTML=buckets.length?buckets.map(g=>{
     const shown=g.active.slice(0,QUESTS_PER_SUBJECT),waiting=g.active.length-shown.length;
     return `<section class="quest-subject-group" data-quest-group="${esc(g.subject)}"><div class="quest-subject-heading"><h3>${esc(name(g.subject))}</h3><div class="quest-subject-meta">${scope==="auto"&&next?.subject===g.subject?'<span class="examtag">Next exam</span>':""}<span>${shown.length} active · ${waiting} queued</span></div></div><div class="quest-grid">${shown.map(c=>card(c)).join("")}</div></section>`;
   }).join(""):'<div class="empty-state"><h3>No active quests in this view</h3><p>Try another subject or exam focus, or revisit your completed quests.</p></div>';
 }
 const pageCount=Math.max(1,Math.ceil(completed.length/QUEST_ARCHIVE_SIZE));
 questArchivePage=Math.max(0,Math.min(questArchivePage,pageCount-1));
 const archive=selected?[]:completed.slice(questArchivePage*QUEST_ARCHIVE_SIZE,(questArchivePage+1)*QUEST_ARCHIVE_SIZE);
 $("completedObjectives").innerHTML=archive.length?`<div class="quest-grid">${archive.map(c=>card(c,true)).join("")}</div>`:'<p class="note">Complete all three goals to collect a quest badge.</p>';
 $("questArchivePagination").hidden=!!selected||pageCount<=1;
 $("questArchivePageLabel").textContent=`Page ${questArchivePage+1} of ${pageCount}`;
 $("questArchivePrev").disabled=questArchivePage===0;
 $("questArchiveNext").disabled=questArchivePage>=pageCount-1;
 document.querySelectorAll("#page-quests [data-goal]").forEach(b=>b.onchange=()=>{
   const before=state.catches.length,chapterId=b.dataset.goal.split("::").slice(0,-1).join("::"),c=list.find(x=>x.id===chapterId);
   const wasComplete=!!c&&done(c)===3;
   if(b.checked&&c)lockResearchRate(c);state.quests[b.dataset.goal]=b.checked;
   const cleared=!!c&&done(c)===3&&b.checked;
   if(c&&c.mode==="theory"){const next=window.StudyQuestCosmetics?.autoStatus(c.id,c.status,wasComplete,done(c)===3)??c.status;if(next!==c.status)state.status[c.id]=next}
   save();
   const goal=b.dataset.goal;
   render();
   const target=[...document.querySelectorAll("#page-quests [data-goal]")].find(x=>x.dataset.goal===goal&&x.getClientRects().length);
   target?.focus({preventScroll:true});
   if(cleared){$("questUpdate").textContent=`Set cleared: ${chapterTitle(c)} · +${xpPer(c)+missionBonus(c)} XP including bonus. Chapter marked Strong. ${selected?"":buckets.find(g=>g.subject===c.subject)?.active.length>QUESTS_PER_SUBJECT?"Your next priority quest is now available.":"Great work!"}`;$("questUpdate").hidden=false}
   else if(c&&b.checked){$("questUpdate").textContent=`Objective cleared · +${xpPer(c)} XP${isQuickQuest(c)?" · Your next solo revision objective is ready.":""}`;$("questUpdate").hidden=false}
   else $("questUpdate").hidden=true;
   if(state.catches.length>before){const mon=state.catches.at(-1);$("boostLine").textContent="New catch! You discovered "+(mon.shiny?"a shiny ":"")+mon.name+" ("+mon.rarity+")! Check your collection."}
 });
 challengeRender();
}

const rankNames=["Starter","Focused Learner","Problem Solver","Consistency Builder","Board Challenger","Master of Practice","Board Legend"];
const rank=l=>rankNames[Math.min(l-1,rankNames.length-1)];
function pokemonRender(){
 const level=state.claimedLevel, unique=ownedSpecies(state.catches),last=state.catches.at(-1);
 $("pokeRank").textContent="Level "+level+" · "+rank(level);$("pokeRankOdds").textContent=catchOddsText(unique);
 $("pokeCount").textContent=state.catches.length+" caught";$("pokeSpecies").textContent=unique.size+" unique species";$("dexProgress").textContent=unique.size+" / "+pokemonDex.length+" species";$("lastCatch").textContent=last?`Latest catch: ${last.shiny?"✨ Shiny ":""}${last.name} · ${last.rarity} · Level ${last.level}`:"Your first catch arrives at your first XP milestone!";
 let dex=pokemonDex.filter(p=>{const f=$("pokeFilter").value;return f==="caught"?unique.has(p.id):f==="missing"?!unique.has(p.id):f==="shiny"?state.catches.some(c=>c.id===p.id&&c.shiny):true});
 const sorting=$("pokeSort").value;dex.sort((a,b)=>sorting==="rarity"?rarities.indexOf(b.rarity)-rarities.indexOf(a.rarity)||a.id-b.id:sorting==="name"?a.name.localeCompare(b.name):a.id-b.id);
 $("pokemonGrid").innerHTML=dex.length?dex.map(p=>{const caught=state.catches.filter(c=>c.id===p.id),has=caught.length>0,shiny=caught.some(c=>c.shiny);return `<div class="pokemon-card ${has?(shiny?"shiny":""):"undiscovered"}">${shiny?'<span class="shiny-mark">✨</span>':""}${has?`<img loading="lazy" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${shiny?"shiny/":""}${p.id}.png" alt="${esc(p.name)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="placeholder-sprite" hidden>⚡</div>`:'<div class="placeholder-sprite">?</div>'}<div class="poke-name">${has?esc(p.name):"???"}</div><div class="poke-meta">#${String(p.id).padStart(3,"0")} · ${has?`<span class="rarity-${p.rarity.toLowerCase()}">${p.rarity}</span>`:"UNKNOWN"}</div><div class="poke-meta">${has?caught.length+" caught"+(shiny?" · Shiny":""):"Not discovered"}</div>${window.StudyQuestCosmetics?.cardActions(caught,p.id,level)||""}</div>`}).join(""):'<p class="note">No catches match this filter yet.</p>';
}
function gameRender(){
 const arr=all(),xp=arr.reduce((n,c)=>n+missionXP(c),0),maxXP=arr.reduce((n,c)=>n+maxMissionXP(c),0),badges=arr.filter(c=>done(c)===3);
 const challenge=challengeXP(state,xp,maxXP);
 syncDexRewards(state,challenge.eligible,maxXP,save);
 renderRewardMilestone($,state,challenge.eligible,maxXP,rank);
 $("xpTotal").textContent=challenge.total+" XP";
 $("questsDone").textContent=arr.reduce((s,c)=>s+done(c),0)+" goals completed";$("badges").textContent=badges.length+" 🏅";
 $("badgeList").innerHTML=badges.length?badges.map(c=>`<div class="test"><b>🏅 ${esc(name(c.subject))} · ${esc(c.name)}</b><span>${c.mode==="practical"?"Board practical":c.mode==="mock"?"Mock practical":"Theory"} · ${missionXP(c)} XP earned</span></div>`).join(""):"<p class='note'>Your first badge unlocks after completing all 3 goals in any mission.</p>";pokemonRender();
 window.StudyQuestCosmetics?.update({level:state.claimedLevel,chapterXP:xp,maxXP,sets:badges.length,chapterCount:arr.length,catches:state.catches,unique:ownedSpecies(state.catches).size,totalXP:challenge.total});
}
function radarRender(){
 let stats=subjects().map(s=>{const all=entries("theory",[s]),assessed=all.filter(c=>c.status!=="Not assessed");return {s,all,assessed,readiness:assessed.length?mean(assessed):null,weak:assessed.filter(c=>pct(c)<=20).length}});
 const weakest=stats.filter(s=>s.readiness!==null).sort((a,b)=>a.readiness-b.readiness)[0];
 $("radarCards").innerHTML=stats.map(s=>`<div class="radar-card ${weakest===s?"weakest":""}"><h3>${name(s.s)}</h3><div class="v">${s.readiness===null?"—":s.readiness+"%"}</div><div class="progress"><span style="width:${s.readiness||0}%"></span></div><p class="small">${s.assessed.length}/${s.all.length} assessed · ${s.weak} weak/not started${weakest===s?" · Needs focus":""}</p></div>`).join("");
 if(!weakest){$("homeWeakSummary").textContent="No chapters assessed yet. Open the Chapter Map and pick honest statuses to establish your baseline.";$("radarCoach").innerHTML='<h3>Establish your baseline first.</h3><p>Assess a few chapters in each subject before choosing a weak subject.</p><button id="radarJump">Open chapter map</button>';$("radarJump").onclick=()=>showPage("chapters");return}
 const c=weakest.assessed.sort((a,b)=>pct(a)-pct(b))[0];$("homeWeakSummary").textContent=`${name(weakest.s)} is your lowest assessed readiness (${weakest.readiness}%). Start with ${c.name}. This estimate excludes unassessed chapters.`;
 $("radarCoach").innerHTML=`<h3>${esc(name(weakest.s))} · ${esc(c.name)}</h3><p>1. ${esc(tasks(c)[0])}.<br>2. ${esc(tasks(c)[1])}.<br>3. ${esc(tasks(c)[2])}.</p><button id="radarJump">Open this subject’s quests</button>`;$("radarJump").onclick=()=>{$("questScope").value="alltheory";$("questSubject").value=weakest.s;resetQuestView();questRender();showPage("quests")};
}
function homeRender(){
 const arr=entries();milestoneRender();
 const p=mean(arr);$("overall").textContent=p+"%";$("overallBar").style.width=p+"%";$("ready").textContent=arr.filter(c=>pct(c)>=90).length+" / "+arr.length;$("attention").textContent=arr.filter(c=>["Weak","Not started"].includes(c.status)).length+" need attention";
 $("subjectProgress").innerHTML=subjects().map(s=>{const a=entries("theory",[s]),p=mean(a);return `<div class="barline"><span>${esc(name(s))} ${s.startsWith("English")?"· "+s.split(" ")[1]:""}</span><b>${p}%</b></div><div class="subjectmeter"><i style="width:${p}%"></i></div>`}).join("");
 practicalSummaryRender();
}
const practicalGoals=["Review the assigned journal, aim, apparatus and method","Rehearse the experiment or program and record its observations or output","Review corrections, results, precautions and viva questions"];
const practicalKey=(c,i)=>c.subject+"::"+c.index+"::"+i;
const practicalChecked=(c,i)=>{const k=practicalKey(c,i);return Object.prototype.hasOwnProperty.call(state.practicalPrep||{},k)?state.practicalPrep[k]===true:state.quests["mock::"+k]===true||state.quests["practical::"+k]===true};
const practicalDone=c=>practicalGoals.filter((_,i)=>practicalChecked(c,i)).length;
function practicalSummaryRender(){
 const list=entries("practical"),total=list.length*practicalGoals.length,completed=list.reduce((sum,c)=>sum+practicalDone(c),0),pct=total?Math.round(completed/total*100):0;
 $("practicalSummary").textContent=completed+" / "+total+" goals";
 $("practicalProgress").innerHTML='<div class="barline"><span>Mock + final practicals</span><b>'+pct+'%</b></div><div class="subjectmeter practical-meter"><i style="width:'+pct+'%"></i></div>';
 $("practicalMaterialSummary").textContent=completed+" / "+total+" goals · "+pct+"%";
}
function practicalRender(){
 const root=$("practicalChecklist"),opened=new Set([...root.querySelectorAll("details[open]")].map(d=>d.dataset.practicalSubject));
 root.innerHTML=subjects().filter(s=>practicals[s]).map(s=>{
  const list=entries("practical",[s]);
  return `<details class="practical-group" data-practical-subject="${esc(s)}" ${opened.has(s)?"open":""}><summary><strong>${esc(name(s))}</strong><span class="count" data-practical-count="${esc(s)}">${list.reduce((sum,c)=>sum+practicalDone(c),0)} / ${list.length*practicalGoals.length} goals</span></summary><div class="practical-content">${list.map(c=>`<div class="objective"><strong>${esc(c.name)}</strong><div class="detail-text">${esc(c.detail)}</div>${practicalGoals.map((g,i)=>`<label class="quest-check ${practicalChecked(c,i)?"done":""}"><input type="checkbox" data-practical-goal="${esc(practicalKey(c,i))}" ${practicalChecked(c,i)?"checked":""}><span>${esc(g)}</span></label>`).join("")}</div>`).join("")}</div></details>`
 }).join("");
 root.querySelectorAll("[data-practical-goal]").forEach(b=>b.onchange=()=>{state.practicalPrep=state.practicalPrep||{};state.practicalPrep[b.dataset.practicalGoal]=b.checked;b.closest("label").classList.toggle("done",b.checked);save();practicalSummaryRender();const s=b.closest("details").dataset.practicalSubject,list=entries("practical",[s]);b.closest("details").querySelector("[data-practical-count]").textContent=list.reduce((sum,c)=>sum+practicalDone(c),0)+" / "+list.length*practicalGoals.length+" goals";});
 practicalSummaryRender();
}
$("practicalJump").onclick=()=>{showPage("resources");setTimeout(()=>$("practicalPanel").scrollIntoView({block:"start",behavior:"smooth"}),120)};
function logsRender(){const logs=[...state.logs].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);$("logCount").textContent=logs.length+" entries";$("dailyEntries").innerHTML=logs.length?logs.map(e=>`<div class="daily-entry"><div class="daily-entry-head"><strong>${esc(fmt(e.date))}</strong><button class="delete-entry" data-del="${esc(e.id)}">Delete</button></div><p>${esc(e.text)}</p></div>`).join(""):'<p class="note">No entries yet. Log your first study win.</p>';document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{state.logs=state.logs.filter(x=>String(x.id)!==b.dataset.del);save();logsRender()})}
$("logDate").value=todayISO();$("addLog").onclick=()=>{let date=$("logDate").value,text=$("logText").value.trim();if(!date||!text){$("logFeedback").textContent="Enter a date and activity first.";return}state.logs.push({id:Date.now(),date,text});save();$("logText").value="";$("logFeedback").textContent="Entry saved.";logsRender()};
function materialsRender(){const link=(a)=>`<a href="${esc(a[1])}" target="_blank" rel="noopener noreferrer"><b>${esc(a[0])}</b><div class="small">${esc(a[2])}</div></a>`;const group=(title,rows,note="")=>`<div class="subject-section"><h3>${title}</h3>${note?`<p class="note">${esc(note)}</p>`:""}<div class="source-links">${rows.map(link).join("")}</div></div>`;const base=sources.common;const subj=subjects().map(s=>group(name(s),(sources[s]||[]).concat([base[1],base[2]]),caveats[s]||"Use the official board format and prescribed textbook exercises. The sample papers are older references, not predictions."));$("materials").innerHTML=group("Official and general references",base)+subj.join("")+group("Practical preparation",sources.practical,"Use the school laboratory journal for the current prescribed experiments. No verified exhaustive 2026–27 experiment list was found.");}
/* Optional assessment uses existing chapter statuses directly. */
const assessmentEl=id=>document.getElementById(id);
const assessmentStatuses=statusOptions.slice(1);
let assessmentInProgress=false,assessmentSelected="",assessmentVisible=false,assessmentReturnPage="home";
const assessmentDismissKey="gsebBoardsQuest2027AssessmentDismissed_v1";
let assessmentDismissed=false;
try{assessmentDismissed=localStorage.getItem(assessmentDismissKey)==="1"}catch(e){}
function assessmentMarkDismissed(){
  assessmentDismissed=true;
  try{localStorage.setItem(assessmentDismissKey,"1")}catch(e){}
}
const assessmentGroups=()=>subjects().map(subject=>({id:subject,label:subject.startsWith("English")?subject: name(subject),chapters:entries("theory",[subject]).map(c=>({id:c.id,title:chapterTitle(c),group:subject.startsWith("English")?englishSectionLabel(c.group):"",status:c.status}))}));
function assessmentSet(c,status,persist=true){window.StudyQuestCosmetics?.manualStatus(c.id);state.status[c.id]=status;if(persist)save()}
const assessmentQuestCleared=c=>[0,1,2].every(i=>state.quests[c.id+"::"+i]===true);
const assessmentIsAnswered=chapter=>assessmentStatuses.includes(chapter.status);

/* Quick subject assessment: readiness only, never XP or quest completion. */
function assessmentQuickRender(){
  const groups=assessmentGroups();
  for(const area of ["assessment-quick","map-quick"]){
    const panel=assessmentEl(area);
    if(!panel)continue;
    const replace=panel.querySelector("[data-quick-replace]");
    const rows=panel.querySelector("[data-quick-rows]");
    if(!replace||!rows)continue;
    replace.onchange=assessmentQuickRender;
    rows.replaceChildren();
    groups.forEach((g,i)=>{
      const completed=g.chapters.filter(assessmentQuestCleared).length;
      const targets=g.chapters.filter(c=>!assessmentQuestCleared(c)&&(replace.checked||!assessmentIsAnswered(c)));
      const assessed=g.chapters.filter(assessmentIsAnswered);
      const unique=new Set(assessed.map(c=>c.status));
      const row=document.createElement("div");row.className="quick-assessment-row";
      const info=document.createElement("div");info.className="quick-assessment-info";
      const label=document.createElement("label");label.htmlFor=area+"-"+i;label.textContent=g.label;
      const hint=document.createElement("small");
      hint.textContent=(unique.size===1?[...unique][0]+" · ":unique.size>1?"Mixed · ":"")+assessed.length+"/"+g.chapters.length+" assessed"+(completed?" · "+completed+" quest sets protected":"");
      info.append(label,hint);
      const select=document.createElement("select");select.id=area+"-"+i;select.setAttribute("aria-label","Set "+g.label+" readiness");
      const blank=document.createElement("option");blank.value="";blank.textContent=targets.length?"Choose status":"No chapters to fill";blank.disabled=true;blank.selected=true;select.append(blank);
      for(const status of assessmentStatuses){const o=document.createElement("option");o.value=status;o.textContent=status;select.append(o)}
      select.disabled=!targets.length;
      select.onchange=()=>{
        const choice=select.value;
        if(!assessmentStatuses.includes(choice))return;
        const current=assessmentGroups().find(x=>x.id===g.id);
        if(!current)return;
        const changes=current.chapters.filter(c=>!assessmentQuestCleared(c)&&(replace.checked||!assessmentIsAnswered(c))&&c.status!==choice);
        const existing=changes.filter(assessmentIsAnswered).length;
        if(existing&&!confirm("Change "+existing+" existing "+g.label+" chapter rating"+(existing===1?"":"s")+" to "+choice+"? Completed quest sets will stay unchanged.")){select.value="";return}
        if(changes.length){
          for(const c of changes)assessmentSet(c,choice,false);
          save();
        }
        const count=changes.length;
        if(area==="assessment-quick")assessmentRender(assessmentSelected);else render();
        const message=assessmentEl(area).querySelector("[data-quick-message]");
        message.textContent=count?g.label+": "+count+" chapter"+(count===1?"":"s")+" set to "+choice+".":"No ratings changed.";
        const next=assessmentEl(area+"-"+i);if(next&&!next.disabled)next.focus({preventScroll:true});
      };
      row.append(info,select);rows.append(row);
    });
  }
}
function assessmentSummary(){
  const groups=assessmentGroups();
  const allChapters=groups.flatMap(g=>g.chapters);
  const total=allChapters.length,done=allChapters.filter(assessmentIsAnswered).length;
  return {groups,total,done,complete:total>0&&done===total};
}
function assessmentBlocked(){
  return assessmentInProgress||(!assessmentDismissed&&!assessmentSummary().complete);
}
function assessmentUpdate(){
  assessmentQuickRender();
  const s=assessmentSummary(),left=s.total-s.done,percent=s.total?Math.round(s.done/s.total*100):0;
  assessmentEl("assessment-progress-text").textContent=s.done+" / "+s.total+" chapters assessed";
  assessmentEl("assessment-percent").textContent=percent+"%";
  const track=assessmentEl("assessment-track");
  track.setAttribute("aria-valuenow",String(percent));track.querySelector("i").style.width=percent+"%";
  assessmentEl("assessment-progress-sub").textContent=s.complete?"All chapters assessed. Your answers are saved.":left+" unassessed · Your answers are saved automatically.";
  assessmentEl("assessment-action-info").textContent=s.complete?"Your assessment is complete.":"Leave any chapters unassessed, and come back whenever you want.";
  const exitLabel=assessmentReturnPage==="chapters"?"Save & return to Chapter Map →":s.done?"Save & open dashboard →":"Skip for now →";
  assessmentEl("assessment-unlock").textContent=exitLabel;
  assessmentEl("assessment-continue-top").textContent=exitLabel;
  assessmentEl("assessment-next").hidden=s.complete;
  const group=s.groups.find(g=>g.id===assessmentSelected);
  if(group)assessmentEl("assessment-subject-count").textContent=group.chapters.filter(assessmentIsAnswered).length+" / "+group.chapters.length+" assessed";
  for(const [i,g] of s.groups.entries()){
    const b=assessmentEl("assessment-subjects").querySelector('[data-assessment-subject="'+i+'"]');
    if(!b)continue;
    const count=g.chapters.filter(assessmentIsAnswered).length;
    b.querySelector("span").textContent=count===g.chapters.length?"✓ Complete":count+"/"+g.chapters.length+" assessed";
    b.querySelector("span").classList.toggle("assessment-complete",count===g.chapters.length);
    b.setAttribute("aria-selected",String(g.id===assessmentSelected));
  }
}
function assessmentRender(preferred){
  const s=assessmentSummary();
  if(!s.groups.length)return;
  const firstIncomplete=s.groups.find(g=>g.chapters.some(c=>!assessmentIsAnswered(c)));
  if(preferred&&s.groups.some(g=>g.id===preferred))assessmentSelected=preferred;
  else if(!s.groups.some(g=>g.id===assessmentSelected))assessmentSelected=(firstIncomplete||s.groups[0]).id;
  const group=s.groups.find(g=>g.id===assessmentSelected);
  const tabs=assessmentEl("assessment-subjects");
  tabs.replaceChildren();
  s.groups.forEach((g,i)=>{
    const b=document.createElement("button");b.type="button";b.className="assessment-subject";b.setAttribute("role","tab");b.id="assessment-tab-"+i;b.dataset.assessmentSubject=String(i);b.setAttribute("aria-controls","assessment-list");
    const label=document.createElement("b");label.textContent=g.label;
    const count=document.createElement("span");b.append(label,count);
    b.onclick=()=>{assessmentRender(g.id);assessmentEl("assessment-tab-"+i)?.focus({preventScroll:true});assessmentEl("assessment-list").scrollIntoView({block:"nearest",behavior:"smooth"})};
    tabs.append(b);
  });
  assessmentEl("assessment-subject-title").textContent=group.label;
  const list=assessmentEl("assessment-list");
  list.replaceChildren();
  let section="";
  for(const [i,c] of group.chapters.entries()){
    if(c.group&&c.group!==section){
      section=c.group;
      const heading=document.createElement("h3");heading.className="assessment-section-label";heading.textContent=section;list.append(heading);
    }
    const row=document.createElement("div");row.className="assessment-row";row.dataset.answered=String(assessmentIsAnswered(c));row.dataset.assessmentRow=String(i);
    const info=document.createElement("div");
    const label=document.createElement("label");label.className="assessment-chapter-name";label.htmlFor="assessment-status-"+i;label.textContent=c.title;
    const indicator=document.createElement("span");indicator.className="assessment-chapter-state";indicator.textContent=assessmentIsAnswered(c)?"✓ Assessed":"Not assessed";info.append(label,indicator);
    const sel=document.createElement("select");sel.id="assessment-status-"+i;sel.dataset.assessmentStatus=String(i);
    for(const status of statusOptions){const opt=document.createElement("option");opt.value=status;opt.textContent=status;sel.append(opt)}
    sel.value=assessmentIsAnswered(c)?c.status:"Not assessed";
    sel.onchange=()=>{assessmentSet(c,sel.value);row.dataset.answered=String(assessmentStatuses.includes(sel.value));indicator.textContent=assessmentStatuses.includes(sel.value)?"✓ Assessed":"Not assessed";assessmentUpdate()};
    row.append(info,sel);list.append(row);
  }
  assessmentUpdate();
}
function assessmentGate(){
  const summary=assessmentSummary();
  if(!assessmentInProgress&&(assessmentDismissed||summary.complete)){
    if(!assessmentDismissed)assessmentMarkDismissed();
    document.body.classList.remove("assessment-locked");assessmentEl("assessment-gate").hidden=true;assessmentVisible=false;
    assessmentEl("assessment-review").textContent=summary.complete?"Review assessment":"Continue assessment";
    assessmentEl("assessment-review-count").textContent=summary.done+" / "+summary.total+" chapters assessed";
    return false;
  }
  if(!summary.total)return false;
  assessmentInProgress=true;
  document.body.classList.add("assessment-locked");
  assessmentEl("assessment-gate").hidden=false;
  if(!assessmentVisible){assessmentSelected="";assessmentVisible=true;assessmentRender();window.scrollTo({top:0,behavior:"instant"})}
  else assessmentRender();
  return true;
}
assessmentEl("assessment-next").onclick=()=>{
  const s=assessmentSummary();
  const current=s.groups.find(g=>g.id===assessmentSelected);
  const g=current?.chapters.some(c=>!assessmentIsAnswered(c))?current:s.groups.find(g=>g.chapters.some(c=>!assessmentIsAnswered(c)));
  if(!g)return;
  if(g.id!==assessmentSelected)assessmentRender(g.id);
  const i=g.chapters.findIndex(c=>!assessmentIsAnswered(c)),sel=assessmentEl("assessment-status-"+i);
  sel?.closest(".assessment-row")?.scrollIntoView({block:"center",behavior:"smooth"});sel?.focus({preventScroll:true});
};
function assessmentExit(){
  const page=assessmentReturnPage;
  assessmentMarkDismissed();
  assessmentInProgress=false;assessmentVisible=false;assessmentReturnPage="home";document.body.classList.remove("assessment-locked");assessmentEl("assessment-gate").hidden=true;render();showPage(page);
}
assessmentEl("assessment-unlock").onclick=assessmentExit;
assessmentEl("assessment-continue-top").onclick=assessmentExit;
assessmentEl("assessment-review").onclick=()=>{
  assessmentReturnPage="chapters";assessmentInProgress=true;assessmentVisible=false;assessmentGate();
};
assessmentEl("assessment-import").onclick=()=>assessmentEl("import").click();
assessmentEl("assessment-export").onclick=()=>assessmentEl("export").click();
assessmentEl("assessment-settings").onclick=()=>openSetup();

function render(){if(!state.profile)return;migrateResearchRewards();if(assessmentGate())return;assessmentQuickRender();$("todayLabel").textContent="Tracker date · "+fmt(todayISO());homeRender();examList();mapRender();questRender();gameRender();radarRender();logsRender();materialsRender();practicalRender();videoLibraryRender();leaderboardRender();leaderboardSchedule()}
["search","filter","sort"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",mapRender));["questScope","questSubject"].forEach(id=>$(id).onchange=()=>{resetQuestView();questRender()});$("questBackToQueue").onclick=()=>{resetQuestView();questRender()};$("questArchivePrev").onclick=()=>{questArchivePage--;questRender()};$("questArchiveNext").onclick=()=>{questArchivePage++;questRender()};["pokeFilter","pokeSort"].forEach(id=>$(id).onchange=pokemonRender);
const boosts=["Every corrected mistake is a mark you can earn next time.","You do not need a perfect day. You need one honest win, then another.","Write the answer, check the method, collect the lesson.","A difficult chapter is a quest waiting to be cleared.","One well-prepared practical is one less thing to worry about.","Choose a mission. Finish it. Then choose another."];
$("boostButton").onclick=()=>{$("boostLine").textContent=boosts[++boostIndex%boosts.length]};
$("export").onclick=()=>{const blob=new Blob([JSON.stringify({...state,cosmetics:window.StudyQuestCosmetics?.backup()},null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="gseb-boards-quest-2027-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$("import").onclick=()=>$("file").click();$("file").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(x.version!==1||!validProfile(x.profile)||!x.status||!x.quests||!Array.isArray(x.logs)||!Array.isArray(x.catches)||!Number.isInteger(x.claimedLevel)||x.claimedLevel<1||x.claimedLevel>500)throw Error("invalid");if(!confirm("Replace your current board progress with this backup?"))return;state={...defaults(),...x,status:Object.fromEntries(Object.entries(x.status).filter(([k,v])=>statusOptions.includes(v))),quests:Object.fromEntries(Object.entries(x.quests).filter(([k,v])=>v===true)),practicalPrep:Object.fromEntries(Object.entries(x.practicalPrep||{}).filter(([k,v])=>typeof v==="boolean")),logs:x.logs.filter(l=>l&&typeof l.text==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(l.date)),catches:x.catches.filter(c=>pokemonDex.some(p=>p.id===c.id)&&typeof c.name==="string")};delete state.cosmetics;window.StudyQuestCosmetics?.restore(x.cosmetics);save();openDashboard();showPage("home")}catch(err){alert("Could not import this board dashboard backup.")}finally{e.target.value=""}};
$("reset").onclick=()=>{if(confirm("Reset chapter statuses, quest XP, practical checklist, collection and activity logs? Export a backup first if you want to keep them.")){state={...defaults(),profile:state.profile};window.StudyQuestCosmetics?.resetAuto();save();render()}};
const lbSQLTemplate="-- GSEB Boards Quest - private leaderboard. Run only in your own Supabase project.\n-- The public API may call only the three scoped functions below.\nbegin;\ncreate table if not exists public.gseb_quest_rooms_v1 (\n  room_code text primary key check (room_code ~ '^[a-f0-9]{48}$'),\n  created_at timestamptz not null default now()\n);\ncreate table if not exists public.gseb_quest_members_v1 (\n  room_code text not null references public.gseb_quest_rooms_v1(room_code) on delete cascade,\n  member_hash text not null,\n  nickname text not null check (char_length(nickname) between 1 and 28),\n  xp integer not null,\n  max_xp integer not null,\n  progress integer not null check (progress between 0 and 100),\n  pokemon integer not null check (pokemon between 0 and 1000),\n  updated_at timestamptz not null default now(),\n  constraint gseb_quest_xp_bounds_v1 check (max_xp between 1 and 100000 and xp between 0 and max_xp),\n  primary key (room_code, member_hash)\n);\ncreate unique index if not exists gseb_quest_unique_nickname_v1\n  on public.gseb_quest_members_v1(room_code, lower(nickname));\nalter table public.gseb_quest_rooms_v1 enable row level security;\nalter table public.gseb_quest_members_v1 enable row level security;\nrevoke all on public.gseb_quest_rooms_v1, public.gseb_quest_members_v1 from public, anon, authenticated;\ninsert into public.gseb_quest_rooms_v1(room_code) values ('__ROOM__') on conflict do nothing;\n\ncreate or replace function public.gseb_quest_publish_v1(\n  p_room text, p_token text, p_nickname text, p_xp integer, p_max_xp integer, p_progress integer, p_pokemon integer\n) returns void language plpgsql security definer set search_path = '' as $$\ndeclare\n  member_id text;\n  nick text := pg_catalog.btrim(p_nickname);\nbegin\n  if p_room is null or p_room !~ '^[a-f0-9]{48}$' or p_token is null or p_token !~ '^[a-f0-9]{64}$' then\n    raise exception 'Invalid invite or player identity.';\n  end if;\n  if nick is null or pg_catalog.char_length(nick) not between 1 and 28\n     or p_xp is null or p_max_xp is null or p_progress is null or p_pokemon is null\n     or p_max_xp not between 1 and 100000 or p_xp not between 0 and p_max_xp\n     or p_progress not between 0 and 100 or p_pokemon not between 0 and 1000 then\n    raise exception 'Invalid player score.';\n  end if;\n  member_id := pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex');\n  -- Lock room during registration to enforce its member cap.\n  perform 1 from public.gseb_quest_rooms_v1 r where r.room_code=p_room for update;\n  if not found then raise exception 'Group not found. Ask your organiser for a current invite.'; end if;\n  if not exists (select 1 from public.gseb_quest_members_v1 m where m.room_code=p_room and m.member_hash=member_id)\n     and (select count(*) from public.gseb_quest_members_v1 m where m.room_code=p_room)>=50 then\n    raise exception 'Group is full (50 members).';\n  end if;\n  if exists (select 1 from public.gseb_quest_members_v1 m where m.room_code=p_room and lower(m.nickname)=lower(nick) and m.member_hash<>member_id) then\n    raise exception 'Nickname is already taken in this group. Choose a different one.';\n  end if;\n  insert into public.gseb_quest_members_v1(room_code,member_hash,nickname,xp,max_xp,progress,pokemon,updated_at)\n  values (p_room,member_id,nick,p_xp,p_max_xp,p_progress,p_pokemon,pg_catalog.now())\n  on conflict (room_code,member_hash) do update set nickname=excluded.nickname,xp=excluded.xp,max_xp=excluded.max_xp,\n     progress=excluded.progress,pokemon=excluded.pokemon,updated_at=excluded.updated_at;\nend $$;\n\ncreate or replace function public.gseb_quest_list_v1(p_room text,p_token text)\nreturns table(nickname text,xp integer,max_xp integer,progress integer,pokemon integer,updated_at timestamptz,is_me boolean)\nlanguage plpgsql security definer set search_path = '' as $$\ndeclare member_id text;\nbegin\n  if p_room is null or p_room !~ '^[a-f0-9]{48}$' or p_token is null or p_token !~ '^[a-f0-9]{64}$' then\n    raise exception 'Invalid player identity.';\n  end if;\n  member_id := pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex');\n  if not exists(select 1 from public.gseb_quest_members_v1 m where m.room_code=p_room and m.member_hash=member_id) then\n    raise exception 'Join the group before viewing rankings.';\n  end if;\n  return query select m.nickname,m.xp,m.max_xp,m.progress,m.pokemon,m.updated_at,m.member_hash=member_id\n    from public.gseb_quest_members_v1 m where m.room_code=p_room;\nend $$;\n\ncreate or replace function public.gseb_quest_leave_v1(p_room text,p_token text)\nreturns void language plpgsql security definer set search_path = '' as $$\nbegin\n  if p_room is null or p_room !~ '^[a-f0-9]{48}$' or p_token is null or p_token !~ '^[a-f0-9]{64}$' then\n    raise exception 'Invalid player identity.';\n  end if;\n  delete from public.gseb_quest_members_v1 m where m.room_code=p_room\n    and m.member_hash=pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex');\nend $$;\n\nrevoke all on function public.gseb_quest_publish_v1(text,text,text,integer,integer,integer,integer) from public, anon, authenticated;\nrevoke all on function public.gseb_quest_list_v1(text,text) from public, anon, authenticated;\nrevoke all on function public.gseb_quest_leave_v1(text,text) from public, anon, authenticated;\ngrant execute on function public.gseb_quest_publish_v1(text,text,text,integer,integer,integer,integer) to anon, authenticated;\ngrant execute on function public.gseb_quest_list_v1(text,text) to anon, authenticated;\ngrant execute on function public.gseb_quest_leave_v1(text,text) to anon, authenticated;\ncommit;\n";
// Private live leaderboard. Only aggregates leave this browser, and only after opt-in.
const lbProfileSQL="-- Study Quest v8.2: optional trainer profiles for existing private groups.\n-- Run once in the SAME Supabase project as the existing leaderboard.\n-- Additive migration: no scores, rooms, member identities, or old RPCs are changed.\nbegin;\ncreate table if not exists public.gseb_quest_profiles_v1 (\n  room_code text not null,\n  member_hash text not null,\n  profile jsonb not null,\n  primary key(room_code, member_hash),\n  foreign key(room_code, member_hash)\n    references public.gseb_quest_members_v1(room_code, member_hash) on delete cascade\n);\nalter table public.gseb_quest_profiles_v1 enable row level security;\nrevoke all on table public.gseb_quest_profiles_v1 from public, anon, authenticated;\n\ncreate or replace function public.gseb_quest_list_profiles_v1(\n  p_room text, p_token text, p_profile jsonb\n)\nreturns table(\n  nickname text, xp integer, max_xp integer, progress integer, pokemon integer,\n  updated_at timestamptz, is_me boolean, trainer_profile jsonb\n)\nlanguage plpgsql security definer set search_path = '' as $$\ndeclare\n  caller_id text;\n  companion integer;\n  companion_name text;\n  safe_profile jsonb;\nbegin\n  if p_room is null or p_room !~ '^[a-f0-9]{48}$'\n      or p_token is null or p_token !~ '^[a-f0-9]{64}$' then\n    raise exception 'Invalid player identity.';\n  end if;\n  caller_id := pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex');\n  -- Lock only the caller's own existing membership, so a concurrent leave is safe.\n  perform 1 from public.gseb_quest_members_v1 m\n    where m.room_code=p_room and m.member_hash=caller_id for key share;\n  if not found then\n    raise exception 'Join the group before viewing rankings.';\n  end if;\n\n  if p_profile is null or p_profile = 'null'::jsonb then\n    delete from public.gseb_quest_profiles_v1 p\n      where p.room_code=p_room and p.member_hash=caller_id;\n  else\n    if pg_catalog.jsonb_typeof(p_profile) <> 'object'\n        or pg_catalog.octet_length(p_profile::text)>2048 then\n      raise exception 'Invalid trainer profile.';\n    end if;\n    if coalesce(p_profile->>'title','') not in ('default','seeker','scholar','champion','legend')\n        or coalesce(p_profile->>'frame','') not in ('default','silver','jade','gold','astral')\n        or coalesce(p_profile->>'accent','') not in ('default','amethyst','ocean','rose','sunrise')\n        or coalesce(p_profile->>'habitat','') not in ('default','grove','cosmos')\n        or coalesce(p_profile->>'orb_finish','') not in ('default','ivory','nocturne','aurora')\n        or coalesce(p_profile->>'stage','') !~ '^[0-5]$'\n        or coalesce(p_profile->>'orb_tier','') !~ '^[0-3]$'\n        or coalesce(p_profile->>'companion_id','') !~ '^(0|[1-9][0-9]{0,2})$'\n        or coalesce(p_profile->>'companion_shiny','') not in ('true','false')\n        or coalesce(pg_catalog.jsonb_typeof(p_profile->'companion_nickname'),'') <> 'string' then\n      raise exception 'Invalid trainer profile values.';\n    end if;\n    companion := (p_profile->>'companion_id')::integer;\n    companion_name := pg_catalog.btrim(p_profile->>'companion_nickname');\n    if companion > 151 or pg_catalog.char_length(companion_name)>24\n        or companion_name ~ '[[:cntrl:]]' then\n      raise exception 'Invalid companion.';\n    end if;\n    if companion>0 and not exists (\n      select 1 from public.gseb_quest_members_v1 m\n      where m.room_code=p_room and m.member_hash=caller_id and m.pokemon>0\n    ) then\n      raise exception 'Catch a companion before sharing it.';\n    end if;\n    -- Rebuild only the permitted public fields; never store arbitrary client data.\n    safe_profile := pg_catalog.jsonb_build_object(\n      'title',p_profile->>'title','frame',p_profile->>'frame',\n      'accent',p_profile->>'accent','habitat',p_profile->>'habitat',\n      'stage',(p_profile->>'stage')::integer,\n      'orb_tier',(p_profile->>'orb_tier')::integer,'orb_finish',p_profile->>'orb_finish',\n      'companion_id',companion,\n      'companion_shiny',companion>0 and (p_profile->>'companion_shiny')::boolean,\n      'companion_nickname',case when companion>0 then companion_name else '' end\n    );\n    insert into public.gseb_quest_profiles_v1(room_code,member_hash,profile)\n      values(p_room,caller_id,safe_profile)\n      on conflict(room_code,member_hash) do update set profile=excluded.profile\n      where gseb_quest_profiles_v1.profile is distinct from excluded.profile;\n  end if;\n\n  return query\n    select m.nickname,m.xp,m.max_xp,m.progress,m.pokemon,m.updated_at,\n      m.member_hash=caller_id,p.profile\n    from public.gseb_quest_members_v1 m\n    left join public.gseb_quest_profiles_v1 p\n      on p.room_code=m.room_code and p.member_hash=m.member_hash\n    where m.room_code=p_room;\nend $$;\n\nrevoke all on function public.gseb_quest_list_profiles_v1(text,text,jsonb) from public, anon, authenticated;\ngrant execute on function public.gseb_quest_list_profiles_v1(text,text,jsonb) to anon, authenticated;\ncommit;\n";
const lbStorageKey="gsebBoardsLeaderboard2027_v1";
const lbDraftKey="gsebBoardsLeaderboardRoomDraft_v1";
const lbGroupsKey="gsebBoardsLeaderboardGroups_v1";
let lbGroups=[],lbAdding=false;
const lbGroupKey=c=>c.url+"|"+c.room;
const lbGroupSignatures=new Map(),lbGroupFailures=new Set();
const lbLabel=c=>c.label||"Friends group";
let lbProfileSupport="unknown",lbProfileConfirmed=null;
let lbConfig=null,lbRows=[],lbRankBy="score",lbBusy=false,lbPending=false,lbLastPublished="",lbLastFetch=null,lbTimer=null;
const randomHex=bytes=>Array.from(crypto.getRandomValues(new Uint8Array(bytes)),b=>b.toString(16).padStart(2,"0")).join("");
function lbCleanConfig(c){
 if(!c||typeof c!=="object"||typeof c.url!=="string"||typeof c.key!=="string"||typeof c.room!=="string")throw Error("Invalid group invite.");
 const url=new URL(c.url.trim());if(url.protocol!=="https:"||url.port||url.username||url.password||url.search||url.hash||url.pathname!=="/"||!(/^[a-z0-9-]+\.supabase\.co$/).test(url.hostname))throw Error("Enter the Supabase project URL (https://…supabase.co).");
 const key=c.key.trim();
 let publicKey=/^sb_publishable_[A-Za-z0-9_-]{10,200}$/.test(key);
 if(!publicKey&&key.length<2048&&key.split(".").length===3){try{const claim=JSON.parse(atob(key.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));publicKey=claim.role==="anon"}catch(e){}}
 if(!publicKey)throw Error("Use the publishable or legacy anon public key, never a secret/service_role key.");
 const room=c.room.trim();if(!/^[a-f0-9]{48}$/.test(room))throw Error("Invalid room code.");
 return {url:url.origin,key,room};
}
function lbSavedConfig(c){
 const clean=lbCleanConfig(c);
 if(!/^[a-f0-9]{64}$/.test(c.token)||typeof c.nickname!=="string"||!c.nickname.trim()||c.nickname.length>28)throw Error("Invalid local identity");
 return {...clean,token:c.token,nickname:c.nickname,shareProfile:c.shareProfile===true,label:typeof c.label==="string"?c.label.trim().slice(0,40):"Friends group"};
}
function lbLoad(){
 try{
  const saved=localStorage.getItem(lbGroupsKey);
  if(saved!==null){
   const pack=JSON.parse(saved);
   for(const raw of pack.groups||[]){try{const c=lbSavedConfig(raw);if(!lbGroups.some(g=>lbGroupKey(g)===lbGroupKey(c)))lbGroups.push(c)}catch(e){}}
   lbConfig=lbGroups.find(g=>lbGroupKey(g)===pack.active)||lbGroups[0]||null;
   if(lbGroups.length||!pack.groups?.length)return;
  }
 }catch(e){}
 // Preserve the original identity, nickname and profile sharing preference during migration.
 try{const c=JSON.parse(localStorage.getItem(lbStorageKey)||"null");if(c){lbConfig=lbSavedConfig(c);lbGroups=[lbConfig];lbStore()}}catch(e){}
}
function lbStore(){
 try{
  localStorage.setItem(lbGroupsKey,JSON.stringify({groups:lbGroups,active:lbConfig?lbGroupKey(lbConfig):null}));
  // Retain the legacy active-group entry for older clients.
  if(lbConfig)localStorage.setItem(lbStorageKey,JSON.stringify(lbConfig));else localStorage.removeItem(lbStorageKey);
  return true;
 }catch(e){return false}
}
function lbActivate(conf){
 lbConfig=conf;lbAdding=false;lbRows=[];lbLastFetch=null;lbLastPublished="";lbProfileSupport="unknown";lbProfileConfirmed=null;
}
function lbStats(){
 const a=all(),xp=a.reduce((n,c)=>n+missionXP(c),0),max_xp=a.reduce((n,c)=>n+maxMissionXP(c),0);
 return {xp:challengeXP(state,xp,max_xp).eligible,max_xp,progress:mean(a),pokemon:ownedSpecies(state.catches).size};
}
const lbClamp=n=>Math.max(0,Math.min(1,n));
function lbScore(r){return Math.round((50*lbClamp(r.xp/Math.max(1,r.max_xp))+35*lbClamp(r.progress/100)+15*lbClamp(r.pokemon/dexSize))*10)/10}
const lbMetric=(r,k)=>k==="score"?lbScore(r):r[k];
function lbStatus(msg,error=false){$("lbStatus").textContent=msg;$("lbStatus").classList.toggle("lb-status-error",error)}
const lbProfileEnums={title:["default","seeker","scholar","champion","legend"],frame:["default","silver","jade","gold","astral"],accent:["default","amethyst","ocean","rose","sunrise"],habitat:["default","grove","cosmos"],orb_finish:["default","ivory","nocturne","aurora"]};
function lbSafeProfile(p){
 if(!p||typeof p!=="object"||Array.isArray(p))return null;
 const safe={};
 for(const [k,values] of Object.entries(lbProfileEnums)){if(!values.includes(p[k]))return null;safe[k]=p[k]}
 for(const [k,max] of [["stage",5],["orb_tier",3],["companion_id",151]]){
  if(!Number.isInteger(p[k])||p[k]<0||p[k]>max)return null;safe[k]=p[k];
 }
 safe.companion_shiny=safe.companion_id>0&&p.companion_shiny===true;
 safe.companion_nickname=safe.companion_id>0&&typeof p.companion_nickname==="string"?Array.from(p.companion_nickname.replace(/[\x00-\x1F\x7F]/g,"").trim()).slice(0,24).join(""):"";
 return safe;
}
function lbPlayerMarkup(r){
 const p=lbSafeProfile(r.trainer_profile),you=r.is_me?' <span class="tag">You</span>':"";
 const date='<div class="small">'+esc(new Date(r.updated_at).toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"short"}))+'</div>';
 if(!p)return '<span class="sq-lb-name" data-sq-tier="'+Math.min(5,Math.max(0,[10,25,50,75,100].filter(n=>r.pokemon+1>=n).length))+'"><span class="sq-lb-crest" aria-hidden="true">✦</span><b>'+esc(r.nickname)+'</b></span>'+you+date;
 const art=window.StudyQuestCosmetics.profileArt(p),species=dexById.get(p.companion_id);
 const companion=species?'<div class="sq-lb-companion"><img class="sq-lb-sprite" loading="lazy" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+(p.companion_shiny?"shiny/":"")+species.id+'.png" alt="'+esc((p.companion_shiny?"Shiny ":"")+species.name)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="sq-lb-sprite-fallback" hidden aria-hidden="true">✦</span><div class="sq-lb-companion-text"><b>'+esc(p.companion_nickname||species.name)+'</b><small>'+esc((p.companion_shiny?"Shiny · ":"")+(p.companion_nickname?species.name+" · ":"")+"Companion")+'</small></div></div>':"";
 return '<div class="sq-lb-profile"><div class="sq-lb-trainer"><span class="sq-lb-badge" data-frame="'+p.frame+'">'+art.crest+'</span><span class="sq-lb-trainer-copy"><b>'+esc(r.nickname)+'</b>'+you+'<span class="sq-lb-title">'+esc(art.title)+'</span></span><span class="sq-lb-orb" title="'+esc(art.orbName)+'" aria-label="'+esc(art.orbName)+'">'+art.orb+'</span></div>'+companion+'</div>'+date;
}
function leaderboardRender(){
 if(!state.profile)return;
 const s=lbStats();
 $("lbMyXP").textContent=s.xp.toLocaleString("en-IN");$("lbMyXPMax").textContent="of "+s.max_xp.toLocaleString("en-IN")+" available XP";
 $("lbMyProgress").textContent=s.progress+"%";$("lbMyProgressBar").style.width=s.progress+"%";
 $("lbMyPokemon").textContent=s.pokemon;$("lbMyScore").textContent=lbScore(s).toFixed(1);
 $("lbSetup").hidden=!!lbConfig&&!lbAdding;$("lbConnected").hidden=!lbConfig||lbAdding;
 $("lbGroupSwitch").hidden=!lbGroups.length;
 $("lbGroupSelect").innerHTML=lbGroups.map((g,i)=>'<option value="'+i+'" '+(g===lbConfig?'selected':'')+'>'+esc(lbLabel(g))+'</option>').join("");
 $("lbGroupSelect").disabled=lbBusy;$("lbAddGroup").disabled=lbBusy;$("lbRenameGroup").disabled=lbBusy||!lbConfig;$("lbCancelAdd").disabled=lbBusy;
 $("lbAddGroup").hidden=lbAdding;$("lbRenameGroup").hidden=lbAdding;$("lbCancelAdd").hidden=!lbAdding;
 $("lbGroupsSync").textContent=lbGroups.length>1?(lbGroupFailures.size?lbGroupFailures.size+" group(s) need a sync retry.":"Your study stats sync to all joined groups; each group has its own profile-sharing choice."):"";
 $("lbConnection").textContent=lbConfig?(lbBusy?"Syncing…":lbAdding?"Add a group":lbLastFetch?"Connected":"Ready to sync"):"Not connected";
 if(!lbConfig||lbAdding)return;
 $("lbProfileShare").checked=lbConfig.shareProfile===true;
 $("lbProfileShare").disabled=lbBusy;
 $("lbProfileSyncState").textContent=lbProfileSupport==="missing"?"Scores work normally. Ask the group owner to run the profile upgrade below.":lbBusy?"Syncing trainer profiles…":lbProfileSupport==="ready"?(lbProfileConfirmed!==lbConfig.shareProfile?"Sharing change not confirmed. Sync now to retry.":lbConfig.shareProfile?"Your equipped profile is shared in this group.":"Your cosmetics are private."): "Trainer profiles will be checked on your next sync.";
 const sorted=[...lbRows].sort((a,b)=>lbMetric(b,lbRankBy)-lbMetric(a,lbRankBy)||b.xp-a.xp||b.progress-a.progress||b.pokemon-a.pokemon||a.nickname.localeCompare(b.nickname));
 let rankNo=0,previous;
 $("lbRows").innerHTML=sorted.length?sorted.map((r,i)=>{
  const metric=lbMetric(r,lbRankBy);if(i===0||metric!==previous)rankNo=i+1;previous=metric;
  return `<tr class="${r.is_me?"lb-me":""}"><td>${rankNo===1?"🥇":rankNo===2?"🥈":rankNo===3?"🥉":rankNo}</td><td class="sq-lb-namecell">${lbPlayerMarkup(r)}</td><td>${r.xp.toLocaleString("en-IN")}</td><td>${r.progress}%</td><td>${r.pokemon}</td><td>${lbScore(r).toFixed(1)}</td></tr>`;
 }).join(""):'<tr><td colspan="6" class="note">No rankings loaded yet. Sync now to fetch your group.</td></tr>';
 $("lbUpdated").textContent=lbLastFetch?("Last successful sync: "+lbLastFetch.toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit"})+" IST · "+sorted.length+" player"+(sorted.length===1?"":"s")):"";
 document.querySelectorAll("[data-lb-sort]").forEach(b=>{b.classList.toggle("active",b.dataset.lbSort===lbRankBy);b.setAttribute("aria-pressed",String(b.dataset.lbSort===lbRankBy))});
}
function lbBusyUI(v){lbBusy=v;for(const b of document.querySelectorAll("#lbJoinForm button,#lbOwnerForm button,#lbLeave,#lbRefresh,#lbInvite"))b.disabled=v;leaderboardRender()}
async function lbRPC(conf,fn,body){
 const controller=new AbortController(),deadline=setTimeout(()=>controller.abort(),15000);
 try{
  const headers={"Content-Type":"application/json",apikey:conf.key};if(!conf.key.startsWith("sb_publishable_"))headers.Authorization="Bearer "+conf.key;
  const response=await fetch(conf.url+"/rest/v1/rpc/"+fn,{method:"POST",headers,body:JSON.stringify(body),signal:controller.signal,credentials:"omit",cache:"no-store"});
  const raw=await response.text();let data=null;try{if(raw)data=JSON.parse(raw)}catch(e){}
  if(!response.ok){const err=Error(data?.message?String(data.message).slice(0,220):"Database returned "+response.status+". Check your project URL, public key and setup SQL.");err.code=data?.code;err.status=response.status;throw err}
  return data;
 }catch(e){if(e.name==="AbortError")throw Error("Connection timed out. Check your internet and try again.");if(e instanceof TypeError)throw Error("Could not connect. Check your internet and Supabase project settings.");throw e}finally{clearTimeout(deadline)}
}
const lbIdentity=c=>({p_room:c.room,p_token:c.token});
function lbProfilePayload(c){return c?.shareProfile===true?lbSafeProfile(window.StudyQuestCosmetics?.publicProfile()):null}
const lbSignature=(s,c=lbConfig)=>JSON.stringify([s,c?.shareProfile===true,lbProfilePayload(c)]);
async function lbFetchRows(c,force){
 if(force||lbProfileSupport!=="missing"){
  try{
   const rows=lbSafeRows(await lbRPC(c,"gseb_quest_list_profiles_v1",{...lbIdentity(c),p_profile:lbProfilePayload(c)}));
   lbProfileSupport="ready";lbProfileConfirmed=c.shareProfile===true;return rows;
  }catch(e){
   if(e.code!=="PGRST202"&&e.code!=="42883"&&e.status!==404)throw e;
   lbProfileSupport="missing";lbProfileConfirmed=null;
  }
 }
 return lbSafeRows(await lbRPC(c,"gseb_quest_list_v1",lbIdentity(c)));
}
function lbPublish(c,s){return lbRPC(c,"gseb_quest_publish_v1",{...lbIdentity(c),p_nickname:c.nickname,p_xp:s.xp,p_max_xp:s.max_xp,p_progress:s.progress,p_pokemon:s.pokemon})}
function lbSafeRows(data){if(!Array.isArray(data))throw Error("Unexpected leaderboard response. Try running the setup SQL again.");return data.slice(0,50).filter(r=>r&&typeof r.nickname==="string"&&r.nickname.length<=28&&Number.isInteger(r.xp)&&Number.isInteger(r.max_xp)&&r.max_xp>0&&r.xp>=0&&r.xp<=r.max_xp&&Number.isInteger(r.progress)&&r.progress>=0&&r.progress<=100&&Number.isInteger(r.pokemon)&&r.pokemon>=0&&r.pokemon<=1000&&Number.isFinite(Date.parse(r.updated_at)))}
async function lbSyncOther(c,s,force){
 const k=lbGroupKey(c),signature=lbSignature(s,c);
 if(!force&&lbGroupSignatures.get(k)===signature)return;
 try{
  await lbPublish(c,s);
  try{await lbRPC(c,"gseb_quest_list_profiles_v1",{...lbIdentity(c),p_profile:lbProfilePayload(c)})}catch(e){if(e.code!=="PGRST202"&&e.code!=="42883"&&e.status!==404)throw e}
  lbGroupSignatures.set(k,signature);lbGroupFailures.delete(k);
 }catch(e){lbGroupFailures.add(k)}
}
async function leaderboardSync(force=false){
 if(!lbConfig||!state.profile||assessmentBlocked())return;
 if(lbBusy){lbPending=true;return}
 const conf=lbConfig,s=lbStats(),signature=lbSignature(s,conf),changed=signature!==lbLastPublished;
 const others=lbGroups.filter(g=>g!==conf&&(force||lbGroupSignatures.get(lbGroupKey(g))!==lbSignature(s,g)));
 if(!force&&!changed&&!others.length)return;
 lbBusyUI(true);
 if(!lbAdding)lbStatus("Syncing group scores…");
 const current=(async()=>{
  if(!force&&!changed)return;
  try{
   await lbPublish(conf,s);
   lbRows=await lbFetchRows(conf,force);lbLastFetch=new Date();lbLastPublished=signature;
   lbGroupSignatures.set(lbGroupKey(conf),signature);lbGroupFailures.delete(lbGroupKey(conf));
   if(!lbAdding)lbStatus(lbProfileSupport==="ready"?"Live group · scores and opted-in trainer profiles are up to date.":"Live group · your updated stats are shared with invited friends.");
  }catch(e){lbGroupFailures.add(lbGroupKey(conf));if(!lbAdding)lbStatus("Sync failed: "+e.message+(lbLastFetch?" Showing the last successful rankings.":"")+" Your profile sharing change may not have reached the group yet. Please retry.",true)}
 })();
 try{await Promise.all([current,...others.map(c=>lbSyncOther(c,s,force))])}
 finally{lbBusyUI(false);if(lbPending){lbPending=false;leaderboardSchedule()}}
}
function leaderboardSchedule(){
 if(!lbConfig||!state.profile||assessmentBlocked())return;
 clearTimeout(lbTimer);lbTimer=setTimeout(()=>leaderboardSync(false),1100);
}
function lbMakeInvite(c){return "GSEB1."+btoa(JSON.stringify({url:c.url,key:c.key,room:c.room}))}
function lbDecodeInvite(text){text=text.trim();if(text.length>5000||!text.startsWith("GSEB1."))throw Error("Paste the complete friend invite code starting with GSEB1.");try{return lbCleanConfig(JSON.parse(atob(text.slice(6))))}catch(e){throw Error("This invite is invalid. Ask your friend to copy it again.")}}
async function lbCopy(value,field=null){try{if(navigator.clipboard){await navigator.clipboard.writeText(value);return true}}catch(e){}if(field){field.focus();field.select();try{if(document.execCommand("copy"))return true}catch(e){}}window.prompt("Copy this text:",value);return false}
let lbOwnerRoom="";
function lbSetSQL(){
 if(!lbOwnerRoom){
  try{lbOwnerRoom=localStorage.getItem(lbDraftKey)||""}catch(e){}
  if(!/^[a-f0-9]{48}$/.test(lbOwnerRoom)){lbOwnerRoom=randomHex(24);try{localStorage.setItem(lbDraftKey,lbOwnerRoom)}catch(e){}}
 }
 $("lbSQL").value=lbSQLTemplate.replace("__ROOM__",lbOwnerRoom)+"\n"+lbProfileSQL;
}
async function lbJoin(clean,nickname,label){
 if(lbBusy)return;
 const valid=lbCleanConfig(clean),existing=lbGroups.find(g=>lbGroupKey(g)===lbGroupKey(valid));
 if(existing){lbActivate(existing);lbStore();leaderboardRender();leaderboardSync(true);return}
 if(lbGroups.length>=10)throw Error("You can save up to 10 private groups on this device.");
 nickname=nickname.trim();if(!nickname||nickname.length>28)throw Error("Choose a nickname of 1–28 characters.");
 const conf={...valid,nickname,token:randomHex(32),shareProfile:false,label:label.trim().slice(0,40)||("Friends group "+(lbGroups.length+1))};
 const s=lbStats();lbBusyUI(true);lbStatus("Connecting your leaderboard…");
 try{
  // Registration and first publish are a single scoped database call.
  await lbPublish(conf,s);
  lbGroups.push(conf);lbActivate(conf);const persisted=lbStore();
  if(conf.room===lbOwnerRoom){lbOwnerRoom="";try{localStorage.removeItem(lbDraftKey)}catch(e){}$("lbOwnerDetails").open=false}
  $("lbJoinGroupName").value="";$("lbInviteInput").value="";$("lbOwnerGroupName").value="";
  leaderboardRender();
  try{lbRows=await lbFetchRows(conf,true);lbLastFetch=new Date();lbLastPublished=lbSignature(s,conf);lbGroupSignatures.set(lbGroupKey(conf),lbLastPublished)}catch(e){lbStatus("Joined successfully, but rankings could not be loaded yet. Tap Sync now.",true);return}
  lbStatus(persisted?"Connected! Your score is shared. Copy the invite for your friends.":"Connected for this session only: browser storage is unavailable. Leaving or closing the file can lose your group identity.",!persisted);
 }finally{lbBusyUI(false)}
}
$("lbJoinForm").onsubmit=async e=>{e.preventDefault();try{await lbJoin(lbDecodeInvite($("lbInviteInput").value),$("lbJoinName").value,$("lbJoinGroupName").value)}catch(err){lbStatus("Could not join: "+err.message,true)}};
$("lbOwnerForm").onsubmit=async e=>{e.preventDefault();try{lbSetSQL();await lbJoin({url:$("lbProjectURL").value,key:$("lbPublicKey").value,room:lbOwnerRoom},$("lbOwnerName").value,$("lbOwnerGroupName").value)}catch(err){lbStatus("Could not connect: "+err.message,true)}};
$("lbOwnerDetails").ontoggle=()=>{if($("lbOwnerDetails").open)try{lbSetSQL()}catch(e){lbStatus("This browser could not generate a secure room code.",true)}};
$("lbCopySQL").onclick=async()=>{try{lbSetSQL();const ok=await lbCopy($("lbSQL").value,$("lbSQL"));lbStatus(ok?"Setup SQL copied. Run it in your Supabase SQL Editor.":"Copy the selected SQL, then run it in your Supabase SQL Editor.")}catch(e){lbStatus("Could not generate setup SQL: "+e.message,true)}};
$("lbInvite").onclick=async()=>{if(lbConfig){const ok=await lbCopy(lbMakeInvite(lbConfig));lbStatus(ok?"Invite copied. Send it privately to friends using this dashboard.":"Copy the friend invite manually.")}};
$("lbRefresh").onclick=()=>leaderboardSync(true);
$("lbGroupSelect").onchange=()=>{
 if(lbBusy)return;const next=lbGroups[Number($("lbGroupSelect").value)];if(!next)return;
 lbActivate(next);lbStore();leaderboardRender();leaderboardSync(true);
};
$("lbAddGroup").onclick=()=>{
 if(lbBusy)return;lbAdding=true;
 if(lbConfig){$("lbProjectURL").value=lbConfig.url;$("lbPublicKey").value=lbConfig.key;$("lbOwnerName").value=lbConfig.nickname;$("lbJoinName").value=lbConfig.nickname}
 lbStatus("Join with a new invite or create a separate private room in the same Supabase project.");
 leaderboardRender();
};
$("lbCancelAdd").onclick=()=>{if(lbBusy)return;lbAdding=false;leaderboardRender();leaderboardSync(true)};
$("lbRenameGroup").onclick=()=>{
 if(lbBusy||!lbConfig)return;const label=prompt("Group name on this device:",lbLabel(lbConfig));
 if(label===null||!label.trim())return;lbConfig.label=label.trim().slice(0,40);lbStore();leaderboardRender();
};
$("lbProfileSQL").value=lbProfileSQL;
$("lbCopyProfileSQL").onclick=async()=>{const ok=await lbCopy(lbProfileSQL,$("lbProfileSQL"));lbStatus(ok?"Profile upgrade SQL copied. Run it in the existing Supabase project.":"Copy the selected upgrade SQL and run it in the existing project.")};
$("lbProfileShare").onchange=()=>{
 if(!lbConfig||lbBusy)return;
 lbConfig.shareProfile=$("lbProfileShare").checked;
 if(!lbStore())lbStatus("Profile choice could not be saved locally; it applies to this session.",true);
 leaderboardSync(true);
};
$("lbLeave").onclick=async()=>{if(!lbConfig||lbBusy||!confirm("Leave this friends group and remove your leaderboard entry? Your local study progress stays."))return;lbBusyUI(true);try{await lbRPC(lbConfig,"gseb_quest_leave_v1",lbIdentity(lbConfig));const leaving=lbGroupKey(lbConfig);lbGroups=lbGroups.filter(g=>lbGroupKey(g)!==leaving);lbGroupSignatures.delete(leaving);lbGroupFailures.delete(leaving);lbActivate(lbGroups[0]||null);lbStore();lbStatus("You left only that group. Your other groups and study progress are unchanged.");if(lbConfig)lbPending=true}catch(e){lbStatus("Could not leave: "+e.message+". Your group identity is kept so you can retry.",true)}finally{lbBusyUI(false)}};
document.querySelectorAll("[data-lb-sort]").forEach(b=>b.onclick=()=>{lbRankBy=b.dataset.lbSort;leaderboardRender()});
lbLoad();
setInterval(()=>{if(lbConfig&&state.profile&&!document.hidden&&$("page-leaderboard").classList.contains("active"))leaderboardSync(true)},30000);

challengeInit();
$("todayLabel").textContent="Tracker date · "+fmt(todayISO());openDashboard();

setInterval(milestoneRender,60000);
window.addEventListener("focus",milestoneRender);

