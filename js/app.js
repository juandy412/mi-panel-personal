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
    settings:{name:'',theme:'dark',currency:'$',country:'',monthlyBudget:0},
    subjects:[], grades:[], bills:[], shopping:[],
    tasks:[], classes:[], transactions:[],
    budgets:Object.fromEntries(expenseCategories.map(category=>[category,0])),
    notes:[], habits:[], goals:[], wishes:[], reminders:[],
    pomodoro:{phase:'focus',remaining:25*60,running:false,endAt:0,sessions:[]}
  };
}
const STORAGE_KEY='mi-panel-organizacion-v2';
let state;
try { state=JSON.parse(localStorage.getItem(STORAGE_KEY)) || makeSeed(); }
catch { state=makeSeed(); }
function save(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
  catch(error){console.error('No se pudieron guardar los datos en este navegador.',error);showToast('No se pudo guardar. Revisa el espacio disponible del navegador.');}
  updateProfile();
}
function normalize(){
  const defaults=makeSeed();
  state={...defaults,...state,settings:{...defaults.settings,...state.settings},budgets:{...defaults.budgets,...state.budgets},pomodoro:{...defaults.pomodoro,...state.pomodoro}};
  for(const key of ['tasks','classes','subjects','grades','bills','shopping','transactions','notes','habits','goals','wishes','reminders']) if(!Array.isArray(state[key])) state[key]=defaults[key];
  state.subjects.forEach(subject=>{if(subject.credits===undefined)subject.credits=0;if(!subject.evaluationMode)subject.evaluationMode='custom';});
  if(!Array.isArray(state.pomodoro.sessions)) state.pomodoro.sessions=[];
}
normalize();
let currentPage='home', taskFilter='today', calendarMode='month', calendarCursor=new Date(), selectedDate=today(), noteQuery='', globalSearch='', financeTab='summary', financeMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1,12), transactionFilter='all';
let toastTimer;
const currency=()=>state.settings.currency||'$';
const money=(value)=>`${currency()} ${Number(value||0).toLocaleString('es-CO')}`;
const subjectById=(subjectId)=>state.subjects.find(item=>item.id===subjectId);
const subjectName=(subjectId)=>subjectById(subjectId)?.name||'Personal';
const subjectAverage=(subject)=>{const entries=state.grades.filter(g=>g.subjectId===subject.id);if(!entries.length)return subject.grade==null||subject.grade===''?null:Number(subject.grade);if(subject.evaluationMode==='ufpso'){const priorStages=new Set(entries.filter(g=>/^previa[123]$/.test(g.stage||'')).map(g=>g.stage));const exam=entries.find(g=>g.stage==='final');if(priorStages.size<3||!exam)return null;const prior=entries.filter(g=>/^previa[123]$/.test(g.stage||'')).reduce((sum,g)=>sum+Number(g.grade),0)/3;return Math.round((prior*.7+Number(exam.grade)*.3)*10)/10;}if(subject.evaluationMode==='project'){const presentation=entries.find(g=>g.stage==='project');return presentation?Math.round(Number(presentation.grade)*10)/10:null;}const weights=entries.reduce((n,g)=>n+Number(g.weight||0),0);return weights?entries.reduce((n,g)=>n+Number(g.grade||0)*Number(g.weight||0),0)/weights:entries.reduce((n,g)=>n+Number(g.grade||0),0)/entries.length;};
const semesterAverage=()=>{const graded=state.subjects.map(subject=>({average:subjectAverage(subject),credits:Number(subject.credits||0)})).filter(item=>item.average!==null&&!Number.isNaN(item.average));if(!graded.length)return null;return graded.every(item=>item.credits>0)?graded.reduce((sum,item)=>sum+item.average*item.credits,0)/graded.reduce((sum,item)=>sum+item.credits,0):graded.reduce((sum,item)=>sum+item.average,0)/graded.length;};
const semesterAverageLabel=()=>{const graded=state.subjects.filter(subject=>subjectAverage(subject)!==null);return graded.length&&graded.every(subject=>Number(subject.credits)>0)?'Promedio ponderado por créditos':'Promedio simple de referencia · agrega créditos para ponderarlo';};
const byDate=(a,b)=>String(a.date||'').localeCompare(String(b.date||''));
const taskDateLabel=(key)=>{if(!key)return 'Sin fecha';if(key===today())return 'Hoy';if(key===dateKey(shiftDate(new Date(),1)))return 'Mañana';return new Intl.DateTimeFormat('es',{day:'numeric',month:'short'}).format(fromKey(key));};
function updateProfile(){
  const name=state.settings.name?.trim()||'Estudiante';
  const sidebarName=$('#sidebar-name'),sidebarAvatar=$('#sidebar-avatar');if(sidebarName)sidebarName.textContent=name;if(sidebarAvatar)sidebarAvatar.textContent=name[0].toUpperCase();$('#top-avatar').textContent=name[0].toUpperCase();
  document.documentElement.dataset.theme=state.settings.theme==='light'?'light':'dark';
}
function updateDate(){ const now=new Date();$('#topbar-date').textContent=`${new Intl.DateTimeFormat('es',{weekday:'long',day:'numeric',month:'long'}).format(now)} · ${new Intl.DateTimeFormat('es',{hour:'numeric',minute:'2-digit'}).format(now)}`; }
function pageHeading(title,subtitle,actions=''){
  const area={home:'Resumen',tasks:'Organización',expenses:'Dinero',notes:'Universidad',study:'Universidad',subjects:'Universidad',grades:'Universidad',schedule:'Universidad',calendar:'Agenda',habits:'Bienestar',pomodoro:'Estudio',personal:'Vida diaria',settings:'Preferencias',more:'Todas tus herramientas',search:'Búsqueda'}[currentPage]||'Mi panel';
  return `<header class="page-heading"><div class="heading-copy"><div class="heading-kicker"><span class="kicker-dot"></span>${area} <span class="crumb-separator">/</span> ${title}</div><h1>${title}</h1><p>${subtitle}</p></div><div class="page-actions">${actions}</div></header>`;
}
function section(title,action='',subtitle=''){return `<div class="section-head"><div><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>${action}</div>`;}
function button(label,action,kind='primary',extra=''){return `<button class="btn ${kind}" data-action="${action}" ${extra}>${label}</button>`;}
function chip(label,kind=''){return `<span class="chip ${kind}">${label}</span>`;}
function notificationItems(){
  const cutoff=dateKey(shiftDate(new Date(),7));
  const tasks=state.tasks.filter(t=>!t.done&&t.date&&t.date<=cutoff).map(t=>({title:t.title,meta:`Tarea · ${taskDateLabel(t.date)}`,page:'tasks',urgent:t.date<today()}));
  const bills=state.bills.filter(b=>!b.paid&&b.date&&b.date<=cutoff).map(b=>({title:b.title,meta:`Pago ${money(b.amount)} · ${taskDateLabel(b.date)}`,page:'personal',urgent:b.date<today()}));
  const reminders=state.reminders.filter(r=>r.date>=today()&&r.date<=cutoff).map(r=>({title:r.title,meta:`${r.kind} · ${taskDateLabel(r.date)}`,page:'personal',urgent:r.date===today()}));
  return [...tasks,...bills,...reminders].sort((a,b)=>Number(b.urgent)-Number(a.urgent)).slice(0,12);
}
function openNotifications(){
  const items=notificationItems();
  modalRoot.innerHTML=`<div class="modal-backdrop notification-backdrop" data-action="close-modal"><section class="modal notifications-panel" role="dialog" aria-modal="true" aria-labelledby="notifications-title"><div class="modal-head"><div><div class="heading-kicker">Tu panel / Avisos</div><h2 id="notifications-title">Lo que requiere atención</h2></div><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><div class="notification-list">${items.length?items.map(item=>`<button class="notification-row ${item.urgent?'urgent':''}" data-page="${item.page}"><span class="notification-mark">${icon(item.urgent?'bell':'calendar')}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.meta)}</small></span><span class="notification-arrow">›</span></button>`).join(''):'<div class="empty-state"><strong>Todo tranquilo</strong>No hay tareas ni fechas próximas en los siguientes 7 días.</div>'}</div><button class="btn secondary full" data-page="calendar">Abrir calendario</button></section></div>`;
  updateIcons();
}
function updateNotificationCount(){const node=$('#notification-count');if(!node)return;const count=notificationItems().length;node.textContent=count>9?'9+':String(count);node.classList.toggle('has-count',count>0);}
function taskCard(task,compact=false){
  const subject=subjectById(task.subjectId), priority=task.priority==='Alta'?'red':task.priority==='Media'?'':'teal';
  return `<div class="task-row ${task.done?'done':''}"><button class="task-check ${task.done?'checked':''}" data-action="toggle-task" data-id="${task.id}" aria-label="${task.done?'Marcar pendiente':'Marcar hecha'}"></button><div class="grow"><div class="task-title">${escapeHtml(task.title)}</div><div class="record-meta">${escapeHtml(subject?.name||'Personal')} · ${escapeHtml(taskDateLabel(task.date))}${task.details&&!compact?` · ${escapeHtml(task.details)}`:''}</div></div>${chip(escapeHtml(task.priority||'Media'),priority)}<button class="icon-action" data-action="edit" data-type="task" data-id="${task.id}" aria-label="Editar tarea">✎</button><button class="icon-action" data-action="delete" data-type="task" data-id="${task.id}" aria-label="Borrar tarea">×</button></div>`;
}
function progressBar(value,max,color=''){return `<div class="progress ${color}"><span style="width:${Math.max(0,Math.min(100,max?value/max*100:0))}%"></span></div>`;}
function classListFor(date){return state.classes.filter(item=>Number(item.day)===date.getDay()).sort((a,b)=>a.start.localeCompare(b.start));}
function classCard(item){const subject=subjectById(item.subjectId);return `<div class="schedule-item"><div class="schedule-time">${escapeHtml(item.start)}<br><span>${escapeHtml(item.end)}</span></div><div class="schedule-body" style="border-color:${subject?.color||'var(--purple)'}"><strong>${escapeHtml(subject?.name||'Clase')}</strong><small>${escapeHtml(item.room||subject?.room||'Aula por confirmar')}</small></div></div>`;}
function upcomingClass(){
  const now=new Date(), clock=now.toTimeString().slice(0,5), day=now.getDay();
  return state.classes.map(item=>{let offset=(Number(item.day)-day+7)%7;if(offset===0&&item.start<=clock)offset=7;const date=shiftDate(now,offset);return {item,date};}).sort((a,b)=>dateKey(a.date).localeCompare(dateKey(b.date))||a.item.start.localeCompare(b.item.start))[0]||null;
}

