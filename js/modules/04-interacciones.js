document.addEventListener('click',event=>{
  const navButton=event.target.closest('button[data-page],a[data-page]');if(navButton){go(navButton.dataset.page);return;}
  const modalChoice=event.target.closest('[data-modal]');if(modalChoice){const type=modalChoice.dataset.modal;const date=currentPage==='calendar'&&['task','class','reminder'].includes(type)?selectedDate:'';openForm(type,modalChoice.dataset.id||null,date);return;}
  if(event.target.classList.contains('modal-backdrop')){closeModal();return;}
  const filter=event.target.closest('[data-filter]');if(filter){taskFilter=filter.dataset.filter;render();return;}
  const financeChoice=event.target.closest('[data-finance-tab]');if(financeChoice){financeTab=financeChoice.dataset.financeTab;render();return;}
  const transactionChoice=event.target.closest('[data-transaction-filter]');if(transactionChoice){transactionFilter=transactionChoice.dataset.transactionFilter;render();return;}
  const scheduleChoice=event.target.closest('[data-schedule-day]');if(scheduleChoice){scheduleDay=Number(scheduleChoice.dataset.scheduleDay);render();return;}
  const mode=event.target.closest('[data-calendar-mode]');if(mode){calendarMode=mode.dataset.calendarMode;render();return;}
  const month=event.target.closest('[data-calendar-month]');if(month){calendarCursor=new Date(calendarCursor.getFullYear(),Number(month.dataset.calendarMonth),1,12);calendarMode='month';selectedDate=dateKey(calendarCursor);render();return;}
  const date=event.target.closest('[data-calendar-select]');if(date){selectedDate=date.dataset.calendarSelect;calendarCursor=fromKey(selectedDate);render();return;}
  const buttonEl=event.target.closest('[data-action]');if(!buttonEl)return;
  if(buttonEl.classList.contains('modal-backdrop')&&event.target!==buttonEl)return;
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
    case 'create-subject-return':createSubjectFromForm();break;
    case 'subject-add-schedule':closeModal();openForm('class',recordId);break;
    case 'timer-start':state.pomodoro.activeMinutes=phaseMinutes();state.pomodoro.running=true;state.pomodoro.endAt=Date.now()+Number(state.pomodoro.remaining)*1000;save();render();break;
    case 'timer-pause':state.pomodoro.remaining=timerRemaining();state.pomodoro.running=false;state.pomodoro.endAt=0;save();render();break;
    case 'timer-reset':state.pomodoro.running=false;state.pomodoro.endAt=0;state.pomodoro.activeMinutes=state.pomodoro.phase==='focus'?focusMinutes():(state.pomodoro.longBreakPending?longBreakMinutes():breakMinutes());state.pomodoro.remaining=state.pomodoro.activeMinutes*60;save();render();break;
    case 'timer-phase':state.pomodoro.running=false;state.pomodoro.phase=buttonEl.dataset.phase;state.pomodoro.endAt=0;if(state.pomodoro.phase==='focus')state.pomodoro.activeMinutes=focusMinutes();else state.pomodoro.activeMinutes=state.pomodoro.longBreakPending?longBreakMinutes():breakMinutes();state.pomodoro.remaining=state.pomodoro.activeMinutes*60;save();render();break;
    case 'export-data':exportData();break;
    case 'export-calendar':exportCalendarIcs();break;
    case 'request-notifications':requestNotificationPermission();break;
    case 'load-colombian-holidays':loadColombianHolidays();break;
    case 'confirm-grade-review':{const subject=state.subjects.find(item=>item.id===recordId);if(subject){subject.needsGradeReview=false;save();render();showToast('Revisión guardada. Confirma la definitiva con tu docente.');}break;}
    case 'apply-update':if(waitingWorker)waitingWorker.postMessage({type:'SKIP_WAITING'});break;
    case 'clear-data':if(confirm('Se borrarán los datos guardados en este navegador. ¿Continuar?')){state=makeSeed();for(const key of ['tasks','classes','subjects','grades','bills','shopping','transactions','notes','habits','goals','wishes','reminders'])state[key]=[];state.budgets={};state.settings.monthlyBudget=0;state.settings.name='';state.pomodoro.sessions=[];save();render();showToast('Datos borrados.');}break;
  }
});

