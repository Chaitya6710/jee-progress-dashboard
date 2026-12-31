/* v8.12 — Daily quests: one or two original goals selected by hidden effort estimates.
   The original challengeV7 record, lifetime XP, goal IDs and rewards are untouched. */
(()=>{
 "use strict";
 // These are approximate internal study-effort budgets, not timers or promises.
 const modes={light:120,balanced:210,intensive:270},validMode=x=>Object.hasOwn(modes,x);
 const mode=st=>validMode(st.dailyMode)?st.dailyMode:"balanced";
 const quick=c=>["Strong","Just revision"].includes(c.status);
 const studied=c=>quick(c)||["Moderate","Mostly done"].includes(c.status)||c.goalDone?.[0]===true;
 const key=(id,i)=>id+"::"+i;
 const pending=c=>[0,1,2].find(i=>c.goalDone?.[i]!==true);
 const goalSeen=(st,c,i)=>st.dailyGoalSeen?.[key(c.id,i)]===true;
 const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
 const rank=cs=>[...cs].sort((a,b)=>(b.score||0)-(a.score||0));
 const history=st=>Array.isArray(st.dailyHistory)?st.dailyHistory:[];
 const recentCards=st=>history(st).slice(-4).flatMap(d=>Array.isArray(d.cards)?d.cards:[]);
 function markSeen(st,ctx){
  let changed=false;
  if(!st.dailyGoalSeen||typeof st.dailyGoalSeen!=="object"||Array.isArray(st.dailyGoalSeen)){st.dailyGoalSeen={};changed=true}
  for(const c of ctx.chapters)for(let i=0;i<3;i++)if(c.goalDone?.[i]===true&&!goalSeen(st,c,i)){st.dailyGoalSeen[key(c.id,i)]=true;changed=true}
  return changed;
 }
 function assigned(ctx){
  const pool=rank(ctx.dailyScope?.length?ctx.dailyScope:ctx.chapters),unfinished=pool.filter(c=>pending(c)!==undefined);
  // Boards' assigned chapter board exposes the first two pending chapters per subject.
  if(ctx.mode!=="boards")return unfinished;
  const counts={};return unfinished.filter(c=>(counts[c.subject]=(counts[c.subject]||0)+1)<=2);
 }
 function taskType(c,i,review=false){
  if(review)return "revision";
  if(quick(c))return i===2?"correction":"practice";
  return ["concept","practice","correction"][i]||"revision";
 }
 function options(ctx,c,type,role,original){
  const sub=c.subject||"",language=sub.startsWith("English")||sub==="Sanskrit",writing=language&&/grammar|writing|language.use|format/i.test(original||""),computer=sub==="Computer",biology=sub==="Biology";
  const core=role==="main";
  if(type==="concept"){
   if(writing)return ["Review one rule or writing format from this objective; work through one example.","Study one part of the language rules or prescribed format; write a small checklist.","Finish the next grammar or writing concept and explain one correct usage."];
   if(language)return ["Read one section of the prescribed text and recall three key ideas or meanings.","Work through the next part of the text; note two important details and one question.","Revise a meaningful passage and write a short summary from memory."];
   if(computer)return ["Study one topic from the chapter goal; trace a representative example or command.","Work through the next concept and note three key rules or syntax points.","Continue the chapter lesson; practise one example and explain its output or purpose."];
   if(biology)return ["Study one process or structure from the chapter goal and recall its key points.","Cover the next textbook subsection; sketch or recall a relevant labelled diagram.","Finish one topic and explain the mechanism or relationship without copying notes."];
   return ctx.mode==="jee"?["Continue the chapter lecture; finish one meaningful subtopic and note its key ideas.","Work through the next part of your chapter lesson and reproduce one representative example.","Cover one fresh concept from the chapter objective; recall the important relations or exceptions without notes.","Finish the next lecture section and record one concept you can now explain independently."]:["Cover one meaningful textbook subsection and note its main definitions or formulas.","Work through the next chapter concept and one representative textbook example.","Study one part of the chapter objective; recall three important points without notes."];
  }
  if(type==="correction"){
   if(language)return ["Correct two weak answers or language items from your chapter practice.","Rewrite one difficult answer with the correct textual details or format.","Review two difficult answers and write accurate versions without copying."];
   if(computer)return ["Revisit two challenging MCQ options or code traces and explain the correct rules.","Retry two missed or tricky questions from your chapter objective without hints.","Identify one recurring syntax or concept error and correct two examples."];
   return ["Retry two missed or uncertain questions from the chapter objective without help.","Review two mistakes or tricky questions in your latest practice; explain the correct method.","Redo two difficult questions from your chapter set and note the key reasoning."];
  }
  if(writing)return ["Attempt three grammar or language-use items from the chapter objective, or outline one prescribed writing answer.","Practise one section of a writing-format answer or three fresh language items.","Check three short language items or improve one part of a prescribed writing response."];
  if(language)return ["Answer three fresh short questions, extracts or translations from this chapter.","Recall three important textual details and answer two relevant questions.","Practise two short answers and check their wording against the text."];
  if(computer)return ["Solve three fresh chapter MCQs, including output or syntax where relevant.","Attempt three concept or code-trace questions from this chapter.","Practise three new MCQs and explain why one answer is correct."];
  if(biology)return ["Answer three fresh board-style questions and recall the relevant key terms.","Practise three chapter questions; include a diagram or process if relevant.","Try three fresh MCQs or short answers, then check the textbook terminology."];
  if(ctx.mode==="jee")return core?["Solve five JEE Main PYQs towards the chapter's practice objective.","Attempt a fresh batch of five chapter PYQs without looking at solutions.","Practise five PYQs from a different subtopic and flag uncertain answers."]:["Solve three fresh JEE Main PYQs from the chapter's practice or revision goal.","Attempt three different PYQs and check the reasoning.","Practise three new chapter PYQs without notes, then revisit one uncertain answer."];
  return core?["Attempt five board-style questions towards the chapter's practice objective.","Complete a fresh batch of five textbook or past-board questions.","Solve five chapter questions, showing marking steps where relevant."]:["Attempt three fresh textbook or board questions from the chapter's practice or revision goal.","Practise three different board-style questions and check the marking points.","Answer three fresh questions from a different subtopic, using textbook keywords."];
 }
 // Estimate the effort of the actual objective, not just the chapter's difficulty.
 // Lecture and written-practice estimates intentionally differ by exam and subject.
 function estimate(ctx,c,i,review=false){
  const subject=c.subject||"",type=taskType(c,i,review),text=String(c.goalText?.[i]||"");
  const level={Low:0,Easy:0,Medium:1,High:2,Hard:2}[c.difficulty]??1;
  const language=subject.startsWith("English")||subject==="Sanskrit",computer=subject==="Computer",bio=subject==="Biology";
  if(review)return ctx.mode==="jee"?20+level*5:15+level*5;
  if(type==="concept"){
   if(ctx.mode==="jee")return [100,160,235][level];
   if(language)return [30,45,60][level];
   if(computer||bio)return [50,75,110][level];
   return [65,110,165][level];
  }
  if(type==="correction")return (ctx.mode==="jee"?35:25)+level*10;
  if(language&&/writing (?:task|answer)|format answers/i.test(text))return 35+level*10;
  const count=Number(text.match(/\b(\d+)\s+(?:(?:fresh|recent|new|mixed|different|chapter|timed|board-style|board|short|textbook|JEE Main|previous-year)\s+)*(?:PYQs?|MCQs?|questions?|problems?|items?|answers?|exercises?)/i)?.[1])|| (quick(c)?5:ctx.mode==="jee"?[8,12,16][level]:[6,9,12][level]);
  return Math.round(count*(ctx.mode==="jee"?(subject==="Mathematics"?5:subject==="Physics"?4:3.5):language||computer||bio?3:4)+10+level*5);
 }
 function make(ctx,st,c,i,role,review=false){
  const previouslySeen=!review&&goalSeen(st,c,i);
  const fullLinked=!review&&!previouslySeen&&c.goalDone?.[i]!==true;
  const fresh=review||previouslySeen;
  const type=taskType(c,i,fresh),original=String(c.goalText?.[i]||"Review the chapter quest.");
  const variants=options(ctx,c,type,role,original),recent=recentCards(st);
  const used=new Set(recent.filter(x=>x.id===c.id&&x.goal===i&&x.type===type).map(x=>x.action));
  const available=variants.filter(s=>!used.has(s)),pool=available.length?available:variants;
  const action=fullLinked?original:pool[hash(ctx.today+"|"+c.id+"|"+i+"|"+role)%pool.length];
  return {kind:"manual",action,chapters:[{id:c.id,label:c.subjectLabel+" · "+c.name}],xp:5,claimed:false,hits:[],linked:true,goalIndex:i,goalText:original,role,type,review:fresh,fullLinked,autoEligible:fullLinked};
 }
 function plan(ctx,st,milestone){
  const scope=rank(ctx.dailyScope?.length?ctx.dailyScope:ctx.chapters);
  if(!scope.length)return null;
  const focusIds=new Set(milestone?.tasks?.[0]?.chapters?.map(c=>c.id)||[]),focusScope=new Set(ctx.focus?.chapters?.map(c=>c.id)||[]);
  const last=history(st).at(-1)?.cards||[],recent=recentCards(st);
  const queue=assigned(ctx),budget=modes[mode(st)];
  function order(pool,role){
   const sorted=rank(pool);
   return sorted.map((c,index)=>{
    const repeat=last.some(x=>x.id===c.id),recentN=recent.filter(x=>x.id===c.id).length;
    const position=1-index/Math.max(1,sorted.length);
    return {c,value:position*25+(focusIds.has(c.id)?5:focusScope.has(c.id)?3:0)+(c.done>0&&c.done<3?4:0)-(repeat?9:0)-Math.min(recentN,3)*2+(hash(ctx.today+"|"+role+"|"+c.id)%100)/100};
   }).sort((a,b)=>b.value-a.value).map(x=>x.c);
  }
  const pendingTask=c=>({c,i:pending(c),review:false});
  const completedTask=c=>({c,i:1,review:true});
  const cost=p=>estimate(ctx,p.c,p.i,p.review||goalSeen(st,p.c,p.i));
  // Start with an actual unfinished objective from a chapter that still needs work.
  // Prefer the priority queue, but an all-day lecture stands alone rather than stacking
  // another required task on it. Strong chapters remain valid when everything else is cleared.
  const mainPool=order(queue.filter(c=>!quick(c)),"main");
  const alternatives=order(queue,"main");
  const primary=(mainPool[0]||alternatives[0]);
  const main=primary?pendingTask(primary):completedTask(order(scope,"main-review")[0]);
  const tasks=[make(ctx,st,main.c,main.i,"main",main.review)];
  const remaining=budget-cost(main);
  // A second objective must fit the remaining effort estimate. Prefer Strong / Just
  // revision, then other studied chapters, then a suitably short pending objective.
  // No more than two assignments total, and no two long concept objectives in one day.
  // Include studied chapters in the current exam scope even if they sit below
  // the Boards two-per-subject queue; Open quest can reveal that exact objective.
  const secondQueue=scope.filter(c=>c.id!==main.c.id&&pending(c)!==undefined&&(queue.some(q=>q.id===c.id)||studied(c)));
  const pendingOthers=order(secondQueue,"second").map(pendingTask);
  const completeOthers=order(scope.filter(c=>c.id!==main.c.id&&c.done===3),"review").map(completedTask);
  const tier=p=>quick(p.c)?(p.review?1:0):studied(p.c)?(p.review?3:2):4;
  const candidates=[...pendingOthers,...completeOthers].filter(p=>cost(p)<=remaining&&(!p.review||studied(p.c))&&!(tasks[0].type==="concept"&&taskType(p.c,p.i,p.review)==="concept"&&cost(p)>60));
  candidates.sort((a,b)=>tier(a)-tier(b)||Number(a.c.subject===main.c.subject)-Number(b.c.subject===main.c.subject));
  const second=candidates[0];
  if(second)tasks.push(make(ctx,st,second.c,second.i,studied(second.c)?"revision":"extra",second.review));
  return {schema:812,date:ctx.today,mode:mode(st),tasks,bonus:5,bonusClaimed:false};
 }
 function remember(st,record){
  if(!record||![811,812].includes(record.schema))return;
  const cards=record.tasks.filter(t=>t.linked).map(t=>({id:t.chapters[0].id,goal:t.goalIndex,type:t.type,action:t.action}));
  st.dailyHistory=[...history(st).filter(r=>r.date!==record.date),{date:record.date,cards}].slice(-7);
 }
 function reconcile(record,fresh,ids){
  if(!record||![811,812].includes(record.schema)||!fresh)return false;
  const used=new Set(record.tasks.filter(t=>t.claimed||t.chapters.every(c=>ids.has(c.id))).flatMap(t=>t.chapters.map(c=>c.id)));
  let changed=false;
  for(let i=0;i<record.tasks.length;i++){
   const t=record.tasks[i];
   if(t.claimed||t.chapters.every(c=>ids.has(c.id)))continue;
   const candidate=fresh.tasks.find(n=>(i===0||n.role!=="main")&&!used.has(n.chapters[0].id));
   if(candidate){record.tasks[i]={...candidate,xp:t.xp,role:t.role};used.add(candidate.chapters[0].id);changed=true}
  }
  return changed;
 }
 function sync(st,record,ctx,claim){
  if(!record||![811,812].includes(record.schema)||record.date!==ctx.today)return false;
  let changed=false;
  for(let i=0;i<record.tasks.length;i++){
   const t=record.tasks[i],c=ctx.chapters.find(c=>c.id===t.chapters[0]?.id);
   if(t.linked&&!t.claimed&&t.autoEligible&&c&&c.goalDone?.[t.goalIndex]===true&&!goalSeen(st,c,t.goalIndex)){
    t.hits=[c.id];changed=claim(st,record,i,"daily")||changed;
   }
  }
  return changed;
 }
 window.SQDaily={modes,mode,validMode,markSeen,plan,remember,reconcile,sync};
})();