function homePage(){
  const name=escapeHtml(state.settings.name||'Estudiante'), date=new Date(), pending=state.tasks.filter(t=>!t.done&&t.date===today()), done=state.tasks.filter(t=>t.done&&t.date===today()), allToday=pending.length+done.length, next=state.tasks.filter(t=>!t.done).sort(byDate)[0];
  const nextClass=upcomingClass();
  const monthTx=state.transactions.filter(t=>sameMonth(fromKey(t.date),date)), spent=monthTx.filter(t=>t.type==='expense').reduce((s,t)=>s+Number(t.amount),0), income=monthTx.filter(t=>t.type==='income').reduce((s,t)=>s+Number(t.amount),0), balance=income-spent;
  const dailyBars=Array.from({length:7},(_,i)=>{const day=shiftDate(date,-6+i),amt=state.transactions.filter(t=>t.type==='expense'&&t.date===dateKey(day)).reduce((s,t)=>s+Number(t.amount),0);return {day,amt};});const max=Math.max(1,...dailyBars.map(b=>b.amt));
  return `<div class="welcome-row"><span class="avatar">${name[0].toUpperCase()}</span><div class="grow"><div class="heading-kicker">Tu resumen <span class="crumb-separator">/</span> Hoy</div><h1>Buenas ${date.getHours()<12?'días':date.getHours()<19?'tardes':'noches'}, ${name}</h1><p>${new Intl.DateTimeFormat('es',{weekday:'long',day:'numeric',month:'long'}).format(date)}</p></div><button class="notice" data-page="calendar" aria-label="Abrir calendario" title="Calendario">${icon('calendar')}</button></div>
  <label class="search-box"><span>${icon('search')}</span><input id="home-search" placeholder="Busca una tarea, nota o movimiento…" value="${escapeHtml(globalSearch)}"><button class="icon-action" data-action="search">Buscar</button></label>
  <div class="card card-accent hero-progress"><div class="donut" style="--pct:${allToday?done.length/allToday*100:0}"><strong>${done.length}/${allToday||0}</strong></div><div><div class="eyebrow">Tu día</div><h2>${allToday?`Vas ${done.length} de ${allToday} tareas`:'Tu día está por empezar'}</h2><p>${next?`Siguiente: ${escapeHtml(next.title)}`:'Agrega una tarea para comenzar'}</p><button class="btn" data-page="tasks">Ver mis tareas</button></div></div>
  <div class="quick-actions"><button class="quick-action" data-modal="task"><span class="quick-icon">${icon('tasks')}</span>Tarea</button><button class="quick-action" data-modal="transaction"><span class="quick-icon">${icon('wallet')}</span>Movimiento</button><button class="quick-action" data-modal="note"><span class="quick-icon">${icon('notes')}</span>Apunte</button><button class="quick-action" data-page="pomodoro"><span class="quick-icon">${icon('timer')}</span>Enfocarme</button></div>
  <div class="section">${section('Tu próxima clase',`<button class="link-button" data-page="schedule">Abrir horario →</button>`)}${nextClass?`<div class="card class-card"><div class="time-box">${escapeHtml(nextClass.item.start)}<small>${escapeHtml(nextClass.item.end)}</small></div><div class="grow"><strong>${escapeHtml(subjectName(nextClass.item.subjectId))}</strong><div class="record-meta">${escapeHtml(nextClass.item.room||subjectById(nextClass.item.subjectId)?.room||'Salón por confirmar')} · ${dateKey(nextClass.date)===today()?'Hoy':dateKey(nextClass.date)===dateKey(shiftDate(new Date(),1))?'Mañana':dayName(nextClass.date,{weekday:'long'})}</div></div>${chip('Clase')}</div>`:`<div class="card empty-state">Agrega una clase a tu horario para verla aquí. ${button('Abrir horario','navigate-schedule','secondary','data-page="schedule"')}</div>`}</div>
  <div class="card home-finance-summary"><div class="home-finance-main"><div class="eyebrow">Dinero usado este mes</div><div class="stat-value">${money(spent)}</div><div class="record-meta">Entradas ${money(income)} <span class="summary-dot">·</span> Balance ${money(balance)}</div><small class="record-meta">Barras: gastos diarios de los últimos 7 días</small></div><div class="mini-bars" role="img" aria-label="Gastos diarios de los últimos siete días">${dailyBars.map(b=>`<i title="${escapeHtml(dayName(b.day,{weekday:'short'}))}: ${money(b.amt)}" style="height:${b.amt?Math.max(8,b.amt/max*100):0}%"></i>`).join('')}</div><button class="link-button" data-page="expenses">Abrir finanzas →</button></div>
  <div class="section">${section('Tareas de hoy',`<button class="link-button" data-page="tasks">Ver todas →</button>`)}<div class="card">${pending.length?pending.slice(0,3).map(t=>taskCard(t,true)).join(''):`<div class="empty-state"><strong>¡Todo al día!</strong>No hay tareas pendientes para hoy.</div>`}</div></div>
  <div class="section">${section('Universidad',`<button class="link-button" data-page="study">Abrir espacio →</button>`)}<div class="card home-academic-strip"><div class="more-icon">${icon('school')}</div><div class="grow"><strong>${state.subjects.length} materias guardadas</strong><div class="record-meta">Horario, salones, apuntes y calificaciones en un mismo sitio.</div></div><button class="btn secondary small" data-page="schedule">Horario</button></div></div>`;
}

function tasksPage(){
  const filters=[['today','Hoy'],['pending','Pendientes'],['done','Hechas'],['week','Esta semana']];
  let tasks=[...state.tasks].sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));
  if(taskFilter==='today')tasks=tasks.filter(t=>t.date===today());if(taskFilter==='pending')tasks=tasks.filter(t=>!t.done);if(taskFilter==='done')tasks=tasks.filter(t=>t.done);if(taskFilter==='week'){const end=dateKey(shiftDate(new Date(),7));tasks=tasks.filter(t=>t.date>=today()&&t.date<=end);}
  const groups={};for(const task of tasks){const key=task.date||'Sin fecha';(groups[key]||=[]).push(task);}
  return `${pageHeading('Tareas y clases','Organiza entregas, pendientes y tu horario.',`<button class="btn secondary" data-page="calendar">▦ Calendario</button><button class="btn" data-modal="task">＋ Nueva tarea</button>`)}
  <div class="filter-row">${filters.map(([k,l])=>`<button class="filter-pill ${taskFilter===k?'active':''}" data-filter="${k}">${l}</button>`).join('')}<button class="filter-pill" data-page="schedule">Horario semanal →</button></div>
  <div class="section">${Object.keys(groups).length?Object.entries(groups).map(([date,items])=>`<section class="section"><div class="section-head"><h2>${date==='Sin fecha'?date:date===today()?'Hoy · '+dayName(fromKey(date),{day:'numeric',month:'long'}):dayName(fromKey(date),{weekday:'long',day:'numeric',month:'long'})}</h2><span class="muted tiny">${items.length} tareas</span></div><div class="card">${items.map(t=>taskCard(t)).join('')}</div></section>`).join(''):`<div class="card empty-state"><strong>No hay tareas en este filtro</strong>Agrega una tarea nueva para verla aquí.</div>`}</div>
  <div class="section">${section('Clases de hoy',`<button class="link-button" data-page="schedule">Editar horario →</button>`)}<div class="card stack">${classListFor(new Date()).length?classListFor(new Date()).map(classCard).join(''):'<div class="empty-state">No hay clases programadas para hoy.</div>'}<button class="btn secondary" data-modal="class">＋ Agregar clase</button></div></div>`;
}