document.addEventListener('submit',event=>{
  if(event.target.id==='record-form'){saveForm(event);return;}
  if(event.target.id==='settings-form'){
    event.preventDefault();const values=Object.fromEntries(new FormData(event.target).entries());if(values.semesterStart&&values.semesterEnd&&values.semesterStart>values.semesterEnd){showToast('La fecha final debe ser posterior a la inicial.');return;}state.settings.name=values.name.trim();state.settings.theme=values.theme;state.settings.currency=values.currency;state.settings.country=values.country;state.settings.monthlyBudget=Number(values.monthlyBudget||0);state.settings.semesterStart=values.semesterStart||'';state.settings.semesterEnd=values.semesterEnd||'';state.settings.pomodoroFocus=Math.max(1,Math.min(180,Number(values.pomodoroFocus)||25));state.settings.pomodoroBreak=Math.max(1,Math.min(60,Number(values.pomodoroBreak)||5));state.settings.pomodoroLongBreak=Math.max(1,Math.min(90,Number(values.pomodoroLongBreak)||15));if(!state.pomodoro.running){state.pomodoro.activeMinutes=phaseMinutes();state.pomodoro.remaining=state.pomodoro.activeMinutes*60;}save();render();showToast('Ajustes guardados.');return;
  }
});

document.addEventListener('input',event=>{
  if(event.target.id==='note-search'){noteQuery=event.target.value;const cursor=event.target.selectionStart;render();const input=$('#note-search');input?.focus();input?.setSelectionRange(cursor,cursor);}
  if(event.target.id==='global-search-input'){globalSearch=event.target.value;const cursor=event.target.selectionStart;render();const input=$('#global-search-input');input?.focus();input?.setSelectionRange(cursor,cursor);}
  if(event.target.matches('[data-grade-target]'))updateGradeCalculator(event.target);
});
function updateGradeCalculator(target){const block=target.closest('.grade-calculator'),subject=subjectById(target.dataset.gradeTarget);if(!block||!subject)return;const decimals=block.querySelector('[data-grade-decimals]')?.value||'1',settings={target:target.value||'0',decimals};gradeCalculatorSettings[target.dataset.gradeTarget]=settings;const output=block.querySelector('[data-grade-result]');if(output)output.textContent=gradeTargetMessage(subject,settings.target,Number(decimals));}
document.addEventListener('change',event=>{
  if(event.target.id==='task-priority-filter'){taskPriorityFilter=event.target.value||'all';render();}
  if(event.target.id==='settings-theme'){document.documentElement.dataset.theme=event.target.value==='light'?'light':'dark';}
  if(event.target.matches('input[name="alerts"]')){const form=event.target.closest('#record-form');if(form)form.dataset.alertsCustomized='true';}
  if(event.target.id==='field-subjectId'&&event.target.closest('#record-form')?.dataset.type==='grade'){const form=event.target.closest('#record-form'),subjectId=event.target.value,old=Object.fromEntries(new FormData(form).entries());old.subjectId=subjectId;form.querySelector('.form-grid').innerHTML=modalFields('grade',old);}
  if(event.target.id==='field-subjectId'&&event.target.closest('#record-form')?.dataset.type==='class'){const room=$('#field-room'),subject=subjectById(event.target.value);if(room&&subject?.room)room.value=subject.room;}
  if(event.target.id==='field-taskType'&&event.target.closest('#record-form')?.dataset.type==='task'){const form=event.target.closest('#record-form');if(form.dataset.alertsCustomized!=='true'){const checks=[...form.querySelectorAll('input[name="alerts"]')],value=['Entrega','Parcial','Quiz','Proyecto'].includes(event.target.value)?'day':'same';checks.forEach(check=>check.checked=check.value===value);}}
  if(event.target.matches('[data-grade-target],[data-grade-decimals]')){const target=event.target.closest('.grade-calculator')?.querySelector('[data-grade-target]');if(target)updateGradeCalculator(target);}
  if(event.target.id==='field-type'&&event.target.closest('#record-form')?.dataset.type==='transaction'){const category=$('#field-category');if(category){const options=event.target.value==='income'?incomeCategories:expenseCategories;category.innerHTML=options.map(value=>`<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');}}
  if(event.target.id==='pomodoro-task'){state.pomodoro.taskId=event.target.value;save();render();showToast(state.pomodoro.taskId?'Tarea vinculada al enfoque.':'Temporizador sin tarea vinculada.');}
  if(event.target.id==='import-file')importData(event.target.files?.[0]);
});
function syncModalViewport(){const viewport=window.visualViewport;if(!viewport)return;document.documentElement.style.setProperty('--modal-viewport-height',`${viewport.height}px`);document.documentElement.style.setProperty('--modal-viewport-top',`${viewport.offsetTop}px`);document.documentElement.style.setProperty('--modal-max-height',`${Math.max(220,viewport.height*.9)}px`);}
function keepFocusedModalFieldVisible(event){const field=event.target;if(!field.matches('input,select,textarea,[contenteditable="true"]'))return;window.setTimeout(()=>{const modal=modalRoot.querySelector('.form-modal'),grid=modal?.querySelector('.form-grid'),actions=modal?.querySelector('.form-actions');if(!modal||!grid||!modal.contains(field))return;const visibleBottom=(actions?.getBoundingClientRect().top??modal.getBoundingClientRect().bottom)-8,rect=field.getBoundingClientRect();if(rect.bottom>visibleBottom)grid.scrollTop+=rect.bottom-visibleBottom+12;else if(rect.top<grid.getBoundingClientRect().top)grid.scrollTop-=grid.getBoundingClientRect().top-rect.top+12;},120);}
modalRoot.addEventListener('focusin',keepFocusedModalFieldVisible);
syncModalViewport();window.visualViewport?.addEventListener('resize',syncModalViewport);window.visualViewport?.addEventListener('scroll',syncModalViewport);window.addEventListener('resize',syncModalViewport);
$('#search-toggle').addEventListener('click',()=>{globalSearch='';go('search');setTimeout(()=>$('#global-search-input')?.focus(),50);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modalRoot.innerHTML){closeModal();return;}if(event.key==='Tab'){const dialog=modalRoot.querySelector('[role=dialog]');if(!dialog)return;const items=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')];if(!items.length)return;const first=items[0],last=items[items.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});


if(!state.pomodoro.running&&state.pomodoro.remaining<=0){state.pomodoro.phase=state.pomodoro.phase==='focus'?'break':'focus';state.pomodoro.remaining=state.pomodoro.phase==='focus'?1500:300;}
const validPages=['home','tasks','expenses','notes','study','subjects','grades','schedule','calendar','habits','pomodoro','personal','settings','more','search'];
if(validPages.includes(location.hash.slice(1)))currentPage=location.hash.slice(1);
try{if(!localStorage.getItem(STORAGE_KEY))localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
updateDate();updateProfile();render();setInterval(updateDate,60_000);timerInterval=setInterval(timerTick,1000);
try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){requestAnimationFrame(()=>{document.body.classList.add('app-entering');window.setTimeout(()=>document.body.classList.remove('app-entering'),1300);});}}catch{}
window.addEventListener('hashchange',()=>{const page=location.hash.slice(1);if(validPages.includes(page))go(page);});
window.addEventListener('popstate',()=>{if(modalRoot.innerHTML){closeModal({fromPopstate:true});return;}const page=location.hash.slice(1);if(validPages.includes(page)&&page!==currentPage){currentPage=page;render();window.scrollTo({top:0,behavior:'smooth'});}});
let waitingWorker=null;if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js').then(reg=>{const offer=w=>{waitingWorker=w;const banner=$('#update-banner');if(banner)banner.hidden=false;};if(reg.waiting)offer(reg.waiting);reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(!worker)return;const inspect=()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)offer(worker);};worker.addEventListener('statechange',inspect);inspect();});navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());}).catch(error=>console.warn('No se pudo registrar el modo instalable.',error));
checkDueNotifications();document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateDate();rollRecurringBills();timerTick();checkDueNotifications();}});setInterval(()=>{rollRecurringBills();checkDueNotifications();if(currentPage==='home')render();},60_000);

