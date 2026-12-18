/* Mi panel: aplicación de una sola página, sin servidor ni dependencias. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const appView = $('#app-view');
const modalRoot = $('#modal-root');
const today = () => dateKey(new Date());
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
const fromKey = (key) => { const [y,m,d]=String(key||today()).split('-').map(Number); return new Date(y,m-1,d,12); };
const shiftDate = (date, days) => { const next=new Date(date); next.setDate(next.getDate()+days); return next; };
const id = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const escapeHtml = (value='') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const dayName = (date, options={weekday:'long'}) => new Intl.DateTimeFormat('es',options).format(date);
const monthName = (date, options={month:'long',year:'numeric'}) => new Intl.DateTimeFormat('es',options).format(date);
const sameMonth = (a,b) => a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth();
const expenseCategories=['Comida','Transporte','Estudio','Ocio','Salud','Ahorro','Otros'];
const incomeCategories=['Salario','Apoyo familiar','Beca','Otro ingreso','Ingreso'];
const uid = () => id();
const iconPaths={
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  tasks:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="m7 9 1.5 1.5L11 8m2 2h4M7 15l1.5 1.5L11 14m2 2h4"/>',
  wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9h18m-5 5h2"/>',
  school:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  event:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18M12 14v3l2 1"/>',
  notes:'<path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M8 12h8m-8 4h8"/>',
  habits:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  grades:'<path d="M12 3 14.8 8.7l6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/><path d="m9 12 2 2 4-4"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6m-3 0v3m6 1 2-2"/>',
  heart:'<path d="M20.8 8.7c0 5.5-8.8 11-8.8 11s-8.8-5.5-8.8-11A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 8.8 2.7Z"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.5-2.6 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.5-2.6 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h3l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.5 2.6-1.4 1.1a7 7 0 0 1 0 1.8Z"/>',
  search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 13a2 2 0 0 0 4 0"/>',
  grid:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  sparkle:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon:'<path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z"/>',
  meal:'<path d="M4 12h16a8 8 0 0 1-16 0Zm8-8v3m-4-2 1 3m7-3-1 3M5 20h14"/>',
  bus:'<path d="M5 17V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11M5 11h14M7 17l-2 3m12-3 2 3M8 20h8"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||iconPaths.sparkle}</svg>`;}
function updateIcons(){document.querySelectorAll('[data-symbol]').forEach(node=>node.innerHTML=icon(node.dataset.symbol));}
function updateThemeControl(){
  const control=$('#theme-toggle');
  if(!control)return;
  const light=state.settings.theme==='light';
  control.innerHTML=icon(light?'moon':'sun');
  control.setAttribute('aria-label',light?'Cambiar a tema oscuro':'Cambiar a tema claro');
  control.title=light?'Cambiar a tema oscuro':'Cambiar a tema claro';
  control.setAttribute('aria-pressed',String(light));
  const themeMeta=$('meta[name="theme-color"]');
  if(themeMeta)themeMeta.content=light?'#f3f5fb':'#0e1116';
}

function makeSeed(){
  return {
    version:2,
    settings:{name:'',theme:'dark',currency:'$',country:'',monthlyBudget:0,semesterStart:'',semesterEnd:'',pomodoroFocus:25,pomodoroBreak:5,pomodoroLongBreak:15},
    subjects:[], grades:[], bills:[], shopping:[],
    tasks:[], classes:[], transactions:[],
    budgets:Object.fromEntries(expenseCategories.map(category=>[category,0])),
    notes:[], habits:[], goals:[], wishes:[], reminders:[],
    pomodoro:{phase:'focus',remaining:25*60,running:false,endAt:0,sessions:[],focusCount:0},alertLog:{},alertLogVersion:1,gradeArchive:[],gradeMigrationVersion:1
  };
}
const STORAGE_KEY='mi-panel-organizacion-v2';
let state, corruptedStorageBackup='';
try { state=JSON.parse(localStorage.getItem(STORAGE_KEY)) || makeSeed(); }
catch (error) { const damaged=localStorage.getItem(STORAGE_KEY);state=makeSeed();if(damaged){corruptedStorageBackup=`${STORAGE_KEY}-damaged-${Date.now()}`;try{localStorage.setItem(corruptedStorageBackup,damaged);}catch{}} }
function save(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
  catch(error){console.error('No se pudieron guardar los datos en este navegador.',error);showToast('No se pudo guardar. Revisa el espacio disponible del navegador.');}
  updateProfile();
}
function rollRecurringBills(){
  const now=new Date(),currentIndex=now.getFullYear()*12+now.getMonth();let changed=false;
  for(const bill of [...state.bills].filter(item=>item.repeatMonthly&&!item.recurrenceId&&item.date)){
    const start=fromKey(bill.date),startIndex=start.getFullYear()*12+start.getMonth();
    for(let index=Math.max(startIndex+1,currentIndex-60);index<=currentIndex;index++){
      const year=Math.floor(index/12),month=index%12,day=Math.min(start.getDate(),new Date(year,month+1,0).getDate()),nextDate=dateKey(new Date(year,month,day,12));
      if(!state.bills.some(item=>(item.recurrenceId||item.id)===bill.id&&item.date===nextDate)){state.bills.push({...bill,id:uid(),recurrenceId:bill.id,date:nextDate,paid:false});changed=true;}
    }
  }
  if(changed)save();
}
function normalize(){
  const defaults=makeSeed();
  state={...defaults,...state,settings:{...defaults.settings,...state.settings},budgets:{...defaults.budgets,...state.budgets},pomodoro:{...defaults.pomodoro,...state.pomodoro}};
  for(const key of ['tasks','classes','subjects','grades','bills','shopping','transactions','notes','habits','goals','wishes','reminders']) if(!Array.isArray(state[key])) state[key]=defaults[key];
  if(!Array.isArray(state.gradeArchive))state.gradeArchive=[];
  if(!state.alertLog||typeof state.alertLog!=='object'||Array.isArray(state.alertLog))state.alertLog={};
  if(state.gradeMigrationVersion!==1){const removed=new Set();for(const subject of state.subjects.filter(item=>item.evaluationMode==='ufpso'))for(const stage of ['previa1','previa2','previa3']){const entries=state.grades.filter(item=>item.subjectId===subject.id&&item.stage===stage);if(entries.length>1){const first=entries[0],value=entries.reduce((sum,item)=>sum+Number(item.grade||0),0)/entries.length;state.gradeArchive.push({subjectId:subject.id,stage,collapsedAt:new Date().toISOString(),records:entries.map(item=>({...item}))});first.grade=Number(value.toFixed(2));first.name=`Evaluación previa ${stage.slice(-1)}`;for(const extra of entries.slice(1))removed.add(extra.id);}}state.grades=state.grades.filter(item=>!removed.has(item.id));state.gradeMigrationVersion=1;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}}
  state.subjects.forEach(subject=>{if(subject.credits===undefined)subject.credits=0;if(!subject.evaluationMode)subject.evaluationMode='custom';});
  state.habits.forEach(habit=>{if(!habit.logs||typeof habit.logs!=='object'||Array.isArray(habit.logs))habit.logs={};});
  if(state.alertLogVersion!==1){if(state.settings.notificationsEnabled!==true)state.alertLog={};state.alertLogVersion=1;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}}
  pruneAlertLog();
  for(const [key,fallback] of [['pomodoroFocus',25],['pomodoroBreak',5],['pomodoroLongBreak',15]])state.settings[key]=Math.max(1,Number(state.settings[key])||fallback);
  if(!Number.isFinite(Number(state.pomodoro.focusCount)))state.pomodoro.focusCount=0;
  if(!Array.isArray(state.pomodoro.sessions)) state.pomodoro.sessions=[];
}
normalize();
rollRecurringBills();
let noteSubjectFilter='';
let currentPage='home', taskFilter='pending', taskPriorityFilter='all', calendarMode='month', calendarCursor=new Date(), selectedDate=today(), noteQuery='', globalSearch='', financeTab='summary', financeMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1,12), transactionFilter='all';
let toastTimer;
const currency=()=>state.settings.currency||'$';
const money=(value)=>`${currency()} ${Number(value||0).toLocaleString('es-CO')}`;
const subjectById=(subjectId)=>state.subjects.find(item=>item.id===subjectId);
const subjectName=(subjectId)=>subjectById(subjectId)?.name||'Personal';
function subjectEntries(subject){return state.grades.filter(grade=>grade.subjectId===subject.id);}
function previousScores(subject){const entries=subjectEntries(subject),byStage={};for(const stage of ['previa1','previa2','previa3'])byStage[stage]=entries.find(entry=>entry.stage===stage)||null;return byStage;}
function previousAverage(subject){const scores=previousScores(subject);return Object.values(scores).every(Boolean)?Object.values(scores).reduce((sum,entry)=>sum+Number(entry.grade),0)/3:null;}
function subjectExactAverage(subject){
  const entries=subjectEntries(subject);if(subject.needsGradeReview)return null;if(!entries.length)return subject.grade==null||subject.grade===''?null:Number(subject.grade);
  if(subject.evaluationMode==='ufpso'){const prior=previousAverage(subject),exam=entries.find(entry=>entry.stage==='final');return prior===null||!exam?null:prior*.7+Number(exam.grade)*.3;}
  const total=entries.reduce((sum,entry)=>sum+Number(entry.weight||0),0);if(Math.abs(total-100)>.001)return null;
  return entries.reduce((sum,entry)=>sum+Number(entry.grade||0)*Number(entry.weight||0),0)/100;
}
function subjectAverage(subject){const exact=subjectExactAverage(subject);if(exact===null)return null;return subject.evaluationMode==='ufpso'?Math.round((exact+1e-8)*10)/10:exact;}
function gradeStatus(subject){if(subject.needsGradeReview)return 'Revisar';const average=subjectAverage(subject);if(average!==null)return average>=3?'Aprobada':'Reprobada';if(subject.evaluationMode==='ufpso'){const prior=previousAverage(subject);if(prior!==null&&!state.grades.some(entry=>entry.subjectId===subject.id&&entry.stage==='final')){const needed=targetExamScore(subject,3);if(needed>5)return 'Imposible aprobar solo con el final';if(needed>4)return 'En riesgo';}}return 'En curso';}
function targetExamScore(subject,target=3){const prior=previousAverage(subject);if(prior===null)return null;const roundedThreshold=Math.max(0,Number(target)-.05);return (roundedThreshold-prior*.7)/.3;}
const semesterAverage=()=>{const graded=state.subjects.map(subject=>({average:subjectAverage(subject),credits:Number(subject.credits||0)})).filter(item=>item.average!==null&&!Number.isNaN(item.average));if(!graded.length)return null;return graded.every(item=>item.credits>0)?graded.reduce((sum,item)=>sum+item.average*item.credits,0)/graded.reduce((sum,item)=>sum+item.credits,0):graded.reduce((sum,item)=>sum+item.average,0)/graded.length;};
const semesterAverageLabel=()=>{const graded=state.subjects.filter(subject=>subjectAverage(subject)!==null);return graded.length&&graded.every(subject=>Number(subject.credits)>0)?'Promedio ponderado por créditos':'Promedio simple de referencia · agrega créditos para ponderarlo';};
const byDate=(a,b)=>String(a.date||'').localeCompare(String(b.date||''));
const taskDateLabel=(key)=>{if(!key)return 'Sin fecha';if(key===today())return 'Hoy';if(key===dateKey(shiftDate(new Date(),1)))return 'Mañana';return new Intl.DateTimeFormat('es',{day:'numeric',month:'short'}).format(fromKey(key));};
function updateProfile(){
  const name=state.settings.name?.trim()||'Estudiante';
  const avatar=$('#top-avatar');if(avatar)avatar.textContent=name[0].toUpperCase();
  document.documentElement.dataset.theme=state.settings.theme==='light'?'light':'dark';
}
function updateDate(){ const now=new Date();$('#topbar-date').textContent=`${new Intl.DateTimeFormat('es',{weekday:'long',day:'numeric',month:'long'}).format(now)} · ${new Intl.DateTimeFormat('es',{hour:'numeric',minute:'2-digit'}).format(now)}`; }
function pageHeading(title,subtitle,actions=''){
  const area={home:'Resumen',tasks:'Organización',expenses:'Dinero',notes:'Universidad',study:'Universidad',subjects:'Universidad',grades:'Universidad',schedule:'Universidad',calendar:'Agenda',habits:'Bienestar',pomodoro:'Estudio',personal:'Vida diaria',settings:'Preferencias',more:'Todas tus herramientas',search:'Búsqueda'}[currentPage]||'Mi panel';
  const kicker=area===title?area:`${area} <span class="crumb-separator">/</span> ${title}`;
  return `<header class="page-heading"><div class="heading-copy"><div class="heading-kicker"><span class="kicker-dot"></span>${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div><div class="page-actions">${actions}</div></header>`;
}
function section(title,action='',subtitle=''){return `<div class="section-head"><div><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>${action}</div>`;}
function button(label,action,kind='primary',extra=''){return `<button class="btn ${kind}" data-action="${action}" ${extra}>${label}</button>`;}
function chip(label,kind=''){return `<span class="chip ${kind}">${label}</span>`;}
function notificationItems(){
  const cutoff=dateKey(shiftDate(new Date(),7));
  const tasks=state.tasks.filter(t=>!t.done&&t.date&&t.date<=cutoff).map(t=>({id:t.id,title:t.title,meta:`${t.taskType||'Tarea'} · ${t.time?`${t.time} · `:''}${taskDateLabel(t.date)}`,page:'tasks',date:t.date,urgent:t.date<=today()}));
  const bills=state.bills.filter(b=>!b.paid&&b.date&&b.date<=cutoff).map(b=>({id:b.id,title:b.title,meta:`Pago ${money(b.amount)} · ${taskDateLabel(b.date)}`,page:'personal',date:b.date,urgent:b.date<=today()}));
  const reminders=state.reminders.filter(r=>r.date&&r.date>=today()&&r.date<=cutoff).map(r=>({id:r.id,title:r.title,meta:`${r.kind} · ${taskDateLabel(r.date)}`,page:'personal',date:r.date,urgent:r.date===today()}));
  const classes=[];for(let offset=0;offset<=7;offset++){const date=shiftDate(new Date(),offset);classListFor(date).filter(item=>offset>0||item.start>=new Date().toTimeString().slice(0,5)).forEach(item=>classes.push({id:item.id,title:subjectName(item.subjectId),meta:`Clase · ${item.start} · ${item.room||subjectById(item.subjectId)?.room||'Salón por confirmar'} · ${taskDateLabel(dateKey(date))}`,page:'schedule',date:dateKey(date),urgent:offset===0}));}
  return [...tasks,...bills,...reminders,...classes].sort((a,b)=>Number(b.urgent)-Number(a.urgent)||String(a.date).localeCompare(String(b.date))).slice(0,18);
}
let notificationPermissionHinted=false;
function eventAlertList(){
  const events=[...state.tasks.filter(item=>!item.done).map(item=>({kind:item.taskType==='Entrega'?'entrega':'tarea',item})),...state.bills.filter(item=>!item.paid).map(item=>({kind:'pago',item})),...state.reminders.map(item=>({kind:'fecha',item}))],now=new Date(),clock=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  for(let offset=0;offset<=7;offset++){const date=shiftDate(now,offset),dateString=dateKey(date);for(const lesson of classListFor(date)){if(offset===0&&lesson.start<=clock)continue;const subject=subjectById(lesson.subjectId);events.push({kind:'clase',item:{...lesson,id:`${lesson.scheduleGroupId||lesson.id}:${dateString}`,title:subject?.name||'Clase',date:dateString,time:lesson.start,room:lesson.room||subject?.room||'',kind:'clase',alerts:Array.isArray(lesson.alerts)?lesson.alerts:['day']}});}}
  return events;
}
function pruneAlertLog(){if(!state.alertLog||typeof state.alertLog!=='object')return false;const cutoff=Date.now()-30*24*60*60*1000;let changed=false;for(const [key,value] of Object.entries(state.alertLog)){if(!Number.isFinite(Number(value))||Number(value)<cutoff){delete state.alertLog[key];changed=true;}}return changed;}
function alertPreferences(item){if(Array.isArray(item.alerts))return [...new Set(item.alerts.filter(value=>['day','same','hour'].includes(value)))];return item.alert&&item.alert!=='none'?[item.alert]:[];}
function alertDue(item,preference){if(!preference||!item.date)return null;const todayKey=today(),tomorrowKey=dateKey(shiftDate(new Date(),1)),isClass=item.kind==='clase',now=new Date(),clock=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  if(preference==='day'&&((item.date===tomorrowKey&&clock>='20:00')||item.date===todayKey)){return {key:`${item.id}:day:${item.date}`,title:isClass?(item.date===tomorrowKey?'Mañana tienes clase':'Hoy tienes clase'):(item.date===tomorrowKey?'Mañana vence':'Hoy vence'),body:isClass?`${item.title} · ${item.time}${item.room?` · ${item.room}`:''}`:item.title};}
  if(preference==='same'&&item.date===todayKey)return {key:`${item.id}:same:${todayKey}`,title:isClass?'Tienes clase hoy':'Hoy vence',body:isClass?`${item.title} · ${item.time}${item.room?` · ${item.room}`:''}`:item.title};
  if(preference==='hour'&&item.time){const due=fromKey(item.date);const [hours,minutes]=item.time.split(':').map(Number);due.setHours(hours,minutes,0,0);const remaining=due.getTime()-Date.now();if(remaining>0&&remaining<=60*60*1000)return {key:`${item.id}:hour:${item.date}:${item.time}`,title:isClass?'Tu clase empieza pronto':'Próximo en una hora',body:isClass?`${item.title} · ${item.time}${item.room?` · ${item.room}`:''}`:item.title};}return null;
}
async function notifyDevice(title,body,url='./#calendar'){try{const registration=await navigator.serviceWorker.ready;await registration.showNotification(title,{body,icon:'./icons/panel-192.png',badge:'./icons/panel-192.png',tag:`mi-panel-${Date.now()}`,data:{url}});return true;}catch(error){console.warn('No fue posible mostrar una notificación local.',error);return false;}}
async function checkDueNotifications(){
  const cleaned=pruneAlertLog(),notices=[];for(const {item,kind} of eventAlertList())for(const preference of alertPreferences(item)){const due=alertDue(item,preference);if(due&&!state.alertLog[due.key])notices.push({...due,url:`./#${kind==='clase'?'schedule':kind==='pago'?'personal':['tarea','entrega'].includes(kind)?'tasks':'personal'}`});}
  if(!notices.length){if(cleaned)save();return;}
  const permission='Notification'in window?Notification.permission:'unsupported';
  if(permission==='granted'){for(const notice of notices){if(await notifyDevice(notice.title,notice.body,notice.url))state.alertLog[notice.key]=Date.now();}save();}
  else if(!notificationPermissionHinted){notificationPermissionHinted=true;showToast(permission==='denied'?'Hay avisos pendientes. Activa el permiso desde Ajustes del navegador.':'Hay avisos pendientes. Puedes activar las notificaciones desde Ajustes.');}
}
function requestNotificationPermission(){if(!('Notification'in window)){showToast('Este navegador no ofrece notificaciones web. Usa el calendario del celular con el archivo .ics.');return;}Notification.requestPermission().then(permission=>{notificationPermissionHinted=false;state.settings.notificationsEnabled=permission==='granted';save();showToast(permission==='granted'?'Notificaciones activadas. Se revisan al abrir o volver a la app.':permission==='denied'?'El navegador bloqueó las notificaciones; puedes cambiarlo en sus ajustes.':'No se concedió permiso.');if(permission==='granted')checkDueNotifications();render();});}
function icsEscape(value=''){return String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');}
function exportCalendarIcs(){
  const records=[...state.tasks.filter(item=>!item.done&&item.date).map(item=>({id:item.id,title:item.title,description:`${item.taskType||'Tarea'}${item.details?` · ${item.details}`:''}`,date:item.date,time:item.time||'09:00'})),...state.bills.filter(item=>!item.paid&&item.date).map(item=>({id:item.id,title:`Pago: ${item.title}`,description:`Pago pendiente · ${money(item.amount)}`,date:item.date,time:item.time||'09:00'})),...state.reminders.filter(item=>item.date).map(item=>({id:item.id,title:item.title,description:item.kind||'Fecha importante',date:item.date,time:item.time||'09:00'}))];
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mi Panel Personal//ES','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  for(const item of records){const start=`${item.date.replace(/-/g,'')}T${item.time.replace(':','')}00`;const dt=new Date(fromKey(item.date));const [h,m]=item.time.split(':').map(Number);dt.setHours(h,m+15,0,0);const end=`${dateKey(dt).replace(/-/g,'')}T${String(dt.getHours()).padStart(2,'0')}${String(dt.getMinutes()).padStart(2,'0')}00`;lines.push('BEGIN:VEVENT',`UID:${icsEscape(item.id)}@mi-panel-personal`,`DTSTAMP:${stamp}`,`DTSTART:${start}`,`DTEND:${end}`,`SUMMARY:${icsEscape(item.title)}`,`DESCRIPTION:${icsEscape(item.description)}`,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY',`DESCRIPTION:${icsEscape(item.title)} · mañana`,'END:VALARM','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY',`DESCRIPTION:${icsEscape(item.title)} · hoy`,'END:VALARM','END:VEVENT');}
  const weekDays=['SU','MO','TU','WE','TH','FR','SA'],semesterStart=state.settings.semesterStart,semesterEnd=state.settings.semesterEnd,now=new Date();let classCount=0;
  for(const item of state.classes){if(!Number.isInteger(Number(item.day))||!item.start||!item.end)continue;const startDate=fromKey(semesterStart||today()),offset=(Number(item.day)-startDate.getDay()+7)%7,firstDate=shiftDate(startDate,offset);if(!semesterStart&&dateKey(firstDate)===today()&&item.start<=now.toTimeString().slice(0,5))firstDate.setDate(firstDate.getDate()+7);const date=dateKey(firstDate);if(semesterEnd&&date>semesterEnd)continue;const start=`${date.replace(/-/g,'')}T${item.start.replace(':','')}00`,end=`${date.replace(/-/g,'')}T${item.end.replace(':','')}00`,until=semesterEnd?`;UNTIL=${semesterEnd.replace(/-/g,'')}T235959`:'';classCount++;lines.push('BEGIN:VEVENT',`UID:${icsEscape(item.id)}-${weekDays[Number(item.day)]}@mi-panel-personal`,`DTSTAMP:${stamp}`,`DTSTART:${start}`,`DTEND:${end}`,`RRULE:FREQ=WEEKLY;BYDAY=${weekDays[Number(item.day)]}${until}`,`SUMMARY:${icsEscape(subjectName(item.subjectId))}`,`DESCRIPTION:${icsEscape(`Clase semanal${item.room?` · ${item.room}`:''}`)}`,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY',`DESCRIPTION:${icsEscape(`Mañana: clase de ${subjectName(item.subjectId)}`)}`,'END:VALARM','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY',`DESCRIPTION:${icsEscape(`Empieza la clase de ${subjectName(item.subjectId)}`)}`,'END:VALARM','END:VEVENT');}
  lines.push('END:VCALENDAR');const blob=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`mi-panel-agenda-${today()}.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast(`Agenda exportada con ${records.length+classCount} eventos y clases semanales.`);
}
function openNotifications(){
  ensureModalHistory();
  const items=notificationItems();
  modalRoot.innerHTML=`<div class="modal-backdrop notification-backdrop" data-action="close-modal"><section class="modal notifications-panel" role="dialog" aria-modal="true" aria-labelledby="notifications-title"><div class="modal-head"><div><div class="heading-kicker">Tu panel / Avisos</div><h2 id="notifications-title">Lo que requiere atención</h2></div><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><div class="notification-list">${items.length?items.map(item=>`<button class="notification-row ${item.urgent?'urgent':''}" data-page="${item.page}"><span class="notification-mark">${icon(item.urgent?'bell':'calendar')}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.meta)}</small></span><span class="notification-arrow">›</span></button>`).join(''):'<div class="empty-state"><strong>Todo tranquilo</strong>No hay tareas ni fechas próximas en los siguientes 7 días.</div>'}</div><button class="btn secondary full" data-page="calendar">Abrir calendario</button></section></div>`;
  updateIcons();
}
function updateNotificationCount(){const node=$('#notification-count');if(!node)return;const count=notificationItems().length;node.textContent=count>9?'9+':String(count);node.classList.toggle('has-count',count>0);}
function taskCard(task,compact=false){
  const subject=subjectById(task.subjectId), priority=task.priority==='Alta'?'red':task.priority==='Media'?'':'teal';
  const late=!task.done&&task.date&&task.date<today();
  return `<div class="task-row ${task.done?'done':''}"><button class="task-check ${task.done?'checked':''}" data-action="toggle-task" data-id="${task.id}" aria-label="${task.done?'Marcar pendiente':'Marcar hecha'}"></button><div class="grow"><div class="task-title">${escapeHtml(task.title)}</div><div class="record-meta">${escapeHtml(task.taskType||'Tarea')} · ${escapeHtml(subject?.name||'Personal')} · ${escapeHtml(taskDateLabel(task.date))}${task.time?` · ${escapeHtml(task.time)}`:''}${late?' · Vencida':''}${task.details&&!compact?` · ${escapeHtml(task.details)}`:''}</div></div>${chip(escapeHtml(task.priority||'Media'),priority)}<button class="icon-action" data-action="edit" data-type="task" data-id="${task.id}" aria-label="Editar tarea">✎</button><button class="icon-action" data-action="delete" data-type="task" data-id="${task.id}" aria-label="Borrar tarea">×</button></div>`;
}
function progressBar(value,max,color=''){return `<div class="progress ${color}"><span style="width:${Math.max(0,Math.min(100,max?value/max*100:0))}%"></span></div>`;}
function classListFor(date){const key=dateKey(date),start=state.settings.semesterStart,end=state.settings.semesterEnd;if((start&&key<start)||(end&&key>end))return[];return state.classes.filter(item=>Number(item.day)===date.getDay()).sort((a,b)=>a.start.localeCompare(b.start));}
function classCard(item){const subject=subjectById(item.subjectId);return `<div class="schedule-item"><div class="schedule-time">${escapeHtml(item.start)}<br><span>${escapeHtml(item.end)}</span></div><div class="schedule-body" style="border-color:${subject?.color||'var(--purple)'}"><strong>${escapeHtml(subject?.name||'Clase')}</strong><small>${escapeHtml(item.room||subject?.room||'Aula por confirmar')}</small></div></div>`;}
function upcomingClass(){
  const now=new Date(), clock=now.toTimeString().slice(0,5), occurrences=[];
  for(let offset=0;offset<15;offset++){const date=shiftDate(now,offset);for(const item of classListFor(date))if(offset>0||item.start>clock)occurrences.push({item,date});}
  return occurrences.sort((a,b)=>dateKey(a.date).localeCompare(dateKey(b.date))||a.item.start.localeCompare(b.item.start))[0]||null;
}