function moneyPage(){
  const monthStart=financeMonth, prevStart=new Date(monthStart.getFullYear(),monthStart.getMonth()-1,1,12), inMonth=(date,start)=>sameMonth(fromKey(date),start);
  const records=state.transactions.filter(t=>inMonth(t.date,monthStart)), previous=state.transactions.filter(t=>inMonth(t.date,prevStart));
  const sum=(list,type)=>list.filter(t=>t.type===type).reduce((n,t)=>n+Number(t.amount||0),0), income=sum(records,'income'), expenses=sum(records,'expense'), balance=income-expenses, prevSpent=sum(previous,'expense');
  const categories=expenseCategories, catTotal=(list,c)=>list.filter(t=>t.type==='expense'&&(t.category===c||(c==='Otros'&&!expenseCategories.includes(t.category)))).reduce((n,t)=>n+Number(t.amount||0),0);
  const chartMonths=Array.from({length:6},(_,i)=>new Date(monthStart.getFullYear(),monthStart.getMonth()-5+i,1,12));
  const monthly=chartMonths.map(d=>{const monthRecords=state.transactions.filter(t=>inMonth(t.date,d));return {date:d,expense:sum(monthRecords,'expense'),income:sum(monthRecords,'income')};}), peak=Math.max(1,...monthly.flatMap(x=>[x.expense,x.income]));
  const recordsSorted=[...records].sort((a,b)=>b.date.localeCompare(a.date));
  const tx=recordsSorted.filter(t=>transactionFilter==='all'||t.type===transactionFilter);
  const comparison=prevSpent?Math.round((expenses-prevSpent)/prevSpent*100):null;
  const tabs=[['summary','Resumen'],['compare','Comparar'],['transactions','Movimientos']];
  let content='';
  if(financeTab==='summary') content=`<div class="grid two section"><article class="card chart-card">${section('Ingresos y gastos · últimos 6 meses','')}<div class="monthly-chart" role="img" aria-label="Gráfica de ingresos y gastos de los últimos seis meses">${monthly.map(x=>`<div class="month-bar"><div class="month-bar-pair"><i title="Ingresos · ${escapeHtml(monthName(x.date))}: ${money(x.income)}" class="income" style="height:${x.income?Math.max(5,x.income/peak*100):0}%"></i><i title="Gastos · ${escapeHtml(monthName(x.date))}: ${money(x.expense)}" class="expense" style="height:${x.expense?Math.max(5,x.expense/peak*100):0}%"></i></div><small>${new Intl.DateTimeFormat('es',{month:'short'}).format(x.date)}</small></div>`).join('')}</div><div class="legend"><span><i class="teal"></i>Ingresos</span><span><i style="background:var(--purple)"></i>Gastos</span></div>${monthly.some(x=>x.expense||x.income)?'<small class="record-meta">Las barras cambian al añadir, editar o borrar movimientos.</small>':'<p class="record-meta">Aún no hay movimientos en estos meses. Registra ingresos o gastos para iniciar la gráfica.</p>'}</article><article class="card">${section('En qué se va','')}<div class="stack">${categories.map((c,i)=>{const amount=catTotal(records,c),limit=Number(state.budgets[c]||0),symbols=['meal','bus','school','sparkle','heart','wallet','grid'];return `<div><div class="row between"><span class="category-label"><i class="category-symbol" data-symbol="${symbols[i]}"></i>${c}</span><strong>${money(amount)}</strong></div>${progressBar(amount,limit||Math.max(expenses,1),i%2?'purple':'')}<small class="muted">${expenses?Math.round(amount/expenses*100):0}% del gasto${limit?` · límite ${money(limit)}`:''}</small></div>`}).join('')}</div>${expenses?'':'<p class="record-meta">El desglose se actualizará cuando registres gastos.</p>'}</article></div><article class="card">${section('Presupuesto del mes',`<button class="link-button" data-action="edit-budget">Ajustar →</button>`)}<div class="row between"><strong>${money(expenses)} de ${money(state.settings.monthlyBudget)}</strong><span class="muted">${state.settings.monthlyBudget?Math.round(expenses/state.settings.monthlyBudget*100):0}%</span></div>${progressBar(expenses,state.settings.monthlyBudget,'purple')}<p class="record-meta">${state.settings.monthlyBudget?`Te quedan ${money(Math.max(0,state.settings.monthlyBudget-expenses))} de tu límite mensual.`:'Define un límite mensual para llevar mejor el control.'}</p></article>`;
  if(financeTab==='compare') content=`<div class="card card-accent compare-card"><div class="eyebrow">Gasto frente al mes anterior</div><div class="compare-value">${comparison===null?'Sin datos del mes anterior':`${comparison>0?'+':''}${comparison}%`}</div><p>${comparison===null?'Registra movimientos en ambos meses para comparar.':comparison>0?'Gastaste más que en el mes anterior.':comparison<0?'Gastaste menos que en el mes anterior.':'Tu gasto se mantuvo igual.'}</p><div class="compare-columns"><div><small>${monthName(prevStart)}</small><strong>${money(prevSpent)}</strong>${progressBar(prevSpent,Math.max(prevSpent,expenses,1))}</div><div><small>${monthName(monthStart)}</small><strong>${money(expenses)}</strong>${progressBar(expenses,Math.max(prevSpent,expenses,1),'purple')}</div></div></div><div class="section">${section('Comparación por categoría','')}<div class="card stack">${categories.map(c=>{const before=catTotal(previous,c),now=catTotal(records,c),diff=now-before;return `<div class="compare-row"><div class="grow"><strong>${c}</strong><div class="record-meta">Anterior ${money(before)} · Actual ${money(now)}</div>${progressBar(now,Math.max(before,now,1))}</div><span class="chip ${diff>0?'red':'teal'}">${diff>0?'+':''}${money(diff)}</span></div>`}).join('')}</div></div>`;
  if(financeTab==='transactions') content=`<div class="filter-row">${[['all','Todos'],['expense','Gastos'],['income','Ingresos']].map(([v,l])=>`<button class="filter-pill ${transactionFilter===v?'active':''}" data-transaction-filter="${v}">${l}</button>`).join('')}</div><div class="transaction-table" role="table" aria-label="Movimientos financieros"><div class="transaction-table-head" role="row"><span>Fecha</span><span>Movimiento</span><span>Tipo</span><span>Valor</span><span></span></div>${tx.length?tx.map(transactionRow).join(''):'<div class="empty-state"><strong>No hay movimientos en esta vista</strong>Registra ingresos o gastos y aparecerán aquí.</div>'}</div>`;
  return `${pageHeading('Finanzas','Un vistazo claro a lo que entra y sale.',`<button class="btn secondary" data-action="edit-budget">Presupuesto</button><button class="btn" data-modal="transaction">＋ Añadir movimiento</button>`)}<div class="month-switch"><button class="icon-action" data-action="finance-prev" aria-label="Mes anterior">‹</button><strong>${monthName(monthStart)}</strong><button class="icon-action" data-action="finance-next" aria-label="Mes siguiente">›</button><button class="link-button" data-action="finance-current">Este mes</button></div><div class="grid three finance-stats"><div class="card stat-card"><div class="eyebrow">Balance neto</div><div class="stat-value">${money(balance)}</div><div class="record-meta">Ingresos − gastos</div></div><div class="card stat-card"><div class="eyebrow">Ingresos</div><div class="stat-value positive">${money(income)}</div><div class="record-meta">${records.filter(t=>t.type==='income').length} registros</div></div><div class="card stat-card"><div class="eyebrow">Gastos</div><div class="stat-value negative">${money(expenses)}</div><div class="record-meta">${comparison===null?'Comparación pendiente':`${comparison>0?'+':''}${comparison}% vs mes anterior`}</div></div></div><div class="tabs finance-tabs">${tabs.map(([id,label])=>`<button class="${financeTab===id?'active':''}" data-finance-tab="${id}">${label}</button>`).join('')}</div>${content}`;
}
function transactionRow(item){const positive=item.type==='income',date=fromKey(item.date),symbol=({Comida:'sparkle',Transporte:'calendar',Estudio:'school',Ocio:'heart',Salud:'heart',Ingreso:'wallet'})[item.category]||'wallet';return `<div class="transaction-row" role="row"><div class="tx-date"><strong>${new Intl.DateTimeFormat('es',{day:'2-digit',month:'short'}).format(date)}</strong><small>${new Intl.DateTimeFormat('es',{weekday:'short'}).format(date)}</small></div><div class="tx-description"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.category)}</small></div><div class="tx-kind ${positive?'income':'expense'}"><span data-symbol="${symbol}"></span>${positive?'Ingreso':'Gasto'}</div><strong class="tx-amount ${positive?'income':'expense'}">${positive?'+':'−'} ${money(item.amount)}</strong><div class="tx-actions"><button class="icon-action" data-action="edit" data-type="transaction" data-id="${item.id}" aria-label="Editar movimiento">✎</button><button class="icon-action" data-action="delete" data-type="transaction" data-id="${item.id}" aria-label="Borrar movimiento">×</button></div></div>`;}

function notesPage(){
  const notes=[...state.notes].filter(n=>(!noteSubjectFilter||n.subjectId===noteSubjectFilter)&&`${n.title} ${n.text} ${subjectName(n.subjectId)}`.toLowerCase().includes(noteQuery.toLowerCase())).sort((a,b)=>Number(b.favorite)-Number(a.favorite)||String(b.updated).localeCompare(String(a.updated)));
  const folders=state.subjects.map(s=>({subject:s,count:state.notes.filter(n=>n.subjectId===s.id).length}));
  return `${pageHeading('Notas','Apuntes ordenados por materia.','<button class="btn" data-modal="note">＋ Nueva nota</button>')}<label class="search-box"><span>⌕</span><input id="note-search" placeholder="Buscar en títulos y apuntes…" value="${escapeHtml(noteQuery)}"><span class="tiny muted">${notes.length}</span></label>
  ${section('Carpetas por materia',`<button class="link-button" data-page="subjects">Administrar materias →</button>`)}<div class="grid two">${folders.map(({subject,count})=>`<button class="note-folder" data-action="filter-subject-notes" data-id="${subject.id}" style="text-align:left;color:var(--text);border:0"><span>▤</span><strong>${escapeHtml(subject.name)}</strong><small class="muted">${count} apuntes</small></button>`).join('')}</div>
  <div class="section">${section('Tus apuntes',`<button class="link-button" data-action="clear-note-filter">Ver todos</button>`)}<div class="stack">${notes.length?notes.map(n=>`<article class="note-preview"><div class="row between"><button class="text-button" data-action="edit" data-type="note" data-id="${n.id}">${escapeHtml(n.title)}</button><div class="row"><button class="icon-action" data-action="toggle-favorite" data-id="${n.id}">${n.favorite?'★':'☆'}</button><button class="icon-action" data-action="edit" data-type="note" data-id="${n.id}">Editar</button><button class="icon-action" data-action="delete" data-type="note" data-id="${n.id}">Borrar</button></div></div><div class="record-meta">${escapeHtml(subjectName(n.subjectId))} · editada ${taskDateLabel(n.updated)}</div><p>${escapeHtml(n.text)}</p></article>`).join(''):'<div class="card empty-state"><strong>No encontramos apuntes</strong>Prueba otra búsqueda o crea una nueva nota.</div>'}</div></div>`;
}

function subjectTile(subject){const average=subjectAverage(subject);return `<button class="subject-tile" data-action="open-subject" data-id="${subject.id}" style="text-align:left;color:var(--text)"><div class="row between"><h3>${escapeHtml(subject.name)}</h3>${chip(average===null?'Sin notas':`${average.toLocaleString('es-CO',{maximumFractionDigits:2})} / 5`,'teal')}</div><p>${escapeHtml(subject.room||'Aula por definir')} · ${Number(subject.credits||0)||'—'} créditos · ${state.notes.filter(n=>n.subjectId===subject.id).length} apuntes</p></button>`;}
function studyPage(){
  const pending=state.tasks.filter(t=>!t.done).length, upcoming=upcomingClass();
  const average=semesterAverage();
  const modules=[['subjects','Materias','Docentes, salones y datos del curso',`${state.subjects.length} activas`,'school'],['schedule','Horario','Consulta tus clases por día',`${state.classes.length} bloques`,'calendar'],['grades','Calificaciones','Notas por corte y promedio',average===null?'Sin notas':`${average.toLocaleString('es-CO',{maximumFractionDigits:1})} / 5`,'habits'],['notes','Apuntes','Notas separadas por asignatura',`${state.notes.length} guardados`,'notes'],['tasks','Entregas','Parciales, trabajos y pendientes',`${pending} pendientes`,'tasks'],['calendar','Calendario académico','Fechas, eventos y tareas','Ver agenda','event']];
  const classDate=upcoming?dateKey(upcoming.date):'', classLabel=!upcoming?'Sin clases registradas':classDate===today()?'Hoy':classDate===dateKey(shiftDate(new Date(),1))?'Mañana':dayName(upcoming.date,{weekday:'long',day:'numeric',month:'short'});
 return `${pageHeading('Universidad','Tu semestre organizado en secciones claras.',`<button class="btn secondary" data-page="subjects">Mis materias</button><button class="btn" data-modal="subject">＋ Agregar materia</button>`)}
  <div class="academic-overview"><div><span class="eyebrow">Promedio de referencia</span><strong>${average===null?'—':average.toLocaleString('es-CO',{maximumFractionDigits:2})}<small>${average===null?'':' / 5'}</small></strong><span>${average===null?'Registra calificaciones para calcularlo':escapeHtml(semesterAverageLabel())}</span></div><div><span class="eyebrow">Tareas académicas</span><strong>${pending}<small> pendientes</small></strong><button class="text-link" data-page="tasks">Ver entregas →</button></div><a class="sia-shortcut" href="https://siamovil.ufpso.edu.co/" target="_blank" rel="noreferrer"><span class="sia-mark">SIA</span><span><strong>Portal UFPSO</strong><small>Ver información oficial ↗</small></span></a></div>
  <div class="section academic-section">${section('¿Qué necesitas consultar?','', 'Entra directo al módulo que vas a usar.') }<div class="academic-module-list">${modules.map(([page,title,sub,stat,symbol],i)=>`<button class="academic-module module-tone-${i%6}" data-page="${page}"><span class="module-icon" data-symbol="${symbol}"></span><span class="module-copy"><strong>${title}</strong><small>${sub}</small></span><span class="module-stat">${stat}</span><span class="module-arrow">→</span></button>`).join('')}</div></div>
  <div class="upcoming-class-panel"><div class="upcoming-class-label"><span class="live-dot"></span>PRÓXIMA CLASE <small>${classLabel}</small></div>${upcoming?`<div class="row class-card"><div class="time-box">${escapeHtml(upcoming.item.start)}<small>${escapeHtml(upcoming.item.end)}</small></div><div class="grow"><strong>${escapeHtml(subjectName(upcoming.item.subjectId))}</strong><div class="record-meta">${escapeHtml(upcoming.item.room||subjectById(upcoming.item.subjectId)?.room||'Salón por confirmar')}</div></div></div>`:'<p class="record-meta">Añade una clase en Horario para que aparezca aquí.</p>'}</div>`;
}

