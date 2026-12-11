/* Tasknest app */
{
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const $=id=>document.getElementById(id);
const T=ymd(new Date());
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const PAL=['#5aa9e6','#3cbf86','#e8789a','#8b6ce6','#f08a5d','#2bb3c0','#d4a017'];
const MOODS=[['Rough','#a3abb8'],['Meh','#a9cdf0'],['Okay','#f7c9a3'],['Good','#a6e4c3'],['Great','#5ccf96']];
const KEY='daybook-v1';
const X='<svg width="13" height="13" viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const okc=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
const hues=['#2f6fed','#00a862','#d9480f','#8e44ad'];

const ROLES={
  k12:{name:'School (K–12)',tasks:'Tasks & homework',ph:'Add homework, like Read ch. 5',cls:'class',grades:true,gpa:false,genesis:true},
  college:{name:'College',tasks:'Assignments & tasks',ph:'Add an assignment, like Lab 4 writeup',cls:'course',grades:true,gpa:true,genesis:false},
  work:{name:'Work & life',tasks:'Tasks',ph:'Add a task, like Prep slides for Monday',cls:'class',grades:false,gpa:false,genesis:false}};
const RD={
  k12:{subj:[['Physics','#5aa9e6'],['Econ','#3cbf86'],['English','#e8789a'],['Personal','#8b6ce6']],
    open:[['Physics problem set, ch. 7','Physics',0,'h','Problems 12, 15, 21, 30\nShow free body diagrams for 21'],['Econ unit 4 review sheet','Econ',1,'m'],['Essay draft: intro + 2 body paragraphs','English',3,'h',"Thesis: setting mirrors the main character's isolation.\nUse quotes from ch. 2 and ch. 9"],['Email counselor about rec letters','Personal',-1,'m'],['Vocab flashcards','English',0,'l','','daily'],['Lab report: projectile motion','Physics',5,'m'],['Practice graph: price ceilings','Econ',2,'l'],['Pack swim bag','Personal',0,'l','','weekdays'],['Unit test: kinematics','Physics',8,'h']],
    done:['Physics notes 6.2','Econ HW 4.1','Vocab quiz study','Lab data table','Supply shift practice','Read ch. 4','Quiz corrections','Econ HW 3.4','Outline essay','Physics notes 6.1','Update resume','Econ FRQ 2019','Problem set ch. 6','Read ch. 3'],
    habits:['Study 45 min','Read 20 pages','Workout','Phone off by 11'],
    projects:[['Study website',12,[['Pick a name',1],['Build unit 3 page',1],['Draw-the-curve quiz',0],['Push to GitHub Pages',0]]],['Science poster',6,[['Run gel',1],['Write methods',1],['Results figure',1],['Print poster',0]]],['College essays',22,[['Brainstorm',1],['Common App draft',0],['Supplements',0]]]],
    classes:[['AP Physics',0,4,'weighted',[['Tests',50],['Quizzes',30],['Labs',20]],[['Unit 1 test','Tests',46,50],['Unit 2 test','Tests',41,50],['Quiz 1.1','Quizzes',9,10],['Quiz 1.2','Quizzes',8,10],['Quiz 2.1','Quizzes',10,10],['Lab: free fall','Labs',19,20],['Lab: friction','Labs',17,20]]],
      ['AP Micro',1,4,'simple',[['Homework',0],['Quizzes',0],['Tests',0]],[['HW 1','Homework',10,10],['Unit 2 quiz','Quizzes',18,20],['Unit 2 test','Tests',44,50],['FRQ practice','Homework',8,10],['Unit 3 test','Tests',47,50]]],
      ['English 11',2,4,'weighted',[['Major',60],['Minor',40]],[['Essay 1','Major',88,100],['Reading quiz','Minor',9,10],['Socratic seminar','Minor',18,20],['Unit test','Major',81,100]]]],
    wins:['Got a 10/10 on the Quiz 2.1 retake','Finished the lab report early','Helped a friend with supply and demand','Swam my fastest 100 free'],
    journal:'Long day but got the physics set mostly done. Swim practice felt good.'},
  college:{subj:[['Calc II','#5aa9e6'],['Intro CS','#3cbf86'],['Psych 101','#e8789a'],['Personal','#8b6ce6']],
    open:[['Problem set 6: series','Calc II',0,'h','Problems 3, 7, 12, 18\nRatio test for 12'],['Lab 4 writeup','Intro CS',1,'m'],['Read ch. 8 and take notes','Psych 101',2,'m'],['Email professor about office hours','Personal',-1,'m'],['Review lecture notes','Calc II',0,'l','','weekdays'],['Project milestone 2: linked list','Intro CS',5,'h','Push to repo by 11:59pm\nWrite tests for insert and delete'],['Midterm: Calc II','Calc II',9,'h'],['Laundry','Personal',0,'l','','weekly'],['Discussion post: memory','Psych 101',3,'l']],
    done:['Problem set 5','Lab 3 writeup','Read ch. 7','Quiz 4 study','Recitation worksheet','Psych response paper','Debug project milestone 1','Office hours: Calc','Flashcards ch. 6','Apply for campus job','Problem set 4','Read ch. 6'],
    habits:['Go to every lecture','Gym','Read 20 pages','Sleep by 1am'],
    projects:[['CS final project',20,[['Pick a topic',1],['Proposal',1],['Prototype',0],['Final demo',0]]],['Internship apps',14,[['Update resume',1],['Cover letter',0],['Apply to 5 roles',0]]],['Psych research paper',25,[['Find 6 sources',1],['Outline',0],['Draft',0]]]],
    classes:[['Calc II',0,4,'weighted',[['Exams',60],['Homework',25],['Quizzes',15]],[['Midterm 1','Exams',82,100],['Problem set 1','Homework',19,20],['Problem set 2','Homework',18,20],['Quiz 1','Quizzes',8,10],['Quiz 2','Quizzes',9,10]]],
      ['Intro CS',1,4,'weighted',[['Projects',40],['Exams',40],['Labs',20]],[['Project 1','Projects',95,100],['Midterm','Exams',88,100],['Lab 1','Labs',10,10],['Lab 2','Labs',9,10]]],
      ['Psych 101',2,3,'simple',[['Papers',0],['Exams',0]],[['Response paper 1','Papers',46,50],['Exam 1','Exams',84,100]]]],
    wins:['Finally understood the ratio test','Project 1 passed every test case','Got an interview call back','Made it to the gym 4 days'],
    journal:'Office hours actually helped a lot. Need to start the CS milestone earlier this time.'},
  work:{subj:[['Work','#5aa9e6'],['Meetings','#3cbf86'],['Personal','#e8789a'],['Errands','#8b6ce6']],
    open:[['Prep slides for Monday standup','Work',0,'h','Q4 numbers on slide 3\nAsk Dana for the updated chart'],['Reply to client email','Work',0,'m'],['Quarterly report draft','Work',3,'h'],['1:1 with manager','Meetings',1,'m','Talk about the new project and time off in March'],['Book dentist appointment','Personal',-1,'m'],['Groceries','Errands',0,'l','','weekly'],['Team planning meeting','Meetings',2,'m'],['Water the plants','Personal',0,'l','','daily'],['Renew car registration','Errands',6,'m']],
    done:['Send weekly update','Fix onboarding doc','Expense report','Client call notes','Pay rent','Clean inbox','Review pull request','Schedule team lunch','Return package','Update project tracker','Call mom','Gym bag ready'],
    habits:['Inbox zero','Walk 20 min','Read 20 pages','No screens after 11'],
    projects:[['Q1 report',10,[['Gather numbers',1],['Draft',1],['Review with team',0],['Send to leadership',0]]],['Website refresh',30,[['Audit pages',1],['New homepage copy',0],['Launch',0]]],['Apartment move',45,[['Pick movers',1],['Pack kitchen',0],['Change address',0]]]],
    classes:[],
    wins:['Shipped the onboarding doc','Client said the slides were great','Walked every day this week','Cooked instead of ordering'],
    journal:'Too many meetings today. Blocking two hours of focus time tomorrow morning.'}};
function sample(role='k12'){const r=RD[role]||RD.k12;
  const subjects=r.subj.map(([name,color])=>({name,color})),sn=subjects.map(s=>s.name);
  const tasks=r.open.map(([title,tag,d,pri,notes='',repeat='none'])=>({id:uid(),title,tag,due:add(T,d),pri,done:false,notes,repeat}))
    .concat(r.done.map((title,i)=>({id:uid(),title,tag:sn[i%sn.length],due:add(T,-(i+1)),pri:'m',done:true,doneAt:add(T,-(i+1)),notes:'',repeat:'none'})));
  const hdays=[[0,1,2,3,5,6,7,8,9,12],[1,2,3,4,6,9,10,13],[0,2,4,6,7,9,11],[1,2,5,8]];
  const habits=r.habits.map((name,i)=>({id:uid(),name,days:hdays[i].map(d=>add(T,-d))}));
  const projects=r.projects.map(([name,due,st],i)=>({id:uid(),name,c:[0,3,2][i],due:add(T,due),steps:st.map(([t,d])=>({id:uid(),t,done:!!d}))}));
  const log=[[0,0,25],[0,1,25],[1,0,50],[1,2,25],[2,1,50],[3,0,25],[3,2,50],[4,1,25],[5,0,75],[6,2,25]].map(([d,i,mins])=>({date:add(T,-d),subj:sn[i],mins,task:''}));
  const days={};[4,3,4,5,2,3,4,4,3,5,4,3,2,4,5,4,3,4,4,5].forEach((m,i)=>{days[add(T,-i-1)]={mood:m,water:4+(i*3)%5,meals:{b:i%3!==0,l:true,d:true},journal:'',win:''}});
  days[T]={mood:4,water:3,meals:{b:true,l:true,d:false},journal:'',win:''};days[add(T,-1)].journal=r.journal;
  [1,2,4,6].forEach((d,i)=>days[add(T,-d)].win=r.wins[i]);
  const classes=r.classes.map(([name,c,cr,mode,cats,items])=>({id:uid(),name,c,cr,mode,cats:cats.map(([n,w])=>({n,w})),items:items.map(([n,cat,e,p])=>({id:uid(),n,cat,e,p}))}));
  return {v:2,role,isSample:true,theme:'auto',subjects,tasks,habits,projects,focus:{work:25,ratio:5,flow:false,streak:35,log},classes,wellness:{days}}}
function blank(role){const d={v:2,role,isSample:false,theme:'auto',subjects:(RD[role]||RD.k12).subj.map(([name,color])=>({name,color})),tasks:[],habits:[],projects:[],focus:{work:25,ratio:5,flow:false,streak:0,log:[]},classes:[],wellness:{days:{}},tags:DEFTAGS.map(x=>({...x})),sortMode:'urgency'};if(!role)delete d.role;return d}
const KEEP=d=>({theme:d.theme,scheme:d.scheme,font:d.font,bg:d.bg,tags:d.tags||DEFTAGS.map(x=>({...x}))});
function migrate(d){if(!d||typeof d!=='object')return blank();if(d.isSample)return Object.assign(blank(d.role),KEEP(d));
  if(d.v!==2){const s=sample();d.subjects=(d.tags||[]).map((name,i)=>({name,color:PAL[i%PAL.length]}));delete d.tags;
    Object.assign(d,{v:2,theme:'auto',focus:{work:25,ratio:5,flow:false,streak:0,log:[]},classes:[],wellness:{days:{}}});(d.tasks||[]).forEach(t=>{t.notes=t.notes||'';t.repeat=t.repeat||'none';if(t.done&&!t.doneAt)t.doneAt=t.due});if(!d.subjects.length)d.subjects=s.subjects}
  return d}
let S,sel=T,month=T.slice(0,7),filter='all',undoFn=null,tmr,wDay=T,curCls=null,editId=null,authMode='in',parsed=[],pInfo=null;
function load(){try{const r=localStorage.getItem(KEY);if(r){const d=migrate(JSON.parse(r));return d.isSample?Object.assign(blank(d.role),KEEP(d)):d}}catch(e){}return blank()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof pushRemote==='function')pushRemote()}
const TESTRX=/\b(test|exam|quiz|midterm|final|assessment)\b/i;
const isTest=t=>t.test===true||(t.test!==false&&TESTRX.test(t.title||''));
const fmtT=x=>{let[h,m]=String(x||'0:0').split(':').map(Number);const ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${pad(m)} ${ap}`};
const toMin=x=>{const[h,m]=String(x||'0:0').split(':').map(Number);return h*60+m};
const schFor=d=>(S.schedule||[]).filter(e=>e.days.includes(parse(d).getDay())).sort((a,b)=>a.start.localeCompare(b.start));
const schC=e=>okc(subj(e.name)?.color||PAL[(e.name.length)%PAL.length]);
function schRows(d,live){const nowM=new Date().getHours()*60+new Date().getMinutes();let nextDone=false;
  return schFor(d).map(e=>{let st='';if(live){if(nowM>=toMin(e.start)&&nowM<toMin(e.end))st='now';else if(!nextDone&&nowM<toMin(e.start)){st='next';nextDone=true}}
    return `<div class="sch ${st}" style="--c:${schC(e)}"><span class="tm">${fmtT(e.start)}</span><span><b>${esc(e.name)}</b><small>${fmtT(e.start)} to ${fmtT(e.end)}${e.room?' · '+esc(e.room):''}</small></span>${st?`<em>${st==='now'?'Now':'Next'}</em>`:''}</div>`}).join('')}
const DEFTAGS=[{name:'Urgent',color:'#e5484d'},{name:'Optional',color:'#a9d4f3'}];
function fix(){S.focus=Object.assign({work:25,ratio:5,flow:false,streak:0,log:[]},S.focus||{});if(!Array.isArray(S.tags))S.tags=DEFTAGS.map(x=>({...x}));if(!S.sortMode)S.sortMode='urgency';if(!Array.isArray(S.board))S.board=[];if(!Array.isArray(S.schedule))S.schedule=[];if(!S.sound)S.sound={type:'off',vol:.5};}
const subj=n=>S.subjects.find(s=>s.name===n);
const tc=n=>okc(subj(n)?.color||'#888888');
const cc=c=>PAL[c%PAL.length];

function dueLabel(d){if(!d)return['',''];const diff=Math.round((parse(d)-parse(T))/864e5);
  if(diff<0)return[diff===-1?'Yesterday':`${-diff} days late`,'late'];if(diff===0)return['Today','now'];if(diff===1)return['Tomorrow',''];
  const x=parse(d);return[diff<7?DOW[x.getDay()]:`${MON[x.getMonth()].slice(0,3)} ${x.getDate()}`,''];}
const RL={daily:'Daily',weekdays:'Weekdays',weekly:'Weekly'};
function taskLi(t,drag){const[dl,dc]=dueLabel(t.due);const first=(t.notes||'').split('\n')[0];const sb=t.subs||[],sd=sb.filter(x=>x.done).length;
  return `<li class="task${t.done?' done':''}${drag?' dg':''}" data-id="${t.id}">${drag?`<button class="grip" aria-label="Drag to reorder" title="Drag to reorder"><svg width="12" height="18" viewBox="0 0 12 18" fill="currentColor"><circle cx="3" cy="3" r="1.6"/><circle cx="9" cy="3" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="9" cy="9" r="1.6"/><circle cx="3" cy="15" r="1.6"/><circle cx="9" cy="15" r="1.6"/></svg></button>`:''}<button class="ck" data-act="tog" aria-label="Mark done"><span></span></button>
  <button class="tt" data-act="edit">${esc(t.title)}${sb.length?`<span class="stp"><i style="width:${100*sd/sb.length}%"></i></span><small>${sd} of ${sb.length} steps${first?' · '+esc(first):''}</small>`:first?`<small>${esc(first)}</small>`:''}</button>
  <span class="meta">${(t.tags||[]).map(n=>{const c=tagC(n);return `<span class="tg" style="background:${c};color:${inkOn(c)}">${esc(n)}</span>`}).join('')}${t.repeat&&t.repeat!=='none'?`<span class="rep" title="Repeats">↻ ${RL[t.repeat]}</span>`:''}<span class="tag" style="--c:${tc(t.tag)}">${esc(t.tag)}</span>${t.est?`<span class="est">~${hm(t.est)}</span>`:''}<span class="due ${t.done?'':dc}">${dl}</span>${!t.done&&dc==='late'?`<button class="mv" data-act="mvt">Move to tomorrow</button>`:''}<i class="pri ${t.pri}" title="Priority"></i></span>
  <button class="x" data-act="del" aria-label="Delete">${X}</button></li>`;}
const urg=t=>{const g=t.tags||[];return g.includes('Urgent')?0:g.includes('Optional')?2:1};
const order=(a,b)=>a.done-b.done||urg(a)-urg(b)||(a.due||'9').localeCompare(b.due||'9')||'hml'.indexOf(a.pri)-'hml'.indexOf(b.pri);
const mine=(a,b)=>a.done-b.done||(a.ord??1e9)-(b.ord??1e9)||order(a,b);
const nextOrd=()=>Math.max(0,...S.tasks.map(t=>t.ord??0))+1;
const tagC=n=>okc((S.tags||[]).find(x=>x.name===n)?.color||'#888888');
const inkOn=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return(r*299+g*587+b*114)/1000>150?'#1c1530':'#ffffff'};
function nextDue(d,r){if(r==='daily')return add(d,1);if(r==='weekly')return add(d,7);let n=add(d,1);while([0,6].includes(parse(n).getDay()))n=add(n,1);return n}
function streak(h){let d=h.days.includes(T)?T:add(T,-1),n=0;while(h.days.includes(d)){n++;d=add(d,-1)}return n}
const pct=p=>p.steps.length?Math.round(100*p.steps.filter(s=>s.done).length/p.steps.length):0;
const focusMins=(from,to=T)=>S.focus.log.filter(l=>l.date>=from&&l.date<=to).reduce((a,l)=>a+l.mins,0);
const hm=m=>m>=60?`${Math.floor(m/60)}h ${m%60?m%60+'m':''}`.trim():`${m}m`;

function renderToday(){
  const q=$('q').value.trim().toLowerCase();
  const F={all:t=>!t.done,today:t=>!t.done&&t.due<=T,upcoming:t=>!t.done&&t.due>T,done:t=>t.done};
  const counts=Object.fromEntries(Object.keys(F).map(k=>[k,S.tasks.filter(F[k]).length]));
  $('filters').innerHTML=[['all','Open'],['today','Due now'],['upcoming','Upcoming'],['done','Done']].map(([k,l])=>`<button class="chip${filter===k?' on':''}" data-act="filter" data-f="${k}">${l}<b>${counts[k]}</b></button>`).join('')+`<div class="seg sortseg" title="Sort"><button data-act="sortm" data-v="urgency" class="${S.sortMode!=='manual'?'on':''}">Urgency</button><button data-act="sortm" data-v="manual" class="${S.sortMode==='manual'?'on':''}">My order</button></div>`;
  let list=S.tasks.filter(F[filter]).filter(t=>!q||(t.title+' '+t.tag+' '+t.notes+' '+(t.tags||[]).join(' ')+' '+(t.subs||[]).map(x=>x.t).join(' ')).toLowerCase().includes(q)).sort(S.sortMode==='manual'?mine:order);
  if(filter==='done')list=list.sort((a,b)=>(b.doneAt||'').localeCompare(a.doneAt||'')).slice(0,30);
  $('tasks').innerHTML=list.map(t=>taskLi(t,filter!=='done'&&!q)).join('')||`<li class="empty">${q?'No tasks match that search.':filter==='done'?'Nothing finished yet.':'All clear. Add something above.'}</li>`;
  const late=S.tasks.filter(t=>!t.done&&t.due&&t.due<T);
  $('overdue').innerHTML=late.length?`<div class="odb"><span><b>${late.length} overdue</b> ${late.length===1?'task':'tasks'} from before today</span><span class="odbtns"><button class="chip" data-act="mvall" data-to="today">Move all to today</button><button class="chip" data-act="mvall" data-to="tom">Move all to tomorrow</button></span></div>`:'';
  const tests=S.tasks.filter(t=>!t.done&&isTest(t)&&t.due>=T&&t.due<=add(T,30)).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5);
  $('cdPanel').hidden=!tests.length;$('cdList').innerHTML=tests.map(t=>{const d=Math.round((parse(t.due)-parse(T))/864e5);return `<button class="cd" data-act="edit2" data-id="${t.id}" style="--c:${tc(t.tag)}"><span class="cdn"><b>${d===0?'Today':d===1?'1':d}</b>${d>1?'<small>days</small>':d===1?'<small>day</small>':''}</span><span><b>${esc(t.title)}</b><small>${esc(t.tag)} · ${dueLabel(t.due)[0]}</small></span></button>`}).join('');
  const rows=schRows(T,true);$('schPanel').hidden=!rows;$('schTodayList').innerHTML=rows;$('schToday').textContent=S.role==='work'?"Today's schedule":S.role==='college'?"Today's lectures":"Today's classes";
  $('count').textContent=`${counts.today} due now, ${counts.upcoming} upcoming`;
  const sun=add(T,-parse(T).getDay()),sd=parse(sun),ed=parse(add(sun,6));
  $('wkLabel').textContent=`${MON[sd.getMonth()].slice(0,3)} ${sd.getDate()} to ${MON[ed.getMonth()].slice(0,3)} ${ed.getDate()}`;
  $('week').innerHTML=[...Array(7)].map((_,i)=>{const d=add(sun,i),ts=S.tasks.filter(t=>t.due===d&&!t.done);
    return `<button class="wd${d===T?' t':''}" data-act="goday" data-d="${d}">${DOW[i].slice(0,2)}<b>${parse(d).getDate()}</b><span class="dots">${ts.slice(0,4).map(t=>`<i style="--c:${tc(t.tag)}"></i>`).join('')}</span></button>`}).join('');
  $('hToday').innerHTML=S.habits.map(h=>`<div class="hrow${h.days.includes(T)?' done':''}" data-id="${h.id}"><button class="ck" data-act="htog" data-d="${T}" aria-label="Check ${esc(h.name)}"><span></span></button>${esc(h.name)}<em>${streak(h)} day streak</em></div>`).join('')||'<p class="empty">No habits yet.</p>';
  $('hCount').textContent=`${S.habits.filter(h=>h.days.includes(T)).length} of ${S.habits.length}`;
  $('fToday').textContent='';
  $('pMini').innerHTML=S.projects.map(p=>{const v=pct(p);return `<div class="prow"><div><span>${esc(p.name)}</span><b>${v}%</b></div><div class="meter"><i style="width:${v}%;--c:${cc(p.c)}"></i></div></div>`}).join('')||'<p class="empty">No projects yet.</p>';
}

function renderCal(){
  const[y,m]=month.split('-').map(Number),first=new Date(y,m-1,1),start=add(ymd(first),-first.getDay());
  $('mLabel').textContent=`${MON[m-1]} ${y}`;
  let h=DOW.map(d=>`<div class="dh">${d}</div>`).join('');
  for(let i=0;i<42;i++){const d=add(start,i);if(i%7===0&&i>=28&&parse(d).getMonth()!==m-1)break;
    const ts=S.tasks.filter(t=>t.due===d).sort(order);
    h+=`<button class="day${parse(d).getMonth()!==m-1?' out':''}${d===T?' t':''}${d===sel?' sel':''}" data-act="pick" data-d="${d}"><span class="n">${parse(d).getDate()}</span>${ts.slice(0,3).map(t=>`<span class="ev${t.done?' d':''}" style="--c:${tc(t.tag)}">${esc(t.title)}</span>`).join('')}${ts.length>3?`<span class="more">+${ts.length-3} more</span>`:''}</button>`}
  $('cal').innerHTML=h;
  const x=parse(sel);$('selLabel').textContent=`${DOW[x.getDay()]}, ${MON[x.getMonth()]} ${x.getDate()}`;
  $('selSched').innerHTML=schRows(sel,sel===T);$('selTasks').innerHTML=S.tasks.filter(t=>t.due===sel).sort(order).map(t=>taskLi(t)).join('')||'<li class="empty">Nothing due this day.</li>';
}

function renderProjects(){
  $('pGrid').innerHTML=S.projects.map(p=>{const v=pct(p),[dl,dc]=dueLabel(p.due);return `<div class="pc" data-id="${p.id}" style="--c:${cc(p.c)}">
    <h3><span>${esc(p.name)}</span><button class="x" data-act="pdel" aria-label="Delete project">${X}</button></h3>
    <div class="pct"><span class="big">${v}%</span><small>${p.steps.filter(s=>s.done).length} of ${p.steps.length} steps${p.due?` · due <span class="due ${dc}">${dl}</span>`:''}</small></div>
    <div class="meter"><i style="width:${v}%"></i></div>
    <ul class="steps">${p.steps.map(s=>`<li class="${s.done?'done':''}" data-sid="${s.id}"><button class="ck" data-act="stog" aria-label="Toggle step"><span></span></button><span>${esc(s.t)}</span><button class="x" data-act="sdel" aria-label="Delete step">${X}</button></li>`).join('')}</ul>
    <form class="mini" data-form="step"><input type="text" placeholder="Add a step" required aria-label="New step"><button class="btn">Add</button></form></div>`}).join('')+
    `<div class="newp"><form id="addProj"><h3>New project</h3><input type="text" id="pName" placeholder="Project name" required aria-label="Project name"><input type="date" id="pDue" aria-label="Due date"><button class="btn">Create project</button></form></div>`;
}

/* focus timer: breaks scale with how long you worked */
const F={mode:'work',run:false,start:0,acc:0,task:'',brk:5};let actx=null,tick=null;
const el=()=>F.acc+(F.run?(Date.now()-F.start)/1000:0);
const total=()=>F.mode==='work'?(S.focus.flow?0:S.focus.work*60):F.brk*60;
const earned=sec=>Math.min(30,Math.max(2,Math.round((S.focus.streak+sec/60)/S.focus.ratio)));
const mmss=x=>{x=Math.max(0,Math.round(x));const h=Math.floor(x/3600),m=Math.floor(x%3600/60);return(h?h+':'+pad(m):pad(m))+':'+pad(x%60)};
function chime(){try{if(!actx)return;[0,.22,.44].forEach((t,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=[660,880,990][i];o.type='sine';g.gain.setValueAtTime(.0001,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.25,actx.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+t+.6);o.connect(g).connect(actx.destination);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.65)})}catch(e){}}
function fRun(on){clearInterval(tick);if(on){F.start=Date.now();F.run=true;tick=setInterval(fDraw,250)}else{F.acc=el();F.run=false}soundUpdate()}
function fDraw(){const e=el(),tot=total(),work=F.mode==='work',flow=work&&S.focus.flow;
  if(F.run&&tot&&e>=tot){work?finishWork(tot):finishBreak(tot);return}
  const shown=flow?e:tot-e;$('clock').textContent=mmss(shown);
  $('ring').style.strokeDashoffset=String(829.4*(flow?1-(e%3600)/3600:1-(tot-e)/tot));
  $('ring').style.stroke=work?'var(--acc)':'#a9d4f3';
  const tk=S.tasks.find(t=>t.id===F.task);
  $('fMode').textContent=work?(tk?tk.title:(flow?'Flow session':'Focus session')):'Break time';
  $('fEarn').textContent=work?(e>=60?`Break earned: ${earned(e)} min`:''):'Stretch, sip water, look far away';
  $('fBtn').textContent=F.run?'Pause':e>0?'Resume':work?'Start focus':'Start break';
  $('fBreak').textContent=work?'Take a break':'End break';
  const live=S.focus.streak+(work?e/60:0);
  $('fFat').style.width=Math.min(100,live/120*100)+'%';
  $('fStreak').textContent=hm(Math.round(live))+' since your last real break';
  $('fFatTxt').textContent=live<30?'Fresh. Short breaks are plenty right now.':live<75?'Warmed up. Your breaks are getting a bit longer.':'You have been at it a while. Take the long break you earned.';
  const p=$('tPill');p.hidden=!F.run&&e===0;p.className='pill'+(F.run?' run':'');p.textContent=(work?'Focus ':'Break ')+mmss(shown);}
function finishWork(sec){fRun(false);const mins=Math.round(sec/60);F.acc=0;
  if(mins<1){fDraw();toast('Less than a minute, so no break yet.');return}
  chime();const t=S.tasks.find(t=>t.id===F.task);S.focus.log.push({date:T,subj:t?t.tag:'Other',mins,task:t?t.title:''});
  F.brk=earned(sec);S.focus.streak+=mins;F.mode='brk';fRun(true);toast(`${mins} min of focus. Enjoy a ${F.brk} min break.`);save();render()}
function finishBreak(sec){fRun(false);const full=sec>=F.brk*60-1;
  S.focus.streak=Math.max(0,Math.round(S.focus.streak-(sec/60)*S.focus.ratio));F.mode='work';F.acc=0;
  if(full)chime();toast(full?'Break over. Ready when you are.':'Break ended early.');save();render()}
function renderFocus(){
  $('fTask').innerHTML='<option value="">No task, just focus</option>'+S.tasks.filter(t=>!t.done).sort(order).map(t=>`<option value="${t.id}"${t.id===F.task?' selected':''}>${esc(t.title)} (${esc(t.tag)})</option>`).join('');
  $('fWork').value=S.focus.work;$('sndVol').value=S.sound.vol;document.querySelectorAll('#sndSeg button').forEach(b=>b.classList.toggle('on',b.dataset.v===S.sound.type));$('fWorkL').hidden=!!S.focus.flow;$('fRat').textContent=S.focus.ratio;
  document.querySelectorAll('[data-act=fflow]').forEach(b=>b.classList.toggle('on',+b.dataset.v===(S.focus.flow?1:0)));
  document.querySelectorAll('[data-act=fratio]').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.focus.ratio));
  const from=add(T,-6),by={};S.focus.log.filter(l=>l.date>=from).forEach(l=>by[l.subj]=(by[l.subj]||0)+l.mins);
  const mx=Math.max(1,...Object.values(by));$('fWeek').textContent=hm(focusMins(from))+' total';
  $('fSubj').innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="brow"><span>${esc(k)}</span><div class="meter"><i style="width:${100*v/mx}%;--c:${tc(k)}"></i></div><b>${hm(v)}</b></div>`).join('')||'<p class="empty">No focus time yet this week.</p>';
  const tl=S.focus.log.filter(l=>l.date===T);
  $('fLog').innerHTML=tl.map(l=>`<div class="lrow"><span>${esc(l.task||l.subj)}</span><b>${l.mins} min</b></div>`).join('')||'<p class="empty">No sessions yet today.</p>';
  fDraw();}

/* grades */
function avg(c){const ok=c.items.filter(i=>i.p>0);if(!ok.length)return null;
  if(c.mode==='simple')return 100*ok.reduce((a,i)=>a+i.e,0)/ok.reduce((a,i)=>a+i.p,0);
  let s=0,w=0;c.cats.forEach(k=>{const its=ok.filter(i=>i.cat===k.n);if(its.length&&k.w>0){s+=k.w*its.reduce((a,i)=>a+i.e,0)/its.reduce((a,i)=>a+i.p,0);w+=k.w}});return w?100*s/w:null}
function catAvg(c,n){const its=c.items.filter(i=>i.cat===n&&i.p>0);return its.length?100*its.reduce((a,i)=>a+i.e,0)/its.reduce((a,i)=>a+i.p,0):null}
const letter=v=>v==null?'':[[93,'A'],[90,'A-'],[87,'B+'],[83,'B'],[80,'B-'],[77,'C+'],[73,'C'],[70,'C-'],[65,'D']].find(([m])=>v>=m)?.[1]||'F';
const f1=v=>v==null?'--':v.toFixed(1)+'%';
const GP={'A':4,'A-':3.7,'B+':3.3,'B':3,'B-':2.7,'C+':2.3,'C':2,'C-':1.7,'D':1,'F':0};
function gpa(){let p=0,c=0;S.classes.forEach(k=>{const a=avg(k);if(a!=null){const cr=+k.cr||3;p+=GP[letter(a)]*cr;c+=cr}});return c?[p/c,c]:null}
let planId=null;
function planDays(){const t=findT(planId);if(!t||!t.due)return[];const n=+$('planDays').value,out=[];for(let i=n;i>=1;i--){const d=add(t.due,-i);if(d>=T)out.push(d)}return out}
function planTip(k,m){if(k===m-1)return'Light review, then get good sleep';if(m>=3&&k===m-2)return'Timed practice test';if(k===0)return'Go through notes and list what you don\'t get yet';return'Practice problems on your weakest topics'}
function renderPlan(){const t=findT(planId);if(!t)return;const ds=planDays(),x=parse(t.due);
  $('planFor').textContent=`For ${t.title}, due ${DOW[x.getDay()]}, ${MON[x.getMonth()]} ${x.getDate()}. This adds study tasks on the days before it. You can edit or delete them anytime.`;
  $('planPrev').innerHTML=ds.length?ds.map((d,k)=>{const y=parse(d);return `<div class="lrow"><span><b>${DOW[y.getDay()]} ${MON[y.getMonth()].slice(0,3)} ${y.getDate()}</b> · ${planTip(k,ds.length)}</span><b>${+$('planMin').value||30} min</b></div>`}).join(''):'<p class="empty">It\'s too close to plan. Try fewer days, or study today.</p>';
  $('planBtn').disabled=!ds.length}