function subjectsPage(){
 return `${pageHeading('Materias','Consulta tus cursos, docentes y salones.',`<button class="btn secondary" data-page="schedule">Ver horario</button><button class="btn secondary" data-page="grades">Ver calificaciones</button><button class="btn" data-modal="subject">＋ Agregar materia</button>`)}<div class="table-caption"><strong>${state.subjects.length} materias</strong><span>Selecciona una acción al final de cada fila.</span></div><div class="subject-table"><div class="subject-table-head"><span>Asignatura</span><span>Docente</span><span>Salón</span><span>Promedio</span><span>Acciones</span></div>${state.subjects.map(s=>{const average=subjectAverage(s);return `<div class="subject-table-row"><div class="subject-name-cell"><i style="--subject:${escapeHtml(s.color||'var(--purple)')}"></i><span><strong>${escapeHtml(s.name)}</strong><small>${Number(s.credits||0)||'—'} créditos · ${state.tasks.filter(t=>t.subjectId===s.id&&!t.done).length} entregas pendientes · ${state.notes.filter(n=>n.subjectId===s.id).length} apuntes</small></span></div><span class="subject-cell" data-label="Docente">${escapeHtml(s.teacher||'Por añadir')}</span><span class="subject-cell" data-label="Salón">${escapeHtml(s.room||'Por añadir')}</span><strong class="subject-average">${average===null?'Sin notas o incompleta':`${average.toLocaleString('es-CO',{maximumFractionDigits:2})} / 5`}</strong><div class="subject-actions"><button class="icon-action" data-action="edit" data-type="subject" data-id="${s.id}" aria-label="Editar materia">Editar</button><button class="icon-action" data-action="delete" data-type="subject" data-id="${s.id}" aria-label="Borrar materia">×</button></div></div>`}).join('')||'<div class="empty-state">Aún no tienes materias. Agrega la primera para conectar horario, notas y entregas.</div>'}</div><p class="record-meta">Organizador personal. Para datos oficiales, abre el portal de tu institución desde la portada universitaria.</p>`;
}