function openPlan(id){planId=id;$('planDays').value='3';$('planMin').value='30';renderPlan();$('planOv').classList.add('on')}
function makePlan(){const t=findT(planId);if(!t)return;const ds=planDays(),min=+$('planMin').value||30;
  ds.forEach((d,k)=>S.tasks.push({id:uid(),title:`Study for ${t.title}`,tag:t.tag,due:d,pri:'m',done:false,notes:`${planTip(k,ds.length)}\nAbout ${min} min (day ${k+1} of ${ds.length})`,repeat:'none',tags:[],ord:nextOrd(),plan:t.id}));
  closeOv();toast(`Added ${ds.length} study session${ds.length===1?'':'s'} before ${t.title}`);render()}
let WI=null;
const curC=()=>WI&&WI.id===curCls?WI:S.classes.find(c=>c.id===curCls);
function renderGrades(){const RL=ROLES[S.role]||ROLES.k12;
  if(!S.classes.find(c=>c.id===curCls))curCls=S.classes[0]?.id;
  const g=RL.gpa?gpa():null;$('gpaBox').innerHTML=RL.gpa?`<div class="st"><b>${g?g[0].toFixed(2):'--'}</b><span>Semester GPA${g?` · ${g[1]} credits`:''}</span></div>`:'';
  $('genBtn').hidden=!RL.genesis;$('cName').placeholder='Add a '+RL.cls;
  $('clsList').innerHTML=S.classes.map(c=>{const a=avg(c);return `<button class="cl${c.id===curCls?' on':''}" data-act="cls" data-c="${c.id}" style="--c:${cc(c.c)}"><span>${esc(c.name)}</span><b>${a==null?'--':Math.round(a)+'%'}</b><small>${letter(a)||'No grades yet'} · ${c.items.length} graded</small></button>`}).join('')||'<p class="empty">No classes yet.</p>';
  const real=S.classes.find(c=>c.id===curCls);const D=$('clsDetail');
  if(!real){WI=null;D.innerHTML=`<p class="empty">Add a ${RL.cls}${RL.genesis?' or import a Genesis PDF':''} to start tracking grades.</p>`;return}
  if(WI&&WI.id!==real.id)WI=null;
  const w=!!WI,c=w?WI:real,a=avg(c),ra=avg(real),wsum=c.cats.reduce((s,k)=>s+(+k.w||0),0);
  const d=w&&a!=null&&ra!=null?a-ra:null;
  D.innerHTML=`${w?'<div class="wib"><b>What-if mode</b> Change any score or add pretend assignments to see what happens. Nothing here is saved, and it all resets when you leave.</div>':''}
    <div class="ghd"><div><h2 style="font-size:22px">${esc(c.name)}</h2><span class="big">${f1(a)}</span> <span class="lt">${letter(a)}</span>
      ${w?`<div class="wcmp">Real grade ${f1(ra)} ${letter(ra)}${d!=null?` <span class="delta ${d>0.005?'up':d<-0.005?'dn':''}">${d>0?'+':''}${d.toFixed(2)}%</span>`:''}</div>`:''}</div>
    <div class="r"><button class="btn ${w?'g':'o'}" data-act="whatif">${w?'Exit what-if':'What if?'}</button>${RL.gpa&&!w?`<label class="lab" style="width:5.5em">Credits<input type="number" min="0" max="10" step="0.5" value="${+c.cr||3}" data-cr="1" style="height:38px"></label>`:''}<div class="seg"><button data-act="cmode" data-m="weighted" class="${c.mode==='weighted'?'on':''}">Weighted</button><button data-act="cmode" data-m="simple" class="${c.mode==='simple'?'on':''}">Total points</button></div>${w?'':`<button class="x" data-act="cdel" aria-label="Delete class" title="Delete class">${X}</button>`}</div></div>
    <div class="cats">${c.cats.map((k,i)=>{const ca=catAvg(c,k.n);return `<div class="cat"><span>${esc(k.n)}</span>${c.mode==='weighted'?`<input type="number" min="0" max="100" value="${+k.w||0}" data-w="${i}" aria-label="${esc(k.n)} weight">`:'<span class="hint">points</span>'}<div class="meter" style="margin:0"><i style="width:${ca??0}%;--c:${cc(c.c)}"></i></div><b>${f1(ca)}</b></div>`}).join('')}
      ${c.mode==='weighted'&&wsum!==100?`<p class="hint" style="margin:4px 0 0;color:var(--red)">Weights add up to ${wsum}%. Most classes use 100%.</p>`:''}
      <form class="mini" id="addCat" style="max-width:320px"><input type="text" id="catName" placeholder="Add a category" required aria-label="New category"><button class="btn o">Add</button></form></div>
    <div class="scroll"><table><thead><tr><th>Assignment</th><th>Category</th><th class="n">Score</th><th class="n">%</th><th></th></tr></thead><tbody>
    ${c.items.map(i=>`<tr data-iid="${i.id}" class="${i.hyp?'hyp':i.ed?'chg':''}"><td>${esc(i.n)}${i.hyp?' <span class="wtag">what-if</span>':i.ed?' <span class="wtag">changed</span>':''}</td><td>${esc(i.cat)}</td><td class="n">${w?`<span class="wi"><input type="number" step="any" value="${+i.e}" data-we="1" aria-label="Points earned"> / <input type="number" step="any" min="0" value="${+i.p}" data-wp="1" aria-label="Points possible"></span>`:`${+i.e} / ${+i.p}`}</td><td class="n">${i.p>0?Math.round(100*i.e/i.p)+'%':'--'}</td><td class="n"><button class="x" data-act="idel" aria-label="Delete assignment">${X}</button></td></tr>`).join('')||'<tr><td colspan="5" class="hint">No assignments yet.</td></tr>'}
    </tbody></table></div>
    <form class="ag" id="addItem"><input type="text" id="iName" placeholder="${w?'Pretend assignment, like Unit 4 test':'Assignment'}" ${w?'':'required'} aria-label="Assignment name"><select id="iCat" aria-label="Category">${c.cats.map(k=>`<option>${esc(k.n)}</option>`).join('')}</select><input type="number" id="iE" placeholder="${w?'Score':'Earned'}" step="any" required aria-label="Points earned"><input type="number" id="iP" placeholder="Out of" step="any" min="0" required aria-label="Points possible"><button class="btn">${w?'Try it':'Add'}</button></form>`;
}
/* Genesis PDF import */
let pdfReady=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function loadPdf(){const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  return pdfReady||=loadScript(B+'pdf.min.js').then(()=>loadScript(B+'pdf.worker.min.js')).then(()=>{const L=window.pdfjsLib||window['pdfjs-dist/build/pdf'];L.GlobalWorkerOptions.workerSrc=B+'pdf.worker.min.js';return L})}
async function readPdf(file){const L=await loadPdf();const pdf=await L.getDocument({data:await file.arrayBuffer()}).promise;const items=[],lines=[];
  for(let p=1;p<=pdf.numPages;p++){const pg=await pdf.getPage(p),tc=await pg.getTextContent(),rows={};
    tc.items.forEach(it=>{const t=it.str.trim();if(!t)return;items.push(t);const y=Math.round(it.transform[5]/3);(rows[y]=rows[y]||[]).push(it)});
    Object.keys(rows).map(Number).sort((a,b)=>b-a).forEach(y=>lines.push(rows[y].sort((a,b)=>a.transform[4]-b.transform[4]).map(i=>i.str.trim()).join(' ')))}
  return {items,lines}}
/* Genesis gradebook reader, tuned on a real Course Summary printout */
function parseGenesis(it){
  const SC=/^(-?\d+(?:\.\d+)?) \/ (\d+(?:\.\d+)?)$/,DT=/^\d{1,2}\/\d{1,2}$/,PCT=/^-?\d+(?:\.\d+)? ?%$/;
  let name='';const ci=it.findIndex(s=>/^Course Summary for/i.test(s));
  if(ci>=0)name=(it[ci].replace(/^Course Summary for\s*/i,'')||it[ci+1]||'').trim();
  let mp=null;const mi=it.findIndex(s=>/Grade:\s*$/i.test(s)&&/Marking Period/i.test(s));if(mi>=0&&PCT.test(it[mi+1]||''))mp=parseFloat(it[mi+1]);
  const cats=[];const gi=it.indexOf('Grading Information');
  if(gi>=0){let end=it.indexOf('Class Attendance Summary',gi);if(end<0)end=Math.min(it.length,gi+60);
    for(let k=gi+1;k<end-1;k++){const n=it[k];if(/^[A-Za-z][A-Za-z &\/\-]*$/.test(n)&&!/^(Category|Weight|Marking Period.*|MP\d Avg)$/i.test(n)&&PCT.test(it[k+1])){cats.push({n,w:parseFloat(it[k+1])});k++}}}
  const known=cats.map(c=>c.n).concat(['Summative','Formative','Performance Assessments','Homework','Classwork','Tests','Quizzes','Labs','Projects','Major','Minor','Participation','Assessments']);
  const rows=[];
  for(let k=0;k<it.length;k++){const m=it[k].match(SC);if(!m)continue;
    const e=+m[1],p=+m[2];if(!(p>0)||p>1000)continue;
    let cat='',nm='';
    for(let j=k-1;j>=Math.max(0,k-10);j--){if(SC.test(it[j])||PCT.test(it[j]))break;if(known.includes(it[j])){cat=it[j];if(j+1<k)nm=it[j+1];break}}
    if(!nm){for(let j=k+1;j<Math.min(it.length,k+20);j++){if(DT.test(it[j])&&it[j+1]&&!SC.test(it[j+1])&&!DT.test(it[j+1])){nm=it[j+1];break}}}
    nm=(nm||'Assignment').replace(/\s+/g,' ').trim().slice(0,70);
    rows.push({n:nm,cat:cat||'Other',e,p,on:true})}
  return {name,mp,cats,rows}}

const CATW=['Test','Quiz','Homework','Classwork','Lab','Project','Participation','Major','Minor','Assessment','Essay','Exam'];
function parseLines(lines){const out=[];
  lines.forEach(l=>{if(/not graded|exempt|ungraded|missing/i.test(l)&&!/\d+\s*\/\s*\d+/.test(l))return;
    let s=l.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\.?\s+\d{1,2}\/\d{1,2}(\/\d{2,4})?/gi,' ').replace(/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g,' ');
    const ms=[...s.matchAll(/(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g)];if(!ms.length)return;
    const m=ms[ms.length-1],e=+m[1],p=+m[2];if(!(p>0)||p>1000)return;
    const cat=CATW.find(w=>new RegExp('\\b'+w,'i').test(s))||'Other';
    let n=s.slice(0,m.index).replace(/\d+(\.\d+)?%/g,'').replace(/\b(MP|Q)\d\b/g,'').replace(/\s+/g,' ').trim();
    if(n.length<2||n.length>90)return;out.push({id:uid(),n,cat,e,p,on:true})});
  return out}
function renderImp(){const nm=pInfo?.name||'';const match=S.classes.find(c=>nm&&c.name.toLowerCase()===nm.toLowerCase());
  $('impCls').innerHTML=S.classes.map(c=>`<option value="${c.id}"${match&&match.id===c.id?' selected':''}>Into ${esc(c.name)}</option>`).join('')+`<option value="new"${match?'':' selected'}>Into a new class${nm?': '+esc(nm):''}</option>`;
  $('impInfo').innerHTML=pInfo&&parsed.length?`<div class="tiles imp" style="margin:0"><div class="st"><b>${esc(nm||'Class')}</b><span>Class found</span></div>${pInfo.mp!=null?`<div class="st"><b>${pInfo.mp}%</b><span>Genesis grade</span></div>`:''}${pInfo.cats.length?`<div class="st"><b>${pInfo.cats.map(c=>esc(c.n)+' '+c.w+'%').join(', ')}</b><span>Category weights</span></div>`:''}</div>`:'';
  $('impPrev').innerHTML=parsed.length?`<div class="scroll" style="max-height:280px;overflow:auto"><table><thead><tr><th></th><th>Assignment</th><th>Category</th><th class="n">Score</th></tr></thead><tbody>${parsed.map((r,i)=>`<tr><td><input type="checkbox" data-pi="${i}" ${r.on?'checked':''} aria-label="Include ${esc(r.n)}" style="height:20px;width:20px"></td><td>${esc(r.n)}</td><td>${esc(r.cat)}</td><td class="n">${r.e} / ${r.p}</td></tr>`).join('')}</tbody></table></div>`:'';
  $('impBtn').disabled=!parsed.some(r=>r.on)}

function renderHabits(){
  const days=[...Array(14)].map((_,i)=>add(T,i-13));
  const done=S.habits.reduce((a,h)=>a+days.filter(d=>h.days.includes(d)).length,0),tot=S.habits.length*14||1;
  const best=S.habits.reduce((b,h)=>streak(h)>b[0]?[streak(h),h.name]:b,[0,'']);
  $('hStats').innerHTML=`<div class="st"><b>${Math.round(100*done/tot)}%</b><span>Done over 14 days</span></div><div class="st"><b>${S.habits.filter(h=>h.days.includes(T)).length} of ${S.habits.length}</b><span>Checked today</span></div><div class="st"><b>${best[0]} days</b><span>${best[1]?'Best streak: '+esc(best[1]):'Best streak'}</span></div>`;
  $('hGrid').innerHTML=`<div class="hg head"><span></span>${days.map(d=>`<span>${DOW[parse(d).getDay()][0]}<br>${parse(d).getDate()}</span>`).join('')}<span style="text-align:right">Streak</span></div>`+
    S.habits.map(h=>`<div class="hg" data-id="${h.id}"><span class="nm"><button class="x" data-act="hdel" aria-label="Delete habit">${X}</button>${esc(h.name)}</span>${days.map(d=>`<button class="cell${h.days.includes(d)?' on':''}${d===T?' td':''}" data-act="htog" data-d="${d}" aria-label="${esc(h.name)} ${d}"></button>`).join('')}<span class="stk">${streak(h)}<small>days</small></span></div>`).join('');
}