function gradesPage(){
 const average=semesterAverage();
 const courseCards=state.subjects.map(subject=>{
  const entries=state.grades.filter(grade=>grade.subjectId===subject.id);
  const stageLabels={previa1:'Previa 1',previa2:'Previa 2',previa3:'Previa 3',final:'Examen final',project:'Sustentación final',custom:'Personalizada'};
  const rows=entries.map(entry=>`<tr><td>${escapeHtml(entry.name)}<small class="record-meta">${stageLabels[entry.stage]||'Evaluación'}</small></td><td class="grade-badge">${Number(entry.grade).toLocaleString('es-CO')} / 5</td><td>${subject.evaluationMode==='ufpso'?(entry.stage==='final'?'30%':`${(70/3).toLocaleString('es-CO',{maximumFractionDigits:2})}%`):subject.evaluationMode==='project'?'100%':`${Number(entry.weight||0)}%`}</td><td><button class="icon-action" data-action="edit" data-type="grade" data-id="${entry.id}" aria-label="Editar evaluación">Editar</button><button class="icon-action" data-action="delete" data-type="grade" data-id="${entry.id}" aria-label="Eliminar nota">×</button></td></tr>`).join('');
  const gradeContent=entries.length
   ? `<div class="grade-table-wrap"><table class="grade-table"><thead><tr><th>Evaluación</th><th>Nota</th><th>Peso</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
   : '<div class="grade-empty">Sin cortes registrados <span>Usa “Evaluación” para empezar.</span></div>';
  const averageForSubject=subjectAverage(subject),weightTotal=entries.reduce((sum,entry)=>sum+Number(entry.weight||0),0),previaCount=new Set(entries.filter(entry=>/^previa[123]$/.test(entry.stage||'')).map(entry=>entry.stage)).size,creditText=Number(subject.credits||0)?`${subject.credits} créditos`:'Créditos sin registrar';
  const averageLabel=averageForSubject===null?(subject.evaluationMode==='ufpso'&&entries.length?`Faltan ${Math.max(0,3-previaCount)} previas${previaCount===3?' y el examen final':' para calcular la definitiva'}`:subject.evaluationMode==='project'&&entries.length?'Registra la sustentación final':'Sin notas'):`${averageForSubject.toLocaleString('es-CO',{maximumFractionDigits:2})} / 5`;
  return `<section class="grade-course"><header><div><span class="eyebrow">${escapeHtml(creditText)}</span><h2>${escapeHtml(subject.name)}</h2></div><div class="grade-course-average"><span>Definitiva estimada</span><strong>${averageLabel}</strong></div><button class="btn small secondary" data-modal="grade" data-id="${subject.id}">＋ Evaluación</button></header>${gradeContent}${entries.length&&subject.evaluationMode==='custom'?`<p class="record-meta">Pesos registrados: ${weightTotal}% · La app normaliza el promedio con las notas ingresadas.</p>`:subject.evaluationMode==='ufpso'?'<p class="record-meta">UFPSO: tres previas de igual valor forman el 70%; el examen final vale 30%. Confirma el esquema aplicable a cada asignatura con el docente.</p>':''}</section>`;
 }).join('')||'<div class="empty-state">Agrega una materia para poder registrar calificaciones.</div>';
 const heading=pageHeading('Calificaciones','Lleva tus notas y estima las definitivas del semestre.','<button class="btn secondary" data-page="subjects">Materias y créditos</button>');
 return `${heading}<div class="grade-overview"><div><span class="eyebrow">${escapeHtml(semesterAverageLabel())}</span><strong>${average===null?'—':average.toLocaleString('es-CO',{maximumFractionDigits:2})}<small>${average===null?'':' / 5'}</small></strong></div><div><span class="eyebrow">Notas registradas</span><strong>${state.grades.length}</strong></div></div><div class="grading-note"><span data-symbol="sparkle"></span><p>La escala UFPSO es de 0,0 a 5,0 y se aprueba desde 3,0. Para materias teóricas, el cálculo de referencia usa 70% nota previa y 30% examen final. El promedio ponderado usa los créditos académicos cuando están completos; si falta alguno, se muestra un promedio simple de referencia. Confirma el esquema de evaluación con cada docente y verifica la definitiva en el SIA.</p></div><div class="grade-course-list">${courseCards}</div>`;
}
function schedulePage(){
 const day=new Date().getDay(), chosen=Number(scheduleDay??day), classes=state.classes.filter(c=>Number(c.day)===chosen).sort((a,b)=>a.start.localeCompare(b.start));
 return `${pageHeading('Horario de clases','Consulta tus clases y mantén aulas y horas al día.',`<button class="btn" data-modal="class">＋ Agregar clase</button>`)}<div class="filter-row">${[['Lun',1],['Mar',2],['Mié',3],['Jue',4],['Vie',5],['Sáb',6],['Dom',0]].map(([label,n])=>`<button class="filter-pill ${chosen===n?'active':''}" data-schedule-day="${n}">${label} ${n===day?'· Hoy':''}</button>`).join('')}</div>
 <div class="section">${section(`${['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][chosen]}`,`<button class="link-button" data-action="toggle-week-view">Ver calendario</button>`)}<div class="card stack">${classes.map(c=>`${classCard(c)}<div class="row" style="justify-content:flex-end;margin-top:-5px"><button class="icon-action" data-action="edit" data-type="class" data-id="${c.id}">Editar</button><button class="icon-action" data-action="delete" data-type="class" data-id="${c.id}">Borrar</button></div>`).join('')||'<div class="empty-state"><strong>Día libre</strong>No hay clases programadas para este día.</div>'}</div></div>
 <div class="section">${section('Materias del horario',`<button class="link-button" data-page="subjects">Administrar materias →</button>`)}<div class="subject-grid">${[...new Set(state.classes.map(c=>c.subjectId))].map(subjectById).filter(Boolean).map(subjectTile).join('')}</div></div>`;
}
let scheduleDay;

function dayEvents(key){
  const date=fromKey(key), tasks=state.tasks.filter(task=>task.date===key&&!task.done).map(task=>({type:'task',time:'',title:task.title,meta:subjectName(task.subjectId),id:task.id}));
  const classes=classListFor(date).map(item=>({type:'class',time:item.start,title:subjectName(item.subjectId),meta:item.room,id:item.id}));
  const reminders=state.reminders.filter(item=>item.date===key).map(item=>({type:item.kind==='Festivo'?'holiday':'reminder',time:'',title:item.title,meta:item.kind,id:item.id}));
  return [...classes,...tasks,...reminders].sort((a,b)=>a.time.localeCompare(b.time));
}
function calendarPage(){
  const current=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1,12), year=calendarCursor.getFullYear();
  const monthButtons=`<div class="calendar-toolbar"><div class="row"><button class="icon-button" data-action="calendar-prev" aria-label="Anterior">‹</button><strong style="font-size:19px;text-transform:capitalize">${calendarMode==='year'?year:monthName(current)}</strong><button class="icon-button" data-action="calendar-next" aria-label="Siguiente">›</button></div><div class="tabs"><button class="${calendarMode==='month'?'active':''}" data-calendar-mode="month">Mes</button><button class="${calendarMode==='year'?'active':''}" data-calendar-mode="year">Año</button></div></div>`;
  let content='';
  if(calendarMode==='month'){
    const first=new Date(current.getFullYear(),current.getMonth(),1,12), mondayOffset=(first.getDay()+6)%7, start=shiftDate(first,-mondayOffset);
    const cells=Array.from({length:42},(_,i)=>shiftDate(start,i));
    content=`<div class="card"><div class="month-grid">${['L','M','X','J','V','S','D'].map(d=>`<div class="weekday">${d}</div>`).join('')}${cells.map(date=>{const key=dateKey(date),events=dayEvents(key),classes=events.some(e=>e.type==='class'),tasks=events.some(e=>e.type==='task'),dates=events.some(e=>e.type==='holiday'||e.type==='reminder');return `<button class="day-cell ${sameMonth(date,current)?'':'outside'} ${key===today()?'today':''} ${key===selectedDate?'selected':''}" data-calendar-select="${key}">${date.getDate()}<span class="day-dots">${tasks?'<i class="task"></i>':''}${classes?'<i></i>':''}${dates?'<i class="holiday"></i>':''}</span></button>`}).join('')}</div><div class="divider"></div><div class="legend"><span><i></i>Clases</span><span><i style="background:var(--purple)"></i>Tareas</span><span><i style="background:var(--red)"></i>Fechas y recordatorios</span></div></div>`;
  } else {
    const mNames=Array.from({length:12},(_,i)=>new Intl.DateTimeFormat('es',{month:'short'}).format(new Date(year,i,1)));
    content=`<div class="year-grid">${mNames.map((name,mi)=>{const first=new Date(year,mi,1,12),offset=(first.getDay()+6)%7,days=new Date(year,mi+1,0).getDate();return `<button class="year-month" data-calendar-month="${mi}"><strong>${name.toUpperCase()}</strong><div class="mini-days">${Array.from({length:42},(_,n)=>{const day=n-offset+1,valid=day>0&&day<=days,key=dateKey(new Date(year,mi,day,12)),events=valid?dayEvents(key):[],academic=events.some(item=>item.type==='class'||item.type==='task'),personal=events.some(item=>item.type==='holiday'||item.type==='reminder');return `<span class="${academic?'has-event':''} ${personal?'has-reminder':''}">${valid?day:''}</span>`}).join('')}</div></button>`}).join('')}</div><div class="legend" style="margin-top:12px"><span><i></i>Clases o tareas</span><span><i style="background:var(--red)"></i>Fechas y recordatorios</span></div>`;
  }
  const events=dayEvents(selectedDate);
  return `${pageHeading('Calendario',`Consulta tareas, clases y fechas importantes de ${year}.`,`<button class="btn" data-modal="reminder">＋ Evento</button>`)}${monthButtons}${content}
  ${section('Agenda del día',`<button class="link-button" data-action="calendar-today">Ir a hoy</button>`,new Intl.DateTimeFormat('es',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(fromKey(selectedDate)))}<div class="card stack">${events.length?events.map(e=>`<div class="record-card"><span class="chip ${e.type==='holiday'?'red':e.type==='class'?'teal':''}">${e.type==='class'?'Clase':e.type==='task'?'Tarea':escapeHtml(e.meta)}</span><div class="record-main"><div class="record-title">${escapeHtml(e.title)}</div><div class="record-meta">${escapeHtml(e.time?`${e.time} · `:'')}${escapeHtml(e.meta||'')}</div></div>${e.type==='task'?`<button class="task-check" data-action="toggle-task" data-id="${e.id}" aria-label="Completar tarea"></button>`:''}</div>`).join(''):'<div class="empty-state"><strong>Día sin eventos</strong>Agrega una tarea, clase o recordatorio para esta fecha.</div>'}<div class="row"><button class="btn secondary small" data-modal="task">＋ Tarea</button><button class="btn secondary small" data-modal="class">＋ Clase</button><button class="btn secondary small" data-modal="reminder">＋ Recordatorio</button></div></div>
  <p class="record-meta">Este calendario no importa festivos automáticamente. Agrégalos como eventos; el país elegido queda como referencia.</p>`;
}

function streakFor(habit){let streak=0,d=new Date();if((habit.logs?.[today()]||0)<habit.target)d=shiftDate(d,-1);for(let i=0;i<366;i++){const key=dateKey(d);if((habit.logs?.[key]||0)>=habit.target){streak++;d=shiftDate(d,-1);}else break;}return streak;}
function habitsPage(){
  const habits=state.habits.map(h=>{const value=Number(h.logs?.[today()]||0);return `<div class="card"><div class="row between"><div><strong>${escapeHtml(h.name)}</strong><div class="record-meta">${value} / ${h.target} ${escapeHtml(h.unit)} · racha ${streakFor(h)} días</div></div><div class="row"><button class="icon-button" data-action="habit-minus" data-id="${h.id}" aria-label="Reducir">−</button><button class="icon-button" data-action="habit-plus" data-id="${h.id}" aria-label="Aumentar">＋</button><button class="icon-action" data-action="edit" data-type="habit" data-id="${h.id}">✎</button><button class="icon-action" data-action="delete" data-type="habit" data-id="${h.id}">×</button></div></div>${progressBar(value,h.target)}</div>`;});
  const goals=state.goals.map(g=>`<div class="card"><div class="row between"><strong>${escapeHtml(g.name)}</strong><span class="muted tiny">${Math.round((g.current/(g.target||1))*100)}%</span></div><div class="record-meta">${g.unit==='$'?`${money(g.current)} de ${money(g.target)}`:`${g.current} de ${g.target} ${escapeHtml(g.unit)}`}</div>${progressBar(g.current,g.target,'purple')}<div class="row" style="justify-content:flex-end;margin-top:9px"><button class="btn secondary small" data-action="goal-minus" data-id="${g.id}">−</button><button class="btn secondary small" data-action="goal-plus" data-id="${g.id}">＋</button><button class="icon-action" data-action="edit" data-type="goal" data-id="${g.id}">Editar</button><button class="icon-action" data-action="delete" data-type="goal" data-id="${g.id}">Borrar</button></div></div>`);
  const week=Array.from({length:7},(_,i)=>{const d=shiftDate(new Date(),i-6),complete=state.habits.filter(h=>(h.logs?.[dateKey(d)]||0)>=h.target).length;return `<div style="text-align:center"><span class="habit-day ${state.habits.length&&complete===state.habits.length?'done':''}">${d.getDate()}</span><small class="muted tiny">${new Intl.DateTimeFormat('es',{weekday:'narrow'}).format(d)}</small></div>`;});
  return `${pageHeading('Hábitos y metas','Registra tus rutinas y avanza a tu ritmo.',`<button class="btn secondary" data-modal="goal">＋ Meta</button><button class="btn" data-modal="habit">＋ Hábito</button>`)}<div class="section">${section('Hábitos de hoy','', 'Pulsa + o − para actualizar el progreso.') }<div class="stack">${habits.join('')||'<div class="card empty-state">Agrega tu primer hábito.</div>'}</div></div>
  <div class="section">${section('Constancia esta semana','')}<div class="card row between">${week.join('')}</div></div><div class="section">${section('Metas del mes','')}<div class="stack">${goals.join('')||'<div class="card empty-state">Crea una meta para empezar.</div>'}</div></div>`;
}

let timerInterval;
function timerRemaining(){const p=state.pomodoro;return p.running?Math.max(0,Math.ceil((p.endAt-Date.now())/1000)):Math.max(0,Number(p.remaining||0));}
function timerTick(){
  if(!state.pomodoro.running)return;
  const remaining=timerRemaining();
  if(remaining<=0){const wasFocus=state.pomodoro.phase==='focus';if(wasFocus)state.pomodoro.sessions.push({date:today(),minutes:25});state.pomodoro.phase=wasFocus?'break':'focus';state.pomodoro.remaining=wasFocus?5*60:25*60;state.pomodoro.running=false;state.pomodoro.endAt=0;save();if(currentPage==='pomodoro')render();showToast(wasFocus?'¡Bloque terminado! Tómate 5 minutos de descanso.':'Descanso terminado. Cuando quieras, empieza otro bloque.');return;}
  if(currentPage==='pomodoro'){const el=$('#timer-value');if(el)el.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;const ring=$('#timer-ring');if(ring){const total=state.pomodoro.phase==='focus'?1500:300;ring.style.setProperty('--timer-progress',`${(1-remaining/total)*100}%`);}}
}
function pomodoroPage(){
  const p=state.pomodoro,remaining=timerRemaining(),total=p.phase==='focus'?1500:300,minutes=Math.floor(remaining/60),seconds=remaining%60,selected=state.tasks.find(t=>t.id===p.taskId),pendingTasks=state.tasks.filter(t=>!t.done);
  const todaySessions=p.sessions.filter(s=>s.date===today()),mins=todaySessions.reduce((sum,s)=>sum+s.minutes,0),weekSessions=Array.from({length:7},(_,i)=>{const day=shiftDate(new Date(),i-6),minutes=p.sessions.filter(session=>session.date===dateKey(day)).reduce((sum,session)=>sum+Number(session.minutes||0),0);return {day,minutes};}),weekPeak=Math.max(25,...weekSessions.map(item=>item.minutes));
  return `${pageHeading('Pomodoro','Un bloque de enfoque a la vez.')}<div class="card card-accent timer-card"><div class="tabs" style="display:inline-flex"><button class="${p.phase==='focus'?'active':''}" data-action="timer-phase" data-phase="focus">Enfoque · 25 min</button><button class="${p.phase==='break'?'active':''}" data-action="timer-phase" data-phase="break">Descanso · 5 min</button></div><div class="timer-ring" id="timer-ring" style="--timer-progress:${(1-remaining/total)*100}%"><div class="timer-value" id="timer-value">${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}</div></div><p class="muted">${p.running?'Sesión en curso':p.phase==='focus'?'Listo para concentrarte':'Tómate un descanso'}</p><div class="row" style="justify-content:center">${button(p.running?'Pausar':'▶ Empezar',p.running?'timer-pause':'timer-start')}${button('Reiniciar','timer-reset','secondary')}</div></div>
  <div class="section">${section('Tarea de enfoque','','Opcional: elige qué pendiente vas a trabajar durante este bloque.')}<div class="card stack"><label class="field"><span class="muted">Tarea pendiente</span><select id="pomodoro-task"><option value="">Sin tarea vinculada</option>${pendingTasks.map(task=>`<option value="${task.id}" ${task.id===p.taskId?'selected':''}>${escapeHtml(task.title)} · ${escapeHtml(taskDateLabel(task.date))}</option>`).join('')}</select></label>${selected?`<div class="record-meta">${escapeHtml(subjectName(selected.subjectId))}${selected.date?` · vence ${escapeHtml(taskDateLabel(selected.date))}`:''}</div>`:'<span class="muted">El temporizador funciona también sin vincular una tarea.</span>'}</div></div>
  <div class="section">${section('Tu enfoque de hoy','')}<div class="grid two"><div class="card stat-card"><div class="eyebrow">Bloques completados</div><div class="stat-value">${todaySessions.length}</div></div><div class="card stat-card"><div class="eyebrow">Minutos concentrado</div><div class="stat-value">${mins}</div></div></div></div>
  <div class="card">${section('Enfoque esta semana','')}<div class="mini-bars" role="img" aria-label="Minutos de enfoque de los últimos siete días">${weekSessions.map(item=>`<i title="${dayName(item.day,{weekday:'short'})}: ${item.minutes} min" style="height:${item.minutes?Math.max(6,item.minutes/weekPeak*100):0}%"></i>`).join('')}</div><small class="record-meta">Cada barra muestra los minutos completados ese día.</small></div>`;
}

function personalPage(){
  return `${pageHeading('Vida diaria','Pagos, compras, deseos y fechas en un solo lugar.',`<button class="btn secondary" data-modal="bill">＋ Pago</button><button class="btn secondary" data-modal="reminder">＋ Fecha</button><button class="btn" data-modal="wish">＋ Deseo</button>`)}<div class="grid two section"><article class="card">${section('Pagos próximos',`<button class="link-button" data-modal="bill">Añadir →</button>`)}<div class="stack">${[...state.bills].sort(byDate).slice(0,5).map(b=>`<div class="row between"><button class="task-check ${b.paid?'checked':''}" data-action="toggle-bill" data-id="${b.id}" aria-label="${b.paid?'Marcar pendiente':'Marcar pagado'}"></button><div class="grow"><strong>${escapeHtml(b.title)}</strong><div class="record-meta">${taskDateLabel(b.date)} · ${money(b.amount)}</div></div><button class="icon-action" data-action="edit" data-type="bill" data-id="${b.id}">Editar</button><button class="icon-action" data-action="delete" data-type="bill" data-id="${b.id}">×</button></div>`).join('')||'<div class="empty-state">Agrega fechas de pagos o suscripciones para tenerlas presentes.</div>'}</div></article><article class="card">${section('Lista de compras',`<button class="link-button" data-modal="shopping">＋ Añadir</button>`)}<div class="stack">${state.shopping.map(s=>`<div class="row"><button class="task-check ${s.done?'checked':''}" data-action="toggle-shopping" data-id="${s.id}" aria-label="Marcar elemento"></button><div class="grow ${s.done?'muted':''}">${escapeHtml(s.name)}${s.quantity?` <small class="muted">· ${escapeHtml(s.quantity)}</small>`:''}</div><button class="icon-action" data-action="edit" data-type="shopping" data-id="${s.id}">Editar</button><button class="icon-action" data-action="delete" data-type="shopping" data-id="${s.id}">×</button></div>`).join('')||'<div class="empty-state">Anota aquí lo que debes comprar.</div>'}</div></article></div><div class="section">${section('Lista de deseos','')}<div class="stack">${state.wishes.map(w=>`<div class="card"><div class="row between"><div><strong>☆ ${escapeHtml(w.name)}</strong><div class="record-meta">Ahorrado ${money(w.saved)} de ${money(w.target)}</div></div><button class="icon-action" data-action="edit" data-type="wish" data-id="${w.id}">Editar</button></div>${progressBar(w.saved,w.target)}<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn secondary small" data-action="wish-add" data-id="${w.id}">＋ Añadir ahorro</button><button class="icon-action" data-action="delete" data-type="wish" data-id="${w.id}">Borrar</button></div></div>`).join('')||'<div class="card empty-state">Añade algo que quieras ahorrar.</div>'}</div></div>
  <div class="section">${section('Fechas importantes','')}<div class="stack">${[...state.reminders].sort(byDate).map(e=>`<div class="record-card"><span class="chip ${e.kind==='Festivo'?'red':''}">${escapeHtml(e.kind)}</span><div class="record-main"><div class="record-title">${escapeHtml(e.title)}</div><div class="record-meta">${new Intl.DateTimeFormat('es',{weekday:'short',day:'numeric',month:'long',year:'numeric'}).format(fromKey(e.date))} · ${escapeHtml(taskDateLabel(e.date))}</div></div><button class="icon-action" data-action="edit" data-type="reminder" data-id="${e.id}">Editar</button><button class="icon-action" data-action="delete" data-type="reminder" data-id="${e.id}">Borrar</button></div>`).join('')||'<div class="card empty-state">Añade cumpleaños, entregas o festivos.</div>'}</div></div>`;
}

function settingsPage(){
  const s=state.settings;
  return `${pageHeading('Ajustes','Tu panel y tus datos personales.')}<form id="settings-form" class="stack"><div class="card">${section('Perfil','')}<div class="field"><label for="settings-name">Tu nombre</label><input id="settings-name" name="name" value="${escapeHtml(s.name)}" maxlength="40" required></div></div>
  <div class="card">${section('Apariencia','')}<div class="field"><label for="settings-theme">Tema</label><select id="settings-theme" name="theme"><option value="dark" ${s.theme==='dark'?'selected':''}>Oscuro</option><option value="light" ${s.theme==='light'?'selected':''}>Claro</option></select></div></div>
  <div class="card">${section('Calendario y dinero','')}<div class="form-grid"><div class="field"><label for="settings-country">País de referencia (opcional)</label><select name="country" id="settings-country"><option value="">Elegir más adelante</option>${['Colombia','México','España','Argentina','Chile','Perú','Estados Unidos','Otro'].map(c=>`<option ${s.country===c?'selected':''}>${c}</option>`).join('')}</select><small class="muted">El calendario no carga festivos automáticamente; puedes agregarlos como fechas importantes.</small></div><div class="field"><label for="settings-currency">Moneda</label><select name="currency" id="settings-currency">${[['$','$ (símbolo)'],['COP','COP'],['MXN','MXN'],['EUR','EUR'],['ARS','ARS'],['CLP','CLP'],['PEN','PEN'],['USD','USD']].map(([v,l])=>`<option value="${v}" ${s.currency===v?'selected':''}>${l}</option>`).join('')}</select></div><div class="field full"><label for="settings-budget">Presupuesto mensual general (${escapeHtml(currency())})</label><input id="settings-budget" name="monthlyBudget" type="number" min="0" step="1" value="${Number(s.monthlyBudget||0)}"></div></div></div>
  <div class="card">${section('Tus datos','')}<p class="record-meta">El panel comienza vacío para que registres tus propios datos. Todo se guarda en este navegador y no se sincroniza con otros dispositivos. Exporta una copia para respaldarlos o moverlos.</p><div class="row"><button class="btn secondary" type="button" data-action="export-data">⇧ Exportar datos</button><label class="btn secondary" for="import-file">Importar copia</label><input class="hidden" id="import-file" type="file" accept="application/json"></div><details class="section"><summary>Instalar en el celular</summary><p class="record-meta">Abre esta página con HTTPS. En Android, usa el menú del navegador y elige “Instalar app” o “Añadir a pantalla principal”. En iPhone, abre Compartir en Safari y toca “Añadir a pantalla de inicio”.</p></details><div class="divider"></div><button class="btn danger" type="button" data-action="clear-data">Borrar todos mis datos</button></div><button class="btn full" type="submit">Guardar ajustes</button></form>`;
}

function morePage(){
 const items=[['study','Universidad','Materias y resumen','school'],['schedule','Horario de clases','Horas, salones y días','calendar'],['grades','Calificaciones','Notas y promedio','habits'],['notes','Apuntes','Notas por materia','notes'],['calendar','Calendario','Tareas y fechas importantes','event'],['habits','Hábitos y metas','Rachas y progreso','habits'],['pomodoro','Pomodoro','Enfoque y descansos','timer'],['personal','Vida diaria','Deseos y recordatorios','heart'],['settings','Ajustes','Tema y tus datos','settings']];
 return `${pageHeading('Más herramientas','Elige qué quieres organizar ahora.')}<div class="more-grid">${items.map(([page,title,sub,symbol])=>`<button class="more-tile" data-page="${page}"><span class="more-icon" data-symbol="${symbol}"></span><strong>${title}</strong><small>${sub}</small><span class="tile-cta">Abrir <span aria-hidden="true">→</span></span></button>`).join('')}</div><div class="section card card-accent"><div class="eyebrow">Tu día ahora</div><p>${state.tasks.filter(t=>!t.done&&t.date===today()).length} tareas por hacer · ${classListFor(new Date()).length} clases en tu horario · ${notificationItems().length} avisos próximos</p><small class="muted">Toca una herramienta para ir directo a sus acciones.</small></div>`;
}

function searchPage(){
 const query=globalSearch.trim().toLowerCase();if(!query)return `${pageHeading('Buscar','Busca en tareas, apuntes y movimientos.')}<label class="search-box"><span>⌕</span><input id="global-search-input" placeholder="Escribe para buscar…" value=""></label><div class="card empty-state">Escribe una palabra para buscar en tu panel.</div>`;
 const tasks=state.tasks.filter(x=>`${x.title} ${x.details} ${subjectName(x.subjectId)}`.toLowerCase().includes(query));const notes=state.notes.filter(x=>`${x.title} ${x.text} ${subjectName(x.subjectId)}`.toLowerCase().includes(query));const transactions=state.transactions.filter(x=>`${x.title} ${x.category}`.toLowerCase().includes(query));
 return `${pageHeading(`Resultados para “${escapeHtml(globalSearch)}”`,'Búsqueda en tus datos guardados.')}<label class="search-box"><span>⌕</span><input id="global-search-input" value="${escapeHtml(globalSearch)}"></label><div class="section">${section('Tareas','')}<div class="card stack">${tasks.map(t=>taskCard(t)).join('')||'<span class="muted">Sin coincidencias.</span>'}</div></div><div class="section">${section('Notas','')}<div class="card stack">${notes.map(n=>`<div><strong>${escapeHtml(n.title)}</strong><div class="record-meta">${escapeHtml(subjectName(n.subjectId))}</div></div>`).join('')||'<span class="muted">Sin coincidencias.</span>'}</div></div><div class="section">${section('Movimientos','')}<div class="card stack">${transactions.map(transactionRow).join('')||'<span class="muted">Sin coincidencias.</span>'}</div></div>`;
}

const collectionFor={task:'tasks',transaction:'transactions',note:'notes',subject:'subjects',grade:'grades',class:'classes',habit:'habits',goal:'goals',wish:'wishes',reminder:'reminders',bill:'bills',shopping:'shopping'};
function inputField(name,label,value='',type='text',required=false,full=false,extra=''){
  return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${required?'required':''} ${extra}></div>`;
}
function selectField(name,label,value,options,full=false){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><select id="field-${name}" name="${name}">${options.map(([v,l])=>`<option value="${escapeHtml(v)}" ${String(v)===String(value)?'selected':''}>${escapeHtml(l)}</option>`).join('')}</select></div>`;}
function textareaField(name,label,value='',full=true){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><textarea id="field-${name}" name="${name}">${escapeHtml(value)}</textarea></div>`;}
function modalFields(type,item={}){
  const subjectOptions=[['','Sin materia'],...state.subjects.map(s=>[s.id,s.name])];
  if(type==='task')return inputField('title','Nombre de la tarea',item.title||'','text',true,true)+inputField('date','Fecha límite',item.date||today(),'date',true)+selectField('subjectId','Materia',item.subjectId||'',subjectOptions)+selectField('priority','Prioridad',item.priority||'Media',[['Baja','Baja'],['Media','Media'],['Alta','Alta']])+textareaField('details','Notas (opcional)',item.details||'');
  if(type==='transaction'){const transactionType=item.type||'expense',categories=transactionType==='income'?incomeCategories:expenseCategories,selectedCategory=categories.includes(item.category)?item.category:categories[0];return inputField('title','Descripción',item.title||'','text',true,true)+inputField('amount','Valor',item.amount||'','number',true,false,'min="1" step="1"')+selectField('type','Tipo',transactionType,[['expense','Gasto'],['income','Ingreso']])+selectField('category','Categoría',selectedCategory,categories.map(category=>[category,category]))+inputField('date','Fecha',item.date||today(),'date',true);}
  if(type==='note')return inputField('title','Título',item.title||'','text',true,true)+selectField('subjectId','Carpeta / materia',item.subjectId||'',subjectOptions,true)+textareaField('text','Tu apunte',item.text||'');
  if(type==='subject')return inputField('name','Nombre de la materia',item.name||'','text',true,true)+inputField('credits','Créditos académicos',item.credits??'','number',false,false,'min="0" max="20" step="1"')+selectField('evaluationMode','Tipo de evaluación',item.evaluationMode||'ufpso',[['ufpso','Teórica o teórico-práctica · UFPSO 70/30'],['project','Proyecto · sustentación final'],['custom','Personalizada · según el docente']],true)+inputField('teacher','Docente (opcional)',item.teacher||'')+inputField('room','Aula habitual',item.room||'')+inputField('color','Color de la materia',item.color||'#7d88ff','color');
  if(type==='grade'){const subject=state.subjects.find(s=>s.id===(item.subjectId||''));const mode=subject?.evaluationMode||'ufpso';const stages=mode==='project'?[['project','Sustentación final']]:mode==='ufpso'?[['previa1','Evaluación previa 1'],['previa2','Evaluación previa 2'],['previa3','Evaluación previa 3'],['final','Examen final']]:[['custom','Evaluación personalizada']];return selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true)+selectField('stage','Componente',item.stage||stages[0][0],stages,true)+inputField('name','Actividad o detalle',item.name||'','text',true,true)+inputField('grade','Nota (0 a 5)',item.grade??'','number',true,false,'min="0" max="5" step="0.01"')+(mode==='custom'?inputField('weight','Porcentaje según el docente',item.weight||'','number',true,false,'min="1" max="100" step="1"'):'<p class="record-meta full">La nota de esta materia se calcula con los criterios seleccionados al crearla. Confirma los porcentajes con el docente.</p>');}
  if(type==='class')return selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true)+selectField('day','Día',item.day??1,[[1,'Lunes'],[2,'Martes'],[3,'Miércoles'],[4,'Jueves'],[5,'Viernes'],[6,'Sábado'],[0,'Domingo']])+inputField('start','Hora de inicio',item.start||'07:00','time',true)+inputField('end','Hora de fin',item.end||'08:00','time',true)+inputField('room','Salón o lugar',item.room||'','text',false,true);
  if(type==='habit')return inputField('name','Nombre del hábito',item.name||'','text',true,true)+inputField('target','Meta diaria',item.target||1,'number',true,false,'min="1" step="1"')+inputField('unit','Unidad (vasos, minutos…)',item.unit||'veces','text',true);
  if(type==='goal')return inputField('name','Nombre de la meta',item.name||'','text',true,true)+inputField('current','Progreso actual',item.current||0,'number',true,false,'min="0" step="1"')+inputField('target','Meta total',item.target||1,'number',true,false,'min="1" step="1"')+inputField('unit','Unidad (o $ para dinero)',item.unit||'tareas','text',true);
  if(type==='wish')return inputField('name','¿Qué quieres conseguir?',item.name||'','text',true,true)+inputField('target','Precio o meta de ahorro',item.target||'','number',true,false,'min="1" step="1"')+inputField('saved','Ya ahorré',item.saved||0,'number',true,false,'min="0" step="1"');
  if(type==='reminder')return inputField('title','Título',item.title||'','text',true,true)+inputField('date','Fecha',item.date||today(),'date',true)+selectField('kind','Tipo',item.kind||'Personal',[['Personal','Personal'],['Cumpleaños','Cumpleaños'],['Entrega','Entrega'],['Festivo','Festivo'],['Recordatorio','Recordatorio']]);
  if(type==='bill')return inputField('title','Nombre del pago',item.title||'','text',true,true)+inputField('amount','Valor estimado',item.amount||'','number',true,false,'min="0" step="100"')+inputField('date','Fecha límite',item.date||today(),'date',true)+selectField('paid','Estado',String(Boolean(item.paid)),[['false','Pendiente'],['true','Pagado']]);
  if(type==='shopping')return inputField('name','Qué necesitas',item.name||'','text',true,true)+inputField('quantity','Cantidad o detalle',item.quantity||'','text',false,true);
  if(type==='wish-saving')return inputField('amount','Cantidad que ahorraste',item.amount||'','number',true,true,'min="1" step="1"');
  if(type==='budget')return inputField('monthlyBudget','Presupuesto mensual general',state.settings.monthlyBudget,'number',true,true,'min="0" step="1"')+expenseCategories.map(category=>inputField(`budget-${category}`,`Límite para ${category}`,state.budgets[category]||0,'number',false,false,'min="0" step="1"')).join('');
  return '';
}
function openForm(type,itemId=null){
  const collection=collectionFor[type];let item=itemId&&collection?state[collection].find(record=>record.id===itemId):null;
  if(type==='grade'&&itemId&&!item)item={subjectId:itemId};
  if(type==='wish-saving'&&itemId)item={id:itemId};
  const title=type==='wish-saving'?'Registrar ahorro':item?`Editar ${({task:'tarea',transaction:'movimiento',note:'nota',subject:'materia',grade:'calificación',class:'clase',habit:'hábito',goal:'meta',wish:'deseo',reminder:'fecha'})[type]}`:`Agregar ${({task:'tarea',transaction:'movimiento',note:'nota',subject:'materia',grade:'calificación',class:'clase',habit:'hábito',goal:'meta',wish:'deseo',reminder:'fecha',budget:'presupuesto'})[type]||'elemento'}`;
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><form id="record-form" data-type="${type}" data-id="${item?.id||''}"><div class="form-grid">${modalFields(type,item||{})}</div><div class="form-actions"><button class="btn full" type="submit">Guardar</button><button class="btn secondary" type="button" data-action="close-modal">Cancelar</button></div></form></section></div>`;
  const first=$('input,select,textarea',modalRoot);if(first&&first.type!=='color')first.focus();
}
function quickModal(){
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><div class="heading-kicker">Acción rápida</div><h2 id="modal-title">¿Qué vas a crear?</h2></div><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><div class="more-grid">${[['task','Tarea','tasks'],['transaction','Ingreso o gasto','wallet'],['note','Apunte','notes'],['reminder','Fecha importante','calendar'],['class','Clase','school'],['shopping','Elemento de compra','grid']].map(([type,label,symbol])=>`<button class="more-tile" data-modal="${type}"><span class="more-icon" data-symbol="${symbol}"></span><strong>${label}</strong><span class="tile-cta">Crear →</span></button>`).join('')}</div></section></div>`;
  updateIcons();
}
function closeModal(){modalRoot.innerHTML='';}
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
function activePageFor(page){if(page==='home')return 'home';if(page==='tasks'||page==='calendar')return 'tasks';if(page==='expenses')return 'expenses';return 'more';}
function render(){
  const views={home:homePage,tasks:tasksPage,expenses:moneyPage,notes:notesPage,study:studyPage,subjects:subjectsPage,grades:gradesPage,schedule:schedulePage,calendar:calendarPage,habits:habitsPage,pomodoro:pomodoroPage,personal:personalPage,settings:settingsPage,more:morePage,search:searchPage};
  appView.innerHTML=(views[currentPage]||homePage)();
  $$('[data-page]').forEach(node=>{const active=node.classList.contains('mode-link')?node.dataset.page===currentPage||(node.dataset.page==='study'&&currentPage==='subjects'):node.classList.contains('fixed-more')?currentPage==='more':node.dataset.page===currentPage;node.classList.toggle('active',active);});
  updateIcons();updateProfile();updateThemeControl();updateNotificationCount();document.body.dataset.page=currentPage;
  const track=$('#mode-track'),activeMode=$('.mode-link.active',track||document);if(track&&activeMode){const offset=activeMode.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft;track.scrollTo({left:Math.max(0,offset-track.clientWidth/2+activeMode.clientWidth/2),behavior:'smooth'});}
}
function go(page){currentPage=page;closeModal();if(page==='calendar'&&calendarMode==='year')calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1,12);if(location.hash!==`#${page}`)history.pushState(null,'',`#${page}`);render();window.scrollTo({top:0,behavior:'smooth'});}