/* wellness */
const wd=d=>S.wellness.days[d]||(S.wellness.days[d]={mood:0,water:0,meals:{b:false,l:false,d:false},journal:'',win:''});
function renderWellness(){const w=wd(wDay),x=parse(wDay);
  $('wDate').textContent=wDay===T?'Today':`${DOW[x.getDay()]}, ${MON[x.getMonth()]} ${x.getDate()}`;
  $('moods').innerHTML=MOODS.map(([n,c],i)=>`<button class="mood${w.mood===i+1?' on':''}" data-act="mood" data-m="${i+1}" style="--c:${c}"><i></i>${n}</button>`).join('');
  $('glasses').innerHTML=[...Array(10)].map((_,i)=>`<button class="gl" data-act="water" data-n="${i+1}" aria-label="${i+1} glasses"><svg viewBox="0 0 40 48"><path d="M6 4h28l-4 40H10z" fill="${i<w.water?'#5aa9e6':'none'}" stroke="${i<w.water?'#3d8fd1':'var(--line)'}" stroke-width="2.5" stroke-linejoin="round"/></svg></button>`).join('');
  $('wWater').textContent=`${w.water} of 8 glasses`;
  $('meals').innerHTML=[['b','Breakfast'],['l','Lunch'],['d','Dinner']].map(([k,n])=>`<button class="chip${w.meals[k]?' on':''}" data-act="meal" data-k="${k}">${w.meals[k]?'✓ ':''}${n}</button>`).join('');
  if(document.activeElement!==$('jText'))$('jText').value=w.journal;if(document.activeElement!==$('jWin'))$('jWin').value=w.win;
  const[y,m]=wDay.split('-').map(Number),n=new Date(y,m,0).getDate(),off=new Date(y,m-1,1).getDay();let s=0,c=0;
  $('mGrid').innerHTML=DOW.map(d=>`<span class="hint" style="text-align:center">${d[0]}</span>`).join('')+'<span></span>'.repeat(off)+[...Array(n)].map((_,i)=>{const d=`${y}-${pad(m)}-${pad(i+1)}`,mo=S.wellness.days[d]?.mood||0;if(mo){s+=mo;c++}
    return `<span class="mg${mo?' has':''}${d===T?' t':''}" style="${mo?'background:'+MOODS[mo-1][1]:''}">${i+1}</span>`}).join('');
  $('mAvg').textContent=c?`Mostly ${MOODS[Math.round(s/c)-1][0].toLowerCase()}`:'';
  $('mKey').innerHTML=MOODS.map(([n,c])=>`<span><i style="--c:${c}"></i>${n}</span>`).join('');
  const wins=Object.entries(S.wellness.days).filter(([,v])=>v.win).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,6);
  $('wins').innerHTML=wins.map(([d,v])=>{const x=parse(d);return `<div class="win"><span>${d===T?'Today':MON[x.getMonth()].slice(0,3)+' '+x.getDate()}</span>${esc(v.win)}</div>`}).join('')||'<p class="empty">Log a win and it shows up here.</p>';
}

function renderStats(){
  const wk=add(T,-6),dn=S.tasks.filter(t=>t.done&&t.doneAt>=wk).length,fm=focusMins(wk);
  const md=Object.entries(S.wellness.days).filter(([d,v])=>d>=wk&&v.mood).map(([,v])=>v.mood);
  const best=Math.max(0,...S.habits.map(streak));
  $('sTiles').innerHTML=`<div class="st"><b>${dn}</b><span>Tasks done this week</span></div><div class="st"><b>${hm(fm)}</b><span>Focus time this week</span></div><div class="st"><b>${md.length?MOODS[Math.round(md.reduce((a,b)=>a+b,0)/md.length)-1][0]:'--'}</b><span>Average mood</span></div><div class="st"><b>${best} days</b><span>Longest habit streak</span></div>`;
  const ds=[...Array(14)].map((_,i)=>add(T,i-13)),cnt=ds.map(d=>S.tasks.filter(t=>t.done&&t.doneAt===d).length),mx=Math.max(1,...cnt);
  $('sDone').innerHTML=ds.map((d,i)=>`<div class="col${d===T?' t':''}"><em>${cnt[i]||''}</em><i style="height:${80*cnt[i]/mx}%"></i>${i%2===1||ds.length<10?DOW[parse(d).getDay()][0]:''}</div>`).join('');
  const by={};S.focus.log.filter(l=>l.date>=wk).forEach(l=>by[l.subj]=(by[l.subj]||0)+l.mins);const fx=Math.max(1,...Object.values(by));
  $('sFocus').innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="brow"><span>${esc(k)}</span><div class="meter"><i style="width:${100*v/fx}%;--c:${tc(k)}"></i></div><b>${hm(v)}</b></div>`).join('')||'<p class="empty">No focus sessions this week.</p>';
  $('sHab').innerHTML=S.habits.map(h=>{const v=Math.round(100*ds.filter(d=>h.days.includes(d)).length/14);return `<div class="brow"><span>${esc(h.name)}</span><div class="meter"><i style="width:${v}%"></i></div><b>${v}%</b></div>`}).join('')||'<p class="empty">No habits yet.</p>';
  $('sGr').innerHTML=S.classes.map(c=>{const a=avg(c);return `<div class="brow"><span>${esc(c.name)}</span><div class="meter"><i style="width:${a??0}%;--c:${cc(c.c)}"></i></div><b>${a==null?'--':Math.round(a)+'% '+letter(a)}</b></div>`}).join('')||'<p class="empty">No classes yet.</p>';
}

let schPick=[1,2,3,4,5],deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;if(location.hash==='#settings')render()});
function renderSchPick(){$('schDays').innerHTML=[1,2,3,4,5,6,0].map(d=>`<button type="button" class="chip${schPick.includes(d)?' on':''}" data-act="schday" data-d="${d}">${DOW[d].slice(0,2)}</button>`).join('')}
function renderSettings(){
  $('schHead').textContent=S.role==='work'?'Weekly schedule':S.role==='college'?'Lecture schedule':'Class schedule';$('schName').placeholder=S.role==='work'?'Meeting or block, like Team standup':S.role==='college'?'Course, like Calc II lecture':'Class, like AP Physics';
  $('subjDL').innerHTML=S.subjects.map(x=>`<option value="${esc(x.name)}">`).join('');renderSchPick();
  const byName=[...S.schedule].sort((a,b)=>a.days[0]-b.days[0]||a.start.localeCompare(b.start));
  $('schList').innerHTML=byName.map(e=>`<div class="sch" style="--c:${schC(e)}"><span class="tm">${fmtT(e.start)}</span><span><b>${esc(e.name)}</b><small>${[1,2,3,4,5,6,0].filter(d=>e.days.includes(d)).map(d=>DOW[d].slice(0,2)).join(' ')} · ${fmtT(e.start)} to ${fmtT(e.end)}${e.room?' · '+esc(e.room):''}</small></span><button class="x" data-act="schdel" data-id="${e.id}" aria-label="Remove">${X}</button></div>`).join('')||'<p class="hint" style="margin:0 0 6px">Nothing yet. Add your periods below.</p>';
  const standalone=matchMedia('(display-mode: standalone)').matches;
  $('instBox').innerHTML=standalone?'<p style="margin:0">You are using the installed app.</p>':`${deferredPrompt?'<button class="btn g" data-act="install" style="margin-bottom:12px">Install Tasknest</button>':''}<p class="hint" style="margin:0"><b>iPhone or iPad:</b> open the site in Safari, tap Share, then Add to Home Screen.<br><b>Android:</b> open it in Chrome, tap the ⋮ menu, then Install app.<br><b>Laptop:</b> in Chrome or Edge, click the install icon at the right of the address bar.</p>`;
  $('tagList').innerHTML=S.tags.map((x,i)=>`<div class="srow"><input type="color" value="${okc(x.color)}" data-tgc="${i}" aria-label="${esc(x.name)} color"><input type="text" value="${esc(x.name)}" data-tgn="${i}" aria-label="Tag name"><button class="x" data-act="tgdel" data-i="${i}" aria-label="Delete tag">${X}</button></div>`).join('')||'<p class="empty">No tags yet.</p>';
  $('subjList').innerHTML=S.subjects.map((s,i)=>`<div class="srow"><input type="color" value="${okc(s.color)}" data-sc="${i}" aria-label="${esc(s.name)} color"><input type="text" value="${esc(s.name)}" data-sn="${i}" aria-label="Subject name"><button class="x" data-act="sjdel" data-i="${i}" aria-label="Delete subject">${X}</button></div>`).join('');
  document.querySelectorAll('#themeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===S.theme));
  document.querySelectorAll('#schemeRow button').forEach(b=>b.classList.toggle('on',b.dataset.s===(S.scheme||'sky')));
  document.querySelectorAll('#fontRow button').forEach(b=>b.classList.toggle('on',b.dataset.f===(S.font||'modern')));
  document.querySelectorAll('#bgRow button').forEach(b=>b.classList.toggle('on',b.dataset.b===(S.bg||'plain')));
  document.querySelectorAll('[data-act=authmode]').forEach(b=>b.classList.toggle('on',b.dataset.m===authMode));
  $('aName').hidden=authMode!=='up';$('aBtn').textContent=authMode==='up'?'Create account':'Sign in';
}

const initTheme=document.documentElement.dataset.theme;
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const SUN='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
function applyTheme(){const r=document.documentElement;if(S.font&&S.font!=='modern')r.dataset.font=S.font;else delete r.dataset.font;if(S.bg&&S.bg!=='plain')r.dataset.bg=S.bg;else delete r.dataset.bg;if(S.scheme&&S.scheme!=='sky')r.dataset.scheme=S.scheme;else delete r.dataset.scheme;if(S.theme==='auto'){if(initTheme)r.dataset.theme=initTheme;else delete r.dataset.theme}else r.dataset.theme=S.theme;const f=document.getElementById('tFlip');if(f)f.innerHTML=isDark()?SUN+'Light':MOON+'Dark'}
function tagOpts(){const tv=$('tTg').value;$('tTg').innerHTML='<option value="">No tag</option>'+S.tags.map(x=>`<option>${esc(x.name)}</option>`).join('');if(S.tags.some(x=>x.name===tv))$('tTg').value=tv;
  const o=S.subjects.map(s=>`<option>${esc(s.name)}</option>`).join('');['tTag','dTag','eTag'].forEach(id=>{const v=$(id).value;$(id).innerHTML=o;if(v&&S.subjects.some(x=>x.name===v))$(id).value=v})}
const NCOL=['#fff6b8','#cfe9fb','#dccffa','#f8cde3','#c6f0d8','#fbd9c2','#ffffff'],NPIN=['#e5484d','#3b82f6','#22a06b','#8b5cf6','#ec4899','#1c1530'];
let nf={color:'#cfe9fb',pin:'#e5484d',tags:[],edit:null,size:'md'};
function renderNForm(){$('nCols').innerHTML=NCOL.map(c=>`<button type="button" data-act="ncol" data-c="${c}" class="${nf.color===c?'on':''}" style="background:${c}" aria-label="Note color"></button>`).join('');
  $('nPins').innerHTML=NPIN.map(c=>`<button type="button" data-act="npin" data-c="${c}" class="${nf.pin===c?'on':''}" style="background:${c}" aria-label="Pin color"></button>`).join('');
  $('nTags').innerHTML=S.tags.map(x=>{const on=nf.tags.includes(x.name),c=okc(x.color);return `<button type="button" class="chip tgc${on?' on':''}" data-act="ntag" data-n="${esc(x.name)}" style="${on?`background:${c};color:${inkOn(c)};border-color:${c}`:''}"><i style="background:${c}"></i>${esc(x.name)}</button>`}).join('');
  document.querySelectorAll('#nSize button').forEach(b=>b.classList.toggle('on',b.dataset.v===(nf.size||'md')));$('nHead').textContent=nf.edit?'Edit note':'Pin a note';$('nBtn').textContent=nf.edit?'Save note':'Pin it';$('nCancel').hidden=!nf.edit}
const NW={sm:170,md:220,lg:330};
const NH={sm:130,md:160,lg:240};
function freeSpot(size,skip){const c=$('cork'),W=Math.max(300,(c&&c.clientWidth)||900),w=Math.min(NW[size||'md'],W-36),h=NH[size||'md'];
  const rects=S.board.filter(n=>n!==skip&&n.x!=null).map(n=>{const el=c&&c.querySelector(`[data-nid="${n.id}"]`);return el?{x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight}:{x:n.x*W,y:n.y,w:NW[n.size||'md'],h:NH[n.size||'md']}});
  for(let y=24;y<6000;y+=24)for(let x=14;x<=W-w-14;x+=20){if(!rects.some(r=>x<r.x+r.w+14&&x+w+14>r.x&&y<r.y+r.h+22&&y+h+22>r.y))return{x:x/W,y}}
  return{x:.03,y:24}}
function renderBoard(){renderNForm();
  S.board.forEach(n=>{if(n.x==null||n.y==null)Object.assign(n,freeSpot(n.size,n))});
  $('cork').innerHTML=S.board.map((n,k)=>{const r=((parseInt(n.id,36)||7)%9-4)*.7,w=NW[n.size||'md'];return `<div class="bnote ${n.size||'md'}" data-nid="${n.id}" style="background:${okc(n.color)};--r:${r}deg;left:max(8px,min(${(n.x*100).toFixed(2)}%,calc(100% - ${w}px - 12px)));top:${Math.max(14,Math.round(n.y))}px;z-index:${k+1}"><svg class="pin" width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><ellipse cx="13" cy="27" rx="5" ry="2" fill="rgba(0,0,0,.2)"/><path d="M13 16v11" stroke="#8a8f98" stroke-width="2" stroke-linecap="round"/><circle cx="13" cy="10" r="8" fill="${okc(n.pin)}"/><circle cx="10" cy="7" r="2.6" fill="#fff" opacity=".55"/></svg><p>${esc(n.text)}</p>${(n.tags||[]).length?`<div class="ntags">${n.tags.map(t=>{const c=tagC(t);return `<span class="tg" style="background:${c};color:${inkOn(c)}">${esc(t)}</span>`}).join('')}</div>`:''}<div class="nfoot"><span>${n.at?dueLabel(n.at)[0]||'':''}</span><button data-act="nresize" aria-label="Change size" title="Change size">${{sm:'S',md:'M',lg:'L'}[n.size||'md']}</button><button data-act="nedit">Edit</button><button data-act="ndone">Done</button></div></div>`}).join('')||'<div class="corkempty">Your board is empty. Pin your first note.</div>';
  requestAnimationFrame(fitCork)}
function fitCork(){const c=$('cork');if(!c)return;let h=0;c.querySelectorAll('.bnote').forEach(n=>h=Math.max(h,n.offsetTop+n.offsetHeight));c.style.height=h?Math.max(h+60,0)+'px':'';}
let nd=null;
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.bnote');if(!el||e.target.closest('button'))return;e.preventDefault();
  const r=el.getBoundingClientRect(),cr=$('cork').getBoundingClientRect();nd={el,id:el.dataset.nid,dx:e.clientX-r.left,dy:e.clientY-r.top,L:el.offsetLeft,T:el.offsetTop,moved:false};
  el.classList.add('dragging');try{el.setPointerCapture(e.pointerId)}catch(err){}});
document.addEventListener('pointermove',e=>{if(!nd)return;const c=$('cork'),cr=c.getBoundingClientRect(),el=nd.el;
  let L=e.clientX-cr.left-nd.dx,Tp=e.clientY-cr.top-nd.dy;L=Math.max(6,Math.min(cr.width-el.offsetWidth-6,L));Tp=Math.max(14,Tp);
  el.style.left=L+'px';el.style.top=Tp+'px';nd.L=L;nd.T=Tp;nd.moved=true;
  const need=Tp+el.offsetHeight+60;if(need>c.offsetHeight)c.style.height=need+'px'});
function endNote(){if(!nd)return;const{el,id,L,T:Tp,moved}=nd;nd=null;el.classList.remove('dragging');
  if(moved){const i=S.board.findIndex(x=>x.id===id),[n]=S.board.splice(i,1);n.x=L/$('cork').clientWidth;n.y=Tp;S.board.push(n);save()}renderBoard()}
document.addEventListener('pointerup',endNote);document.addEventListener('pointercancel',endNote);
const VIEWS={board:['Board',renderBoard],today:['Today',renderToday],calendar:['Calendar',renderCal],projects:['Projects',renderProjects],focus:['Focus',renderFocus],grades:['Grades',renderGrades],habits:['Habits',renderHabits],wellness:['Wellness',renderWellness],stats:['Stats',renderStats],settings:['Settings',renderSettings]};
function render(){fix();save();const RL=ROLES[S.role]||ROLES.k12;let v=(location.hash||'#today').slice(1);if(v==='grades'&&!RL.grades)v='today';const view=VIEWS[v]?v:'today';if(view!=='grades')WI=null;
  $('navGrades').hidden=$('mlGrades').hidden=!RL.grades;$('tHead').textContent=RL.tasks;$('tTitle').placeholder=RL.ph;$('note').hidden=!S.isSample;
  document.querySelectorAll('#roleSeg button').forEach(b=>b.classList.toggle('on',b.dataset.r===S.role));
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+view));
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+view));
  const hr=new Date().getHours(),x=parse(T),due=S.tasks.filter(t=>!t.done&&t.due<=T).length;
  $('greet').textContent=view==='today'?(hr<12?'Good morning':hr<18?'Good afternoon':'Good evening'):VIEWS[view][0];
  $('sub').textContent=`${DOW[x.getDay()]}, ${MON[x.getMonth()]} ${x.getDate()} · ${due} task${due===1?'':'s'} due now`;
  const dueN=S.tasks.filter(t=>!t.done&&t.due===T).length,doneN=S.tasks.filter(t=>t.done&&t.doneAt===T).length,hd=S.habits.filter(h=>h.days.includes(T)).length,mood=S.wellness.days[T]?.mood;
  $('strip').innerHTML=view==='today'?`<span><i style="--c:#cfe9fb">${dueN}</i>due today</span><span><i style="--c:#bfeccf">${doneN}</i>done today</span><span><i style="--c:#d9cffa">${hm(focusMins(T))}</i>focused</span>${(()=>{const m=S.tasks.filter(t=>!t.done&&t.due<=T).reduce((a,t)=>a+(+t.est||0),0),m2=S.tasks.filter(t=>!t.done&&t.due===add(T,1)).reduce((a,t)=>a+(+t.est||0),0);return (m?`<span><i style="--c:#fbd9c2">~${hm(m)}</i>of work today</span>`:'')+(m2?`<span><i style="--c:#fde0cc">~${hm(m2)}</i>due tomorrow</span>`:'')})()}<span><i style="--c:#f5c9e4">${hd}/${S.habits.length}</i>habits</span>${mood?`<span><i style="--c:${MOODS[mood-1][1]}"></i>Feeling ${MOODS[mood-1][0].toLowerCase()}</span>`:''}`:'';
  VIEWS[view][1]();fDraw()}

function toast(msg,fn,label){undoFn=fn||null;$('tMsg').textContent=msg;$('undoBtn').hidden=!fn;$('undoBtn').textContent=label||'Undo';$('toast').classList.add('on');clearTimeout(tmr);tmr=setTimeout(()=>$('toast').classList.remove('on'),5000)}
const findT=id=>S.tasks.find(t=>t.id===id);
function openEdit(id){const t=findT(id);if(!t)return;editId=id;tagOpts();$('eTitle').value=t.title;$('eNotes').value=t.notes||'';$('eTag').value=t.tag;$('eDue').value=t.due||'';$('ePri').value=t.pri;$('eRep').value=t.repeat||'none';$('eEst').value=String(t.est||0);$('eTest').checked=isTest(t);eSubs=JSON.parse(JSON.stringify(t.subs||[]));eTags=[...(t.tags||[])];$('eTagIn').value='';renderETags();$('eSubIn').value='';renderESubs();$('drawer').classList.add('on');$('eTitle').focus()}
let eSubs=[],eTags=[];
function renderETags(){$('eTags').innerHTML=S.tags.map(x=>{const on=eTags.includes(x.name),c=okc(x.color);return `<button type="button" class="chip tgc${on?' on':''}" data-act="etag" data-n="${esc(x.name)}" style="${on?`background:${c};color:${inkOn(c)};border-color:${c}`:''}"><i style="background:${c}"></i>${esc(x.name)}</button>`}).join('')}
function addTagNamed(n){n=n.trim();if(!n)return null;let x=S.tags.find(t=>t.name.toLowerCase()===n.toLowerCase());if(!x){x={name:n,color:PAL[S.tags.length%PAL.length]};S.tags.push(x);save();tagOpts()}return x}
function renderESubs(){const d=eSubs.filter(x=>x.done).length;$('eSubN').textContent=eSubs.length?`· ${d} of ${eSubs.length} done`:'';
  $('eSubs').innerHTML=eSubs.map((x,i)=>`<div class="esub${x.done?' done':''}" data-si="${i}"><button type="button" class="ck" data-act="estog" aria-label="Mark step done"><span></span></button><span>${esc(x.t)}</span><button type="button" class="x" data-act="esdel" aria-label="Delete step">${X}</button></div>`).join('')}
function addESub(){const v=$('eSubIn').value.trim();if(!v)return;eSubs.push({id:uid(),t:v,done:false});$('eSubIn').value='';renderESubs();$('eSubIn').focus()}
function closeOv(){document.querySelectorAll('.ov:not(#welcome)').forEach(o=>o.classList.remove('on'));editId=null}
function toggleTask(t){t.done=!t.done;t.doneAt=t.done?T:'';
  if(t.done&&t.due&&t.due<=T&&!S.tasks.some(x=>!x.done&&x!==t&&x.due&&x.due<=T)){setTimeout(()=>{confetti();toast('Everything due today is done!')},80)}
  if(t.done&&t.repeat&&t.repeat!=='none'){const n={...t,id:uid(),done:false,doneAt:'',due:nextDue(t.due||T,t.repeat),subs:(t.subs||[]).map(x=>({...x,id:uid(),done:false})),tags:[...(t.tags||[])],ord:nextOrd()};S.tasks.push(n);t.repeat='none';toast(`Done. Next one is on ${dueLabel(n.due)[0]||n.due}.`)}}

document.addEventListener('click',e=>{if(e.target.classList.contains('ov')){if(e.target.id!=='welcome')closeOv();return}
  if(e.target.closest('#moreOv a')){closeOv();return}
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,row=b.closest('[data-id]'),id=row?.dataset.id;
  if(a==='tog')toggleTask(findT(id));
  else if(a==='edit'){openEdit(id);return}
  else if(a==='del'){const i=S.tasks.findIndex(t=>t.id===id),[t]=S.tasks.splice(i,1);toast('Task deleted',()=>S.tasks.splice(i,0,t))}
  else if(a==='edel'){const i=S.tasks.findIndex(t=>t.id===editId),[t]=S.tasks.splice(i,1);closeOv();toast('Task deleted',()=>S.tasks.splice(i,0,t))}
  else if(a==='esadd'){addESub();return}
  else if(a==='mvt'){findT(id).due=add(T,1);toast('Moved to tomorrow')}
  else if(a==='mvall'){const to=b.dataset.to==='tom'?add(T,1):T,ls=S.tasks.filter(t=>!t.done&&t.due&&t.due<T),old=ls.map(t=>t.due);ls.forEach(t=>t.due=to);toast(`Moved ${ls.length} to ${b.dataset.to==='tom'?'tomorrow':'today'}`,()=>ls.forEach((t,i)=>t.due=old[i]))}
  else if(a==='edit2'){openEdit(b.dataset.id);return}
  else if(a==='schday'){const d=+b.dataset.d,i=schPick.indexOf(d);i<0?schPick.push(d):schPick.splice(i,1);renderSchPick();return}
  else if(a==='schdel'){const i=S.schedule.findIndex(e=>e.id===b.dataset.id),[e]=S.schedule.splice(i,1);toast('Removed from schedule',()=>S.schedule.splice(i,0,e))}
  else if(a==='nsize'){nf.size=b.dataset.v;renderNForm();return}
  else if(a==='nresize'){const n=S.board.find(x=>x.id===b.closest('[data-nid]').dataset.nid);n.size={sm:'md',md:'lg',lg:'sm'}[n.size||'md']}
  else if(a==='ncol'){nf.color=b.dataset.c;renderNForm();return}
  else if(a==='npin'){nf.pin=b.dataset.c;renderNForm();return}
  else if(a==='ntag'){const n=b.dataset.n,i=nf.tags.indexOf(n);i<0?nf.tags.push(n):nf.tags.splice(i,1);renderNForm();return}
  else if(a==='ntadd'){const x=addTagNamed($('nTagIn').value);if(x&&!nf.tags.includes(x.name))nf.tags.push(x.name);$('nTagIn').value='';renderNForm();return}
  else if(a==='nedit'){const n=S.board.find(x=>x.id===b.closest('[data-nid]').dataset.nid);nf={color:n.color,pin:n.pin,tags:[...(n.tags||[])],edit:n.id,size:n.size||'md'};$('nText').value=n.text;renderNForm();$('nText').focus();return}
  else if(a==='ncancel'){nf={color:nf.color,pin:nf.pin,tags:[],edit:null,size:nf.size};$('nText').value='';renderNForm();return}
  else if(a==='ndone'){const i=S.board.findIndex(x=>x.id===b.closest('[data-nid]').dataset.nid),[n]=S.board.splice(i,1);toast('Note unpinned',()=>S.board.splice(i,0,n))}
  else if(a==='snd'){S.sound.type=b.dataset.v;soundUpdate();save();renderFocus();return}
  else if(a==='install'){if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null}return}
  else if(a==='etag'){const n=b.dataset.n,i=eTags.indexOf(n);if(i<0){if(n==='Urgent')eTags=eTags.filter(x=>x!=='Optional');if(n==='Optional')eTags=eTags.filter(x=>x!=='Urgent');eTags.push(n)}else eTags.splice(i,1);renderETags();return}
  else if(a==='etadd'){const x=addTagNamed($('eTagIn').value);if(x&&!eTags.includes(x.name))eTags.push(x.name);$('eTagIn').value='';renderETags();return}
  else if(a==='eplan'){const id=editId;closeOv();openPlan(id);return}
  else if(a==='sortm'){S.sortMode=b.dataset.v;if(S.sortMode==='manual'&&!S.tasks.some(t=>t.ord!=null)){[...S.tasks].sort(order).forEach((t,i)=>t.ord=i)}}
  else if(a==='eramenu'){$('eraMenu').hidden=!$('eraMenu').hidden;return}
  else if(a==='citenest'){if(!CITE){toast('Add the Citenest link in config.js to turn this on.');return}}
  else if(a==='mkplan'){makePlan();return}
  else if(a==='tgdel'){const i=+b.dataset.i,[x]=S.tags.splice(i,1);S.tasks.forEach(t=>{if(t.tags)t.tags=t.tags.filter(n=>n!==x.name)});tagOpts();toast('Tag deleted')}
  else if(a==='estog'){const x=eSubs[+b.closest('[data-si]').dataset.si];x.done=!x.done;renderESubs();return}
  else if(a==='esdel'){eSubs.splice(+b.closest('[data-si]').dataset.si,1);renderESubs();return}
  else if(a==='efocus'){F.task=editId;closeOv();location.hash='focus';return}
  else if(a==='close'){closeOv();return}
  else if(a==='filter')filter=b.dataset.f;
  else if(a==='goday'){sel=b.dataset.d;month=sel.slice(0,7);location.hash='calendar';return}
  else if(a==='pick')sel=b.dataset.d;
  else if(a==='mprev'||a==='mnext'){const[y,m]=month.split('-').map(Number);month=ymd(new Date(y,m-1+(a==='mnext'?1:-1),1)).slice(0,7)}
  else if(a==='mtoday'){month=T.slice(0,7);sel=T}
  else if(a==='htog'){const h=S.habits.find(h=>h.id===id),d=b.dataset.d,i=h.days.indexOf(d);i<0?h.days.push(d):h.days.splice(i,1)}
  else if(a==='hdel'){const i=S.habits.findIndex(h=>h.id===id),[h]=S.habits.splice(i,1);toast('Habit deleted',()=>S.habits.splice(i,0,h))}
  else if(a==='pdel'){const i=S.projects.findIndex(p=>p.id===id),[p]=S.projects.splice(i,1);toast('Project deleted',()=>S.projects.splice(i,0,p))}
  else if(a==='stog'||a==='sdel'){const p=S.projects.find(p=>p.id===id),sid=b.closest('[data-sid]').dataset.sid,i=p.steps.findIndex(s=>s.id===sid);
    if(a==='stog')p.steps[i].done=!p.steps[i].done;else{const[s]=p.steps.splice(i,1);toast('Step deleted',()=>p.steps.splice(i,0,s))}}
  else if(a==='gofocus'){location.hash='focus';return}
  else if(a==='goacct'){location.hash='settings';setTimeout(()=>$('aEmail').focus(),50);return}
  else if(a==='fstart'){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}fRun(!F.run);fDraw();return}
  else if(a==='fbreak'){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}F.mode==='work'?finishWork(el()):finishBreak(el());return}
  else if(a==='freset'){fRun(false);F.mode='work';F.acc=0}
  else if(a==='fflow'){S.focus.flow=b.dataset.v==='1'}
  else if(a==='fratio'){S.focus.ratio=+b.dataset.v}
  else if(a==='cls'){curCls=b.dataset.c;WI=null}
  else if(a==='cmode')curC().mode=b.dataset.m;
  else if(a==='whatif'){const r=S.classes.find(c=>c.id===curCls);WI=WI?null:JSON.parse(JSON.stringify(r))}
  else if(a==='cdel'){const i=S.classes.findIndex(c=>c.id===curCls),[c]=S.classes.splice(i,1);toast('Class deleted',()=>S.classes.splice(i,0,c))}
  else if(a==='idel'){const c=curC(),i=c.items.findIndex(x=>x.id===b.closest('[data-iid]').dataset.iid),[it]=c.items.splice(i,1);toast('Assignment deleted',()=>c.items.splice(i,0,it))}
  else if(a==='openimp'){parsed=[];pInfo=null;$('pdfIn').value='';$('impStat').textContent='No file chosen yet';renderImp();$('imp').classList.add('on');return}
  else if(a==='doimp'){let c;if($('impCls').value==='new'){const pc=pInfo?.cats||[];c={id:uid(),name:pInfo?.name||'Imported class',c:S.classes.length,cr:3,mode:pc.length?'weighted':'simple',cats:pc.map(k=>({n:k.n,w:k.w})),items:[]};S.classes.push(c)}else{c=S.classes.find(x=>x.id===$('impCls').value);(pInfo?.cats||[]).forEach(k=>{const ex=c.cats.find(x=>x.n===k.n);if(ex)ex.w=k.w;else c.cats.push({n:k.n,w:k.w})});if(pInfo?.cats?.length)c.mode='weighted'}
    const rows=parsed.filter(r=>r.on);rows.forEach(r=>{if(!c.cats.some(k=>k.n===r.cat))c.cats.push({n:r.cat,w:0});c.items.push({id:uid(),n:r.n,cat:r.cat,e:r.e,p:r.p})});
    curCls=c.id;closeOv();const got=avg(c);toast(`Imported ${rows.length} into ${c.name}${pInfo?.mp!=null&&got!=null?`: ${got.toFixed(1)}% here, ${pInfo.mp}% in Genesis`:''}`)}
  else if(a==='mood'){const w=wd(wDay),m=+b.dataset.m;w.mood=w.mood===m?0:m}
  else if(a==='water'){const w=wd(wDay),n=+b.dataset.n;w.water=w.water===n?n-1:n}
  else if(a==='meal'){const w=wd(wDay);w.meals[b.dataset.k]=!w.meals[b.dataset.k]}
  else if(a==='wprev')wDay=add(wDay,-1);
  else if(a==='wnext'){if(wDay<T)wDay=add(wDay,1)}
  else if(a==='wtoday')wDay=T;
  else if(a==='theme'){S.theme=b.dataset.t;applyTheme()}
  else if(a==='scheme'){S.scheme=b.dataset.s;applyTheme()}
  else if(a==='font'){S.font=b.dataset.f;applyTheme()}
  else if(a==='bg'){S.bg=b.dataset.b;applyTheme()}
  else if(a==='more'){$('moreOv').classList.add('on');return}
  else if(a==='role'){const r=b.dataset.r;if(!S.role||S.isSample){S=Object.assign(blank(r),KEEP(S));tagOpts()}else{S.role=r;if(!S.tasks.length&&!S.classes.length&&!S.focus.log.length){S.subjects=blank(r).subjects;tagOpts()}}$('welcome').classList.remove('on');toast('Set up for '+ROLES[r].name)}
  else if(a==='themeflip'){S.theme=isDark()?'light':'dark';applyTheme()}
  else if(a==='authmode')authMode=b.dataset.m;
  else if(a==='google'){if(!sb){toast('Google sign-in turns on once Supabase is connected.');return}sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});return}
  else if(a==='signout'){sb&&sb.auth.signOut();return}
  else if(a==='sjdel'){const i=+b.dataset.i;if(S.subjects.length<2){toast('Keep at least one subject.');return}const[s]=S.subjects.splice(i,1);tagOpts();toast('Subject deleted',()=>{S.subjects.splice(i,0,s);tagOpts()})}
  else if(a==='bkcopy'){const txt=JSON.stringify(S);$('bk').value=txt;navigator.clipboard?.writeText(txt).then(()=>toast('Backup copied'),()=>toast('Backup is in the box. Select it and copy.'));return}
  else if(a==='bkload'){try{const d=migrate(JSON.parse($('bk').value));if(!d.tasks)throw 0;const old=S;S=d;fix();applyTheme();tagOpts();toast('Backup restored',()=>{S=old;applyTheme();tagOpts()})}catch(err){toast('That does not look like a Tasknest backup.');return}}
  else if(a==='wipe'){const old=S;S={v:2,role:S.role,isSample:false,theme:S.theme,scheme:S.scheme,font:S.font,bg:S.bg,subjects:S.subjects,tasks:[],habits:[],projects:[],focus:{work:25,ratio:5,flow:false,streak:0,log:[]},classes:[],wellness:{days:{}}};toast('Everything erased',()=>{S=old})}
  else if(a==='undo'){undoFn&&undoFn();undoFn=null;$('toast').classList.remove('on')}
  else if(a==='reset'){const old=S;S={v:2,role:S.role,isSample:false,theme:S.theme,scheme:S.scheme,font:S.font,bg:S.bg,subjects:S.subjects,tasks:[],habits:[],projects:[],focus:{work:25,ratio:5,flow:false,streak:0,log:[]},classes:[],wellness:{days:{}}};toast('Samples cleared',()=>{S=old})}
  render()});

document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='addTask'){const nt={id:uid(),title:$('tTitle').value.trim(),tag:$('tTag').value,due:$('tDue').value||T,pri:'m',done:false,notes:'',repeat:$('tRep').value,tags:$('tTg').value?[$('tTg').value]:[],ord:nextOrd()};S.tasks.push(nt);$('tTitle').value='';
    if(/\b(test|exam|quiz|midterm|final|assessment)\b/i.test(nt.title)&&nt.due>T)setTimeout(()=>toast('Looks like a test. Want a study plan?',()=>openPlan(nt.id),'Make plan'),50)}
  else if(f.id==='addDay'){S.tasks.push({id:uid(),title:$('dTitle').value.trim(),tag:$('dTag').value,due:sel,pri:'m',done:false,notes:'',repeat:'none',tags:[],ord:nextOrd()});$('dTitle').value=''}
  else if(f.id==='taskForm'){const t=findT(editId);if(t)Object.assign(t,{title:$('eTitle').value.trim()||t.title,notes:$('eNotes').value,tag:$('eTag').value,due:$('eDue').value,pri:$('ePri').value,repeat:$('eRep').value,subs:eSubs,tags:eTags,est:+$('eEst').value||0,test:$('eTest').checked});closeOv()}
  else if(f.id==='addHabit'){S.habits.push({id:uid(),name:$('hName').value.trim(),days:[]});$('hName').value=''}
  else if(f.id==='addProj'){S.projects.push({id:uid(),name:$('pName').value.trim(),c:S.projects.length+1,due:$('pDue').value,steps:[]})}
  else if(f.dataset.form==='step'){const p=S.projects.find(p=>p.id===f.closest('[data-id]').dataset.id);p.steps.push({id:uid(),t:f.querySelector('input').value.trim(),done:false})}
  else if(f.id==='addClass'){const c={id:uid(),name:$('cName').value.trim(),c:S.classes.length,cr:3,mode:'weighted',cats:[{n:'Tests',w:50},{n:'Quizzes',w:30},{n:'Homework',w:20}],items:[]};S.classes.push(c);curCls=c.id;$('cName').value=''}
  else if(f.id==='addCat'){const c=curC(),n=$('catName').value.trim();if(!c.cats.some(k=>k.n===n))c.cats.push({n,w:0})}
  else if(f.id==='addItem'){const c=curC();c.items.push({id:uid(),hyp:!!WI||undefined,n:$('iName').value.trim()||'What-if assignment',cat:$('iCat').value,e:+$('iE').value,p:+$('iP').value})}
  else if(f.id==='addSch'){if(!schPick.length){toast('Pick at least one day');return}const e={id:uid(),name:$('schName').value.trim(),days:[...schPick].sort(),start:$('schS').value||'08:00',end:$('schE').value||'09:00',room:$('schR').value.trim()};if(e.end<=e.start){toast('End time has to be after the start time');return}S.schedule.push(e);$('schName').value='';$('schR').value='';toast('Added to your schedule')}
  else if(f.id==='nForm'){const txt=$('nText').value.trim();if(!txt)return;if(nf.edit){const n=S.board.find(x=>x.id===nf.edit);Object.assign(n,{text:txt,color:nf.color,pin:nf.pin,tags:[...nf.tags],size:nf.size})}else S.board.push({id:uid(),text:txt,color:nf.color,pin:nf.pin,tags:[...nf.tags],size:nf.size,at:T,...freeSpot(nf.size)});nf={color:nf.color,pin:nf.pin,tags:[],edit:null,size:nf.size};$('nText').value=''}
  else if(f.id==='addTagF'){addTagNamed($('tgName').value);$('tgName').value=''}
  else if(f.id==='planForm'){makePlan();return}
  else if(f.id==='addSubj'){const n=$('sName').value.trim();if(!subj(n))S.subjects.push({name:n,color:PAL[S.subjects.length%PAL.length]});$('sName').value='';tagOpts()}
  else if(f.id==='authForm'){authSubmit();return}
  render();const re=f.id&&document.getElementById(f.id)?.querySelector('input[type=text]');re&&f.id!=='taskForm'&&re.focus()});

document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.tgc!=null){S.tags[+t.dataset.tgc].color=okc(t.value);save()}
  else if(t.dataset.tgn!=null){const x=S.tags[+t.dataset.tgn],v=t.value.trim();if(v&&!S.tags.some(y=>y!==x&&y.name===v)){S.tasks.forEach(k=>{if(k.tags)k.tags=k.tags.map(n=>n===x.name?v:n)});x.name=v}tagOpts();render()}
  else if(t.id==='planDays'||t.id==='planMin'){renderPlan();return}
  else if(t.id==='sndVol'){S.sound.vol=+t.value;soundUpdate();save();return}
  else if(t.dataset.we!=null||t.dataset.wp!=null){const it=WI&&WI.items.find(x=>x.id===t.closest('[data-iid]').dataset.iid);if(it){if(t.dataset.we!=null)it.e=+t.value||0;else it.p=Math.max(0,+t.value||0);if(!it.hyp)it.ed=true}render()}
  else if(t.dataset.cr!=null){curC().cr=Math.max(0,+t.value||0);render()}
  else if(t.dataset.w!=null){curC().cats[+t.dataset.w].w=Math.max(0,+t.value||0);render()}
  else if(t.dataset.sc!=null){S.subjects[+t.dataset.sc].color=okc(t.value);save()}
  else if(t.dataset.sn!=null){const s=S.subjects[+t.dataset.sn],v=t.value.trim();if(v&&!subj(v)){S.tasks.forEach(x=>{if(x.tag===s.name)x.tag=v});S.focus.log.forEach(x=>{if(x.subj===s.name)x.subj=v});s.name=v}tagOpts();render()}
  else if(t.id==='fTask'){F.task=t.value;fDraw()}
  else if(t.id==='fWork'){S.focus.work=Math.min(180,Math.max(5,+t.value||25));render()}
  else if(t.dataset.pi!=null){parsed[+t.dataset.pi].on=t.checked;$('impBtn').disabled=!parsed.some(r=>r.on)}
  else if(t.id==='pdfIn'&&t.files[0]){$('impStat').textContent='Reading your PDF…';parsed=[];renderImp();
    readPdf(t.files[0]).then(({items,lines})=>{pInfo=parseGenesis(items);parsed=pInfo.rows;if(!parsed.length){parsed=parseLines(lines);pInfo={name:'',mp:null,cats:[],rows:parsed}}$('impStat').textContent=parsed.length?`Found ${parsed.length} graded assignment${parsed.length===1?'':'s'}. Untick anything that looks wrong.`:'No scores found. Make sure it is the Gradebook page with points like 18 / 20.';renderImp()})
      .catch(()=>{$('impStat').textContent='Could not read that PDF. Try printing it again from Genesis.'})}
});
document.addEventListener('input',e=>{if(e.target.id==='jText'||e.target.id==='jWin'){const w=wd(wDay);w.journal=$('jText').value;w.win=$('jWin').value;save();$('wSaved').textContent='Saved'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOv();if(e.key==='Enter'&&e.target.id==='eSubIn'){e.preventDefault();addESub()}
  if(e.key==='Enter'&&e.target.id==='nTagIn'){e.preventDefault();const x=addTagNamed(e.target.value);if(x&&!nf.tags.includes(x.name))nf.tags.push(x.name);e.target.value='';renderNForm()}
  if(e.key==='Enter'&&e.target.id==='eTagIn'){e.preventDefault();const x=addTagNamed(e.target.value);if(x&&!eTags.includes(x.name))eTags.push(x.name);e.target.value='';renderETags()}});
$('q').addEventListener('input',renderToday);
let drag=null;
document.addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g)return;e.preventDefault();const li=g.closest('li');drag={li,ul:li.parentElement};li.classList.add('dragging');try{g.setPointerCapture(e.pointerId)}catch(err){}});
document.addEventListener('pointermove',e=>{if(!drag)return;const{li,ul}=drag,y=e.clientY,p=li.previousElementSibling,n=li.nextElementSibling;
  if(p&&p.classList.contains('task')){const r=p.getBoundingClientRect();if(y<r.top+r.height/2){ul.insertBefore(li,p);return}}
  if(n&&n.classList.contains('task')){const r=n.getBoundingClientRect();if(y>r.top+r.height/2)ul.insertBefore(n,li)}});
function endDrag(){if(!drag)return;const ids=[...drag.ul.querySelectorAll('li.task')].map(x=>x.dataset.id);drag.li.classList.remove('dragging');drag=null;
  if(S.sortMode!=='manual'){[...S.tasks].sort(S.tasks.some(t=>t.ord!=null)?mine:order).forEach((t,i)=>t.ord=i);S.sortMode='manual'}
  const ords=ids.map(id=>findT(id).ord??nextOrd()).sort((a,b)=>a-b);ids.forEach((id,i)=>findT(id).ord=ords[i]);render()}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('click',e=>{if(!e.target.closest('#eraMenu')&&!e.target.closest('.appsbtn'))$('eraMenu').hidden=true},true);
window.addEventListener('hashchange',render);

/* focus sounds, made in the browser so there are no audio files */
let snd={type:null};
function noise(kind){const ctx=actx,len=ctx.sampleRate*4,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,last=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;if(kind==='white')d[i]=w*.5;else if(kind==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5}else{b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11;b6=w*.115926}}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;return src}
function stopSound(){try{snd.src&&snd.src.stop();snd.lfo&&snd.lfo.stop()}catch(e){}snd={type:null}}
function startSound(type){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();actx.resume();
  const g=actx.createGain();g.connect(actx.destination);let src,base=.5,lfo=null;
  if(type==='rain'){src=noise('pink');const hp=actx.createBiquadFilter();hp.type='highpass';hp.frequency.value=400;const lp=actx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;src.connect(hp).connect(lp).connect(g);base=.9}
  else if(type==='ocean'){src=noise('brown');const lp=actx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const wave=actx.createGain();wave.gain.value=.55;lfo=actx.createOscillator();lfo.frequency.value=.11;const depth=actx.createGain();depth.gain.value=.4;lfo.connect(depth).connect(wave.gain);src.connect(lp).connect(wave).connect(g);lfo.start();base=1.1}
  else if(type==='brown'){src=noise('brown');src.connect(g);base=.7}
  else{src=noise('white');src.connect(g);base=.22}
  src.start();snd={type,src,gain:g,base,lfo};g.gain.value=S.sound.vol*base}catch(e){snd={type:null}}}
function soundUpdate(){if(!S||!S.sound)return;const want=S.sound.type!=='off'&&F.run&&F.mode==='work';
  if(!want){if(snd.type)stopSound();return}if(snd.type!==S.sound.type){stopSound();startSound(S.sound.type)}if(snd.gain)snd.gain.gain.value=S.sound.vol*snd.base}
/* confetti when today's list is cleared */
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';document.body.appendChild(c);
  const W=c.width=innerWidth*devicePixelRatio,H=c.height=innerHeight*devicePixelRatio,x=c.getContext('2d'),cols=['#8fe3b4','#cfe9fb','#dccffa','#f8cde3','#fbd9c2','#5aa9e6'];
  const P=[...Array(140)].map(()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.45,vx:(Math.random()-.5)*26*devicePixelRatio,vy:(-Math.random()*26-8)*devicePixelRatio,s:(6+Math.random()*7)*devicePixelRatio,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.floor(Math.random()*cols.length)]}));
  const t0=performance.now();(function f(t){x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.9*devicePixelRatio;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()});if(t-t0<2200)requestAnimationFrame(f);else c.remove()})(t0)}
/* accounts: Supabase, used only when config.js and the library are loaded */
const CFG=window.TASKNEST_CONFIG||{};const CITE=CFG.citenestUrl||'https://citenest.org';let sb=null,U=null,pushT=null;
try{if(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase)sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey)}catch(e){}
async function authSubmit(){if(!sb){toast('Accounts switch on once the Supabase project is connected.');return}
  const email=$('aEmail').value.trim(),password=$('aPass').value;
  const r=authMode==='up'?await sb.auth.signUp({email,password,options:{data:{name:$('aName').value.trim()},emailRedirectTo:location.origin+location.pathname}}):await sb.auth.signInWithPassword({email,password});
  if(r.error)toast(r.error.message);else if(authMode==='up'&&!r.data.session)toast('Check your email to confirm your account.')}
function pushRemote(){if(!sb||!U)return;clearTimeout(pushT);pushT=setTimeout(()=>sb.from('planner_state').upsert({user_id:U.id,data:S,updated_at:new Date().toISOString()}).then(r=>{if(r.error)console.warn(r.error)}),800)}
async function pullRemote(){const r=await sb.from('planner_state').select('data').eq('user_id',U.id).maybeSingle();
  if(r.data&&r.data.data){S=migrate(r.data.data);fix();applyTheme();tagOpts()}else{if(S.isSample){const keep={role:S.role,theme:S.theme,scheme:S.scheme,font:S.font,bg:S.bg,subjects:S.subjects};S={v:2,...keep,isSample:false,tasks:[],habits:[],projects:[],focus:{work:25,ratio:5,flow:false,streak:0,log:[]},classes:[],wellness:{days:{}}}}pushRemote()}
  render();if(!S.role)$('welcome').classList.add('on')}
function acctUI(){$('aHint').textContent='Signing in syncs your planner across your phone, laptop and any other device.';$('acctIn').hidden=!U;$('authForm').hidden=!!U;if(U){const n=U.user_metadata?.name||U.user_metadata?.full_name||U.email;$('aWho').textContent=n;$('acct').textContent=String(n).trim()[0].toUpperCase();$('acct').setAttribute('aria-label','Account')}else{$('acct').textContent='Sign in'}}
if(sb)sb.auth.onAuthStateChange((ev,session)=>{const was=U?.id;U=session?.user||null;acctUI();if(U&&U.id!==was)pullRemote();if(!U&&was)toast('Signed out')});
function start(d){S=d&&d.v===2?d:load();fix();if(CITE){$('citeLink').href=CITE;$('citeLink').removeAttribute('data-act')}$('tDue').value=T;applyTheme();tagOpts();render();if(!S.role)$('welcome').classList.add('on')}
start({});
}
/* install as an app: offline support */
if('serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