function editItem(type,itemId){if(type==='budget'){openForm('budget');return;}openForm(type,itemId);}
function removeItem(type,itemId){
  const collection=collectionFor[type];if(!collection)return;
  if(!confirm('¿Borrar este elemento?'))return;
  if(type==='task'&&state.pomodoro.taskId===itemId)state.pomodoro.taskId='';
  state[collection]=state[collection].filter(item=>item.id!==itemId);
  if(type==='subject'){state.tasks.forEach(t=>{if(t.subjectId===itemId)t.subjectId='';});state.notes.forEach(n=>{if(n.subjectId===itemId)n.subjectId='';});state.classes.forEach(c=>{if(c.subjectId===itemId)c.subjectId='';});state.grades=state.grades.filter(g=>g.subjectId!==itemId);}
  save();render();showToast('Elemento borrado.');
}
function toggleTask(taskId){const task=state.tasks.find(t=>t.id===taskId);if(!task)return;task.done=!task.done;if(task.done&&state.pomodoro.taskId===taskId)state.pomodoro.taskId='';save();render();showToast(task.done?'Tarea completada.':'Tarea pendiente.');}
function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`mi-panel-copia-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Copia de tus datos descargada.');}
function importData(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const imported=JSON.parse(reader.result);if(!imported||!Array.isArray(imported.tasks)||!Array.isArray(imported.subjects))throw new Error('Formato');state=imported;normalize();save();render();showToast('Copia importada.');}catch{showToast('No se pudo leer esa copia.');}};reader.readAsText(file);}

function saveForm(event){
  event.preventDefault();const form=event.currentTarget,type=form.dataset.type,formData=new FormData(form),values=Object.fromEntries(formData.entries());
  if(type==='class'&&values.end<=values.start){showToast('La hora de fin debe ser posterior a la hora de inicio.');return;}
  if(type==='class'&&state.classes.some(item=>item.id!==form.dataset.id&&Number(item.day)===Number(values.day)&&values.start<item.end&&values.end>item.start)){showToast('Ese horario se cruza con otra clase del mismo día.');return;}
  if(type==='grade'&&(Number(values.grade)<0||Number(values.grade)>5||(values.weight!==undefined&&(Number(values.weight)<1||Number(values.weight)>100)))){showToast('Revisa la nota (0 a 5) y el porcentaje (1 a 100).');return;}
  if(type==='grade'&&!form.dataset.id){const course=state.subjects.find(subject=>subject.id===values.subjectId);if(course?.evaluationMode==='ufpso'&&state.grades.some(entry=>entry.subjectId===values.subjectId&&entry.stage===values.stage)){showToast('Ya registraste ese componente. Edita la nota existente para mantener el cálculo correcto.');return;}if(course?.evaluationMode==='project'&&state.grades.some(entry=>entry.subjectId===values.subjectId&&entry.stage==='project')){showToast('Ya registraste la sustentación final. Edita esa nota si necesitas corregirla.');return;}}
  if(type==='subject'&&values.grade!==''&&(Number(values.grade)<0||Number(values.grade)>5)){showToast('El promedio debe estar entre 0 y 5.');return;}
  if(type==='goal'&&Number(values.current)>Number(values.target)){showToast('El progreso no puede superar la meta total.');return;}
  if(type==='wish'&&Number(values.saved)>Number(values.target)){showToast('Lo ahorrado no puede superar el precio o meta.');return;}
  if(type==='budget'){
    state.settings.monthlyBudget=Math.max(0,Number(values.monthlyBudget||0));for(const category of expenseCategories)state.budgets[category]=Math.max(0,Number(values[`budget-${category}`]||0));
  }else if(type==='wish-saving'){
    const wish=state.wishes.find(item=>item.id===event.currentTarget.dataset.id);if(wish)wish.saved=Math.min(Number(wish.target),Number(wish.saved||0)+Number(values.amount||0));
  }else{
    const collection=collectionFor[type],recordId=form.dataset.id;
    if(type==='transaction'||type==='wish'||type==='goal'||type==='habit'||type==='subject'||type==='grade'||type==='bill')for(const key of ['amount','target','current','saved','grade','weight','credits'])if(values[key]!==undefined&&values[key]!=='')values[key]=Number(values[key]);
    if(type==='bill')values.paid=values.paid==='true';
    if(type==='class')values.day=Number(values.day);
    if(type==='note')values.updated=today();
    if(type==='task')values.done=state.tasks.find(t=>t.id===recordId)?.done||false;
    const existing=recordId&&collection?state[collection].find(item=>item.id===recordId):null;
    if(existing)Object.assign(existing,values);else if(collection)state[collection].push({id:uid(),...values});
  }
  save();closeModal();render();showToast(type==='budget'?'Presupuesto guardado.':'Cambios guardados.');
}

document.addEventListener('click',event=>{
  const navButton=event.target.closest('button[data-page],a[data-page]');if(navButton){go(navButton.dataset.page);return;}
  const modalChoice=event.target.closest('[data-modal]');if(modalChoice){openForm(modalChoice.dataset.modal,modalChoice.dataset.id||null);return;}
  if(event.target.classList.contains('modal-backdrop')){closeModal();return;}
  const filter=event.target.closest('[data-filter]');if(filter){taskFilter=filter.dataset.filter;render();return;}
  const financeChoice=event.target.closest('[data-finance-tab]');if(financeChoice){financeTab=financeChoice.dataset.financeTab;render();return;}
  const transactionChoice=event.target.closest('[data-transaction-filter]');if(transactionChoice){transactionFilter=transactionChoice.dataset.transactionFilter;render();return;}
  const scheduleChoice=event.target.closest('[data-schedule-day]');if(scheduleChoice){scheduleDay=Number(scheduleChoice.dataset.scheduleDay);render();return;}
  const mode=event.target.closest('[data-calendar-mode]');if(mode){calendarMode=mode.dataset.calendarMode;render();return;}
  const month=event.target.closest('[data-calendar-month]');if(month){calendarCursor=new Date(calendarCursor.getFullYear(),Number(month.dataset.calendarMonth),1,12);calendarMode='month';selectedDate=dateKey(calendarCursor);render();return;}
  const date=event.target.closest('[data-calendar-select]');if(date){selectedDate=date.dataset.calendarSelect;calendarCursor=fromKey(selectedDate);render();return;}
  const buttonEl=event.target.closest('[data-action]');if(!buttonEl)return;
  const {action,type,id:recordId}=buttonEl.dataset;
  switch(action){
    case 'open-quick':quickModal();break;
    case 'notifications':openNotifications();break;
    case 'toggle-theme':state.settings.theme=state.settings.theme==='light'?'dark':'light';save();render();showToast(state.settings.theme==='light'?'Tema claro activado.':'Tema oscuro activado.');break;
    case 'scroll-modes':{const track=$('#mode-track');track?.scrollBy({left:Number(buttonEl.dataset.direction||1)*Math.max(200,track.clientWidth*.72),behavior:'smooth'});break;}
    case 'close-modal':closeModal();break;
    case 'search':globalSearch=$('#home-search')?.value.trim()||'';go('search');break;
    case 'edit':editItem(type,recordId);break;
    case 'delete':removeItem(type,recordId);break;
    case 'toggle-task':toggleTask(recordId);break;
    case 'toggle-favorite':{const note=state.notes.find(n=>n.id===recordId);if(note){note.favorite=!note.favorite;save();render();}break;}
    case 'open-subject':go('subjects');break;
    case 'filter-subject-notes':noteSubjectFilter=recordId;noteQuery='';go('notes');break;
    case 'clear-note-filter':noteSubjectFilter='';noteQuery='';render();break;
    case 'calendar-prev':calendarCursor=calendarMode==='year'?new Date(calendarCursor.getFullYear()-1,calendarCursor.getMonth(),1,12):new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1,12);render();break;
    case 'calendar-next':calendarCursor=calendarMode==='year'?new Date(calendarCursor.getFullYear()+1,calendarCursor.getMonth(),1,12):new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1,12);render();break;
    case 'calendar-today':selectedDate=today();calendarCursor=new Date();render();break;
    case 'toggle-week-view':calendarCursor=new Date();calendarMode='month';go('calendar');break;
    case 'edit-budget':openForm('budget');break;
    case 'finance-prev':financeMonth=new Date(financeMonth.getFullYear(),financeMonth.getMonth()-1,1,12);render();break;
    case 'finance-next':financeMonth=new Date(financeMonth.getFullYear(),financeMonth.getMonth()+1,1,12);render();break;
    case 'finance-current':financeMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1,12);render();break;
    case 'habit-plus':case 'habit-minus':{const h=state.habits.find(item=>item.id===recordId);if(h){h.logs[today()]=Math.max(0,Math.min(h.target,Number(h.logs[today()]||0)+(action==='habit-plus'?1:-1)));save();render();}break;}
    case 'toggle-bill':{const bill=state.bills.find(item=>item.id===recordId);if(bill){bill.paid=!bill.paid;save();render();}break;}
    case 'toggle-shopping':{const item=state.shopping.find(x=>x.id===recordId);if(item){item.done=!item.done;save();render();}break;}
    case 'goal-plus':case 'goal-minus':{const g=state.goals.find(item=>item.id===recordId);if(g){const amount=g.unit==='$'?10000:1;g.current=Math.max(0,Math.min(g.target,Number(g.current)+(action==='goal-plus'?amount:-amount)));save();render();}break;}
    case 'wish-add':openForm('wish-saving',recordId);break;
    case 'timer-start':state.pomodoro.running=true;state.pomodoro.endAt=Date.now()+Number(state.pomodoro.remaining)*1000;save();render();break;
    case 'timer-pause':state.pomodoro.remaining=timerRemaining();state.pomodoro.running=false;state.pomodoro.endAt=0;save();render();break;
    case 'timer-reset':state.pomodoro.running=false;state.pomodoro.endAt=0;state.pomodoro.remaining=state.pomodoro.phase==='focus'?1500:300;save();render();break;
    case 'timer-phase':state.pomodoro.running=false;state.pomodoro.phase=buttonEl.dataset.phase;state.pomodoro.endAt=0;state.pomodoro.remaining=state.pomodoro.phase==='focus'?1500:300;save();render();break;
    case 'export-data':exportData();break;
    case 'clear-data':if(confirm('Se borrarán los datos guardados en este navegador. ¿Continuar?')){state=makeSeed();for(const key of ['tasks','classes','subjects','grades','bills','shopping','transactions','notes','habits','goals','wishes','reminders'])state[key]=[];state.budgets={};state.settings.monthlyBudget=0;state.settings.name='';state.pomodoro.sessions=[];save();render();showToast('Datos borrados.');}break;
  }
});

document.addEventListener('submit',event=>{
  if(event.target.id==='record-form'){saveForm(event);return;}
  if(event.target.id==='settings-form'){
    event.preventDefault();const values=Object.fromEntries(new FormData(event.target).entries());state.settings.name=values.name.trim();state.settings.theme=values.theme;state.settings.currency=values.currency;state.settings.country=values.country;state.settings.monthlyBudget=Number(values.monthlyBudget||0);save();render();showToast('Ajustes guardados.');return;
  }
});

document.addEventListener('input',event=>{
  if(event.target.id==='note-search'){noteQuery=event.target.value;const cursor=event.target.selectionStart;render();const input=$('#note-search');input?.focus();input?.setSelectionRange(cursor,cursor);}
  if(event.target.id==='global-search-input'){globalSearch=event.target.value;const cursor=event.target.selectionStart;render();const input=$('#global-search-input');input?.focus();input?.setSelectionRange(cursor,cursor);}
});
document.addEventListener('change',event=>{
  if(event.target.id==='settings-theme'){document.documentElement.dataset.theme=event.target.value==='light'?'light':'dark';}
  if(event.target.id==='field-type'&&event.target.closest('#record-form')?.dataset.type==='transaction'){const category=$('#field-category');if(category){const options=event.target.value==='income'?incomeCategories:expenseCategories;category.innerHTML=options.map(value=>`<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');}}
  if(event.target.id==='pomodoro-task'){state.pomodoro.taskId=event.target.value;save();render();showToast(state.pomodoro.taskId?'Tarea vinculada al enfoque.':'Temporizador sin tarea vinculada.');}
  if(event.target.id==='import-file')importData(event.target.files?.[0]);
});
$('#search-toggle').addEventListener('click',()=>{globalSearch='';go('search');setTimeout(()=>$('#global-search-input')?.focus(),50);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modalRoot.innerHTML)closeModal();});
let noteSubjectFilter='';
const originalNotesPage=notesPage;
notesPage=function(){const html=originalNotesPage();if(!noteSubjectFilter)return html;const subject=subjectById(noteSubjectFilter);noteQuery='';return html.replace('Tus apuntes','Apuntes: '+escapeHtml(subject?.name||'Materia'));};

if(!state.pomodoro.running&&state.pomodoro.remaining<=0){state.pomodoro.phase=state.pomodoro.phase==='focus'?'break':'focus';state.pomodoro.remaining=state.pomodoro.phase==='focus'?1500:300;}
const validPages=['home','tasks','expenses','notes','study','subjects','grades','schedule','calendar','habits','pomodoro','personal','settings','more','search'];
if(validPages.includes(location.hash.slice(1)))currentPage=location.hash.slice(1);
try{if(!localStorage.getItem(STORAGE_KEY))localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
updateDate();updateProfile();render();setInterval(updateDate,60_000);timerInterval=setInterval(timerTick,1000);
window.addEventListener('hashchange',()=>{const page=location.hash.slice(1);if(validPages.includes(page))go(page);});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
