const collectionFor={task:'tasks',transaction:'transactions',note:'notes',subject:'subjects',grade:'grades',class:'classes',habit:'habits',goal:'goals',wish:'wishes',reminder:'reminders',bill:'bills',shopping:'shopping'};
function inputField(name,label,value='',type='text',required=false,full=false,extra=''){
  return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${required?'required':''} ${type==='number'&&!extra.includes('inputmode=')?'inputmode="decimal"':''} ${extra}></div>`;
}
function selectField(name,label,value,options,full=false){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><select id="field-${name}" name="${name}">${options.map(([v,l])=>`<option value="${escapeHtml(v)}" ${String(v)===String(value)?'selected':''}>${escapeHtml(l)}</option>`).join('')}</select></div>`;}
function textareaField(name,label,value='',full=true){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><textarea id="field-${name}" name="${name}">${escapeHtml(value)}</textarea></div>`;}
const moneyStep=()=>state.settings.currency==='COP'?'1':'0.01';
const amountField=(name,label,value,required=true,full=false,minimum='0.01')=>inputField(name,label,value??'','number',required,full,`min="${minimum}" step="${moneyStep()}" inputmode="decimal"`);
function checkGroup(name,label,options,selected=[],full=true){const values=Array.isArray(selected)?selected:selected&&selected!=='none'?[selected]:[];return `<fieldset class="field check-group ${full?'full':''}"><legend>${label}</legend><div class="check-options">${options.map(([value,text])=>`<label><input type="checkbox" name="${name}" value="${value}" ${values.includes(value)?'checked':''}><span>${text}</span></label>`).join('')}</div></fieldset>`;}
function savedAlerts(item){return Array.isArray(item.alerts)?item.alerts:item.alert&&item.alert!=='none'?[item.alert]:[];}
function modalFields(type,item={},defaultDate=''){
  const subjectOptions=[['','Sin materia'],...state.subjects.map(s=>[s.id,s.name])];
  if(type==='task'){const alertDefault=item.alert||(['Entrega','Parcial','Quiz','Proyecto'].includes(item.taskType)?'day':'same');return inputField('title','Nombre de la tarea',item.title||'','text',true,true)+selectField('taskType','Tipo',item.taskType||'Tarea',[['Tarea','Tarea'],['Entrega','Entrega'],['Parcial','Parcial'],['Quiz','Quiz'],['Proyecto','Proyecto']])+`<div class="field"><label for="field-date">Fecha límite</label><input id="field-date" name="date" type="date" value="${escapeHtml(item.date||defaultDate||'')}"><small class="muted">Déjala vacía si aún no tiene fecha.</small></div>`+`<details class="form-options full"><summary>Más opciones</summary><div class="form-grid">`+inputField('time','Hora (opcional)',item.time||'','time')+(state.subjects.length?selectField('subjectId','Materia',item.subjectId||'',subjectOptions):'<div class="field"><label>Materia</label><button class="link-button" type="button" data-action="create-subject-return">＋ Crear materia</button></div>')+selectField('priority','Prioridad',item.priority||'Media',[['Baja','Baja'],['Media','Media'],['Alta','Alta']])+checkGroup('alerts','Avisarme (puedes elegir varios)',[['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']],item.alerts??alertDefault)+textareaField('details','Notas (opcional)',item.details||'')+`<small class="record-meta full">Si no marcas ninguna opción, no recibirás avisos.</small></div></details>`;}
  if(type==='transaction'){const transactionType=item.type||'expense',categories=transactionType==='income'?incomeCategories:expenseCategories,selectedCategory=categories.includes(item.category)?item.category:categories[0];return inputField('title','Descripción',item.title||'','text',true,true)+amountField('amount','Valor',item.amount,true)+selectField('type','Tipo',transactionType,[['expense','Gasto'],['income','Ingreso']])+selectField('category','Categoría',selectedCategory,categories.map(category=>[category,category]))+inputField('date','Fecha',item.date||today(),'date',true);}
  if(type==='note')return inputField('title','Título',item.title||'','text',true,true)+(state.subjects.length?selectField('subjectId','Carpeta / materia',item.subjectId||'',subjectOptions,true):'<div class="field full"><label>Carpeta / materia</label><button class="link-button" type="button" data-action="create-subject-return">＋ Crear materia</button></div>')+textareaField('text','Tu apunte',item.text||'');
  if(type==='subject')return inputField('name','Nombre de la materia',item.name||'','text',true,true)+inputField('credits','Créditos académicos',item.credits??'','number',false,false,'min="0" max="20" step="1"')+selectField('evaluationMode','Tipo de evaluación',item.evaluationMode||'ufpso',[['ufpso','Teórica o teórico-práctica · UFPSO 70/30'],['project','Proyecto · sustentación final'],['custom','Personalizada · según el docente']],true)+inputField('teacher','Docente (opcional)',item.teacher||'')+inputField('room','Aula habitual',item.room||'')+inputField('color','Color de la materia',item.color||'#7d88ff','color');
  if(type==='grade'){const subject=state.subjects.find(s=>s.id===(item.subjectId||''));const mode=subject?.evaluationMode||'ufpso';const stages=mode==='project'?[['project','Componente del proyecto']]:mode==='ufpso'?[['previa1','Evaluación previa 1'],['previa2','Evaluación previa 2'],['previa3','Evaluación previa 3'],['final','Examen final']]:[['custom','Evaluación personalizada']];return (state.subjects.length?selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true):'<div class="field full"><label>Materia</label><button class="link-button" type="button" data-action="create-subject-return">＋ Crear materia</button></div>')+`<div class="field" id="grade-stage-field">`+selectField('stage','Componente',item.stage||stages[0][0],stages,true).replace('<div class="field full">','<div class="field">')+`</div>`+inputField('name','Actividad o detalle',item.name||'','text',true,true)+inputField('grade','Nota (0 a 5)',item.grade??'','number',true,false,'min="0" max="5" step="0.01" inputmode="decimal"')+(mode==='ufpso'?'<p class="record-meta full">Tres previas iguales (70%) y examen final (30%). Confirma el esquema con tu docente.</p>':inputField('weight',mode==='project'?'Peso del componente (%)':'Porcentaje según el docente',item.weight||'','number',true,false,'min="0.01" max="100" step="0.01" inputmode="decimal"'));}
  if(type==='class'){const days=item.days||[item.day??(defaultDate?fromKey(defaultDate).getDay():1)],room=item.room||subjectById(item.subjectId)?.room||'',alerts=Array.isArray(item.alerts)?savedAlerts(item):item.alert&&item.alert!=='none'?savedAlerts(item):['day'];return (state.subjects.length?selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true):'<div class="field full"><label>Materia</label><button class="link-button" type="button" data-action="create-subject-return">＋ Crear materia</button></div>')+checkGroup('days','Días de clase',[[1,'Lun'],[2,'Mar'],[3,'Mié'],[4,'Jue'],[5,'Vie'],[6,'Sáb'],[0,'Dom']],days)+inputField('start','Hora de inicio',item.start||'07:00','time',true)+inputField('end','Hora de fin',item.end||'08:00','time',true)+inputField('room','Salón o lugar',room,'text',false,true)+checkGroup('alerts','Avisarme', [['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']],alerts)+'<p class="record-meta full">El aviso del día anterior se envía a las 20:00.</p>';}
  if(type==='habit')return inputField('name','Nombre del hábito',item.name||'','text',true,true)+inputField('target','Meta diaria',item.target||1,'number',true,false,'min="1" step="1"')+inputField('unit','Unidad (vasos, minutos…)',item.unit||'veces','text',true);
  if(type==='goal')return inputField('name','Nombre de la meta',item.name||'','text',true,true)+amountField('current','Progreso actual',item.current||0,true,false,'0')+amountField('target','Meta total',item.target||1,true,false,'0.01')+inputField('unit','Unidad (o $ para dinero)',item.unit||'tareas','text',true);
  if(type==='wish')return inputField('name','¿Qué quieres conseguir?',item.name||'','text',true,true)+amountField('target','Precio o meta de ahorro',item.target||'',true,false,'0.01')+amountField('saved','Ya ahorré',item.saved||0,true,false,'0');
  if(type==='reminder')return inputField('title','Título',item.title||'','text',true,true)+inputField('date','Fecha',item.date||defaultDate||today(),'date',true)+inputField('time','Hora (opcional)',item.time||'','time')+checkGroup('alerts','Avisarme (puedes elegir varios)',[['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']],savedAlerts(item))+selectField('kind','Tipo',item.kind||'Personal',[['Personal','Personal'],['Cumpleaños','Cumpleaños'],['Entrega','Entrega'],['Festivo','Festivo'],['Recordatorio','Recordatorio']]);
  if(type==='bill')return inputField('title','Nombre del pago',item.title||'','text',true,true)+amountField('amount','Valor estimado',item.amount,true)+inputField('date','Fecha límite',item.date||today(),'date',true)+inputField('time','Hora (opcional)',item.time||'','time')+checkGroup('alerts','Avisarme (puedes elegir varios)',[['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']],savedAlerts(item))+selectField('repeatMonthly','Repetir cada mes',String(Boolean(item.repeatMonthly)),[['false','No'],['true','Sí']])+selectField('paid','Estado',String(Boolean(item.paid)),[['false','Pendiente'],['true','Pagado']]);
  if(type==='shopping')return inputField('name','Qué necesitas',item.name||'','text',true,true)+inputField('quantity','Cantidad o detalle',item.quantity||'','text',false,true);
  if(type==='wish-saving')return amountField('amount','Cantidad que ahorraste',item.amount||'',true,true);
  if(type==='budget')return amountField('monthlyBudget','Presupuesto mensual general',state.settings.monthlyBudget,true,true,'0')+expenseCategories.map(category=>amountField(`budget-${category}`,`Límite para ${category}`,state.budgets[category]||0,false,false,'0')).join('');
  return '';
}
let modalOpener=null;
let modalHistoryOpen=false;
function ensureModalHistory(){if(!modalRoot.innerHTML&&!modalHistoryOpen){history.pushState({...history.state,miPanelModal:true},'',location.href);modalHistoryOpen=true;}}
function openForm(type,itemId=null,defaultDate=''){
  modalOpener=document.activeElement;
  ensureModalHistory();
  const collection=collectionFor[type];let item=itemId&&collection?state[collection].find(record=>record.id===itemId):null;
  if(type==='grade'&&itemId&&!item)item={subjectId:itemId};
  if(type==='wish-saving'&&itemId)item={id:itemId};
  if(type==='class'&&itemId&&!item)item={subjectId:itemId};
  const labels={task:'tarea',transaction:'movimiento',note:'nota',subject:'materia',grade:'calificación',class:'clase',habit:'hábito',goal:'meta',wish:'deseo',reminder:'fecha',bill:'pago',shopping:'elemento de compra',budget:'presupuesto'};
  const title=type==='wish-saving'?'Registrar ahorro':item?`Editar ${labels[type]||'elemento'}`:`Agregar ${labels[type]||'elemento'}`;
  const savedAlertChoices=Boolean(item&&(Array.isArray(item.alerts)||item.alert&&item.alert!=='none'));
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal form-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><form id="record-form" data-type="${type}" data-id="${item?.id||''}" data-alerts-customized="${savedAlertChoices}"><div class="form-grid">${modalFields(type,item||{},defaultDate)}</div><div class="form-actions">${type==='subject'&&!item?'<button class="btn secondary" type="submit" name="saveAnother" value="true">Guardar y agregar otra</button>':''}<button class="btn full" type="submit">Guardar</button><button class="btn secondary" type="button" data-action="close-modal">Cancelar</button></div></form></section></div>`;
  const first=$('input,select,textarea',modalRoot),smallScreen=window.matchMedia?.('(max-width: 600px)')?.matches;if(first&&first.type!=='color'&&!smallScreen)first.focus();
}
function quickModal(){
  modalOpener=document.activeElement;
  ensureModalHistory();
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><div class="heading-kicker">Acción rápida</div><h2 id="modal-title">¿Qué vas a crear?</h2></div><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><div class="more-grid">${[['task','Tarea','tasks'],['transaction','Ingreso o gasto','wallet'],['subject','Materia','school'],['grade','Calificación','grades'],['habit','Hábito','habits'],['goal','Meta','sparkle'],['note','Apunte','notes'],['reminder','Fecha importante','calendar'],['class','Clase','school'],['shopping','Elemento de compra','grid']].map(([type,label,symbol])=>`<button class="more-tile" data-modal="${type}"><span class="more-icon" data-symbol="${symbol}"></span><strong>${label}</strong><span class="tile-cta">Crear →</span></button>`).join('')}</div></section></div>`;
  updateIcons();
}
function closeModal({fromPopstate=false,skipHistory=false}={}){if(!modalRoot.innerHTML)return;if($('#record-form')?.dataset.type==='subject')pendingSubjectReturn=null;modalRoot.innerHTML='';if(modalHistoryOpen){modalHistoryOpen=false;if(!fromPopstate&&!skipHistory)history.back();}if(modalOpener?.isConnected)modalOpener.focus();modalOpener=null;}
let pendingSubjectReturn=null;
function createSubjectFromForm(){const form=$('#record-form');if(!form)return;pendingSubjectReturn={type:form.dataset.type,entries:[...new FormData(form).entries()],id:form.dataset.id,opener:modalOpener};openForm('subject');}
function restoreFormAfterSubject(subjectId){if(!pendingSubjectReturn)return;const draft=pendingSubjectReturn;pendingSubjectReturn=null;openForm(draft.type,draft.id);modalOpener=draft.opener;const form=$('#record-form'),grouped=draft.entries.reduce((all,[key,value])=>((all[key]||=[]).push(value),all),{});if(grouped.alerts&&form)form.dataset.alertsCustomized='true';for(const [key,items] of Object.entries(grouped)){const input=form?.elements.namedItem(key);if(!input)continue;if(input instanceof RadioNodeList)Array.from(input).filter(box=>box.type==='checkbox').forEach(box=>box.checked=items.includes(box.value));else if(input.type==='checkbox')input.checked=items.includes(input.value);else input.value=items.at(-1);}const subject=form?.elements.namedItem('subjectId');if(subject)subject.value=subjectId;}
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
function activePageFor(page){if(page==='home')return 'home';if(page==='tasks'||page==='calendar')return 'tasks';if(page==='expenses')return 'expenses';return 'more';}
function render(){
  const views={home:homePage,tasks:tasksPage,expenses:moneyPage,notes:notesPage,study:studyPage,subjects:subjectsPage,grades:gradesPage,schedule:schedulePage,calendar:calendarPage,habits:habitsPage,pomodoro:pomodoroPage,personal:personalPage,settings:settingsPage,more:morePage,search:searchPage};
  appView.innerHTML=(views[currentPage]||homePage)();
  $$('[data-page]').forEach(node=>{const active=node.classList.contains('mode-link')?node.dataset.page===currentPage||(node.dataset.page==='study'&&currentPage==='subjects'):node.classList.contains('fixed-more')?currentPage==='more':node.dataset.page===currentPage;node.classList.toggle('active',active);});
  updateIcons();updateProfile();updateThemeControl();updateNotificationCount();document.body.dataset.page=currentPage;
  const track=$('#mode-track'),activeMode=$('.mode-link.active',track||document);if(track&&activeMode){const offset=activeMode.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft;track.scrollTo({left:Math.max(0,offset-track.clientWidth/2+activeMode.clientWidth/2),behavior:'smooth'});}
}
function go(page){const hadModal=Boolean(modalRoot.innerHTML);closeModal({skipHistory:true});currentPage=page;if(page==='calendar'&&calendarMode==='year')calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1,12);if(hadModal)history.replaceState({page},'',`#${page}`);else if(location.hash!==`#${page}`)history.pushState({page},'',`#${page}`);render();window.scrollTo({top:0,behavior:'smooth'});}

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
function importData(file){
  if(!file)return;
  if(!confirm('Importar reemplazará los datos de este navegador. Guardaré primero una copia automática del estado actual. ¿Continuar?'))return;
  const reader=new FileReader();reader.onload=()=>{try{
    const imported=JSON.parse(reader.result),required=['tasks','classes','subjects','grades','bills','shopping','transactions','notes','habits','goals','wishes','reminders'];
    if(!imported||typeof imported!=='object'||required.some(key=>!Array.isArray(imported[key])))throw new Error('Formato inválido');
    const current=localStorage.getItem(STORAGE_KEY)||JSON.stringify(state),backupKey=`${STORAGE_KEY}-preimport-${Date.now()}`;localStorage.setItem(backupKey,current);
    state=imported;normalize();rollRecurringBills();save();render();showToast('Copia importada. La anterior quedó respaldada en este navegador.');
  }catch(error){console.error('No se pudo importar la copia.',error);showToast('No se pudo importar: el archivo está incompleto o el navegador no pudo crear el respaldo.');}
  const input=$('#import-file');if(input)input.value='';};reader.readAsText(file);
}

function saveForm(event){
  event.preventDefault();const form=event.target,type=form.dataset.type,formData=new FormData(form),values=Object.fromEntries(formData.entries());
  const newTaskFromHome=type==='task'&&!form.dataset.id&&currentPage==='home';
  const fail=(message,field)=>{showToast(message);const control=field?form.elements.namedItem(field):null;if(control instanceof RadioNodeList)control[0]?.focus();else control?.focus?.();};
  const amountFields={transaction:['amount'],bill:['amount'],goal:['target'],wish:['target'], 'wish-saving':['amount']};
  for(const field of amountFields[type]||[]){const amount=Number(values[field]);if(!Number.isFinite(amount)||amount<=0){fail(`El campo ${field==='amount'?'monto':'meta'} debe ser mayor que 0.`,field);return;}}
  if(type==='task'&&!values.title.trim()){fail('Falta el nombre de la tarea.','title');return;}
  if(type==='subject'&&!values.name.trim()){fail('Falta el nombre de la materia.','name');return;}
  if(type==='class'&&values.end<=values.start){fail('La hora de fin debe ser posterior a la hora de inicio.','end');return;}
  const days=type==='class'?formData.getAll('days').map(Number):[];
  if(type==='class'&&!days.length){fail('Selecciona al menos un día para la clase.','days');return;}
  const classItem=type==='class'?state.classes.find(item=>item.id===form.dataset.id):null,classGroup=classItem?.scheduleGroupId||classItem?.id;
  const conflicts=type==='class'?days.filter(day=>state.classes.some(item=>item.id!==form.dataset.id&&(!classGroup||item.scheduleGroupId!==classGroup)&&Number(item.day)===day&&values.start<item.end&&values.end>item.start)):[];
  if(conflicts.length){fail(`Hay un choque de horario el ${conflicts.map(d=>['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d]).join(', ')}. Ajusta los días o las horas.`,'start');return;}
  if(type==='grade'&&(Number(values.grade)<0||Number(values.grade)>5)){fail('La nota debe estar entre 0 y 5.','grade');return;}
  if(type==='grade'&&values.weight!==undefined&&(!values.weight||Number(values.weight)<=0||Number(values.weight)>100)){fail('El porcentaje debe ser mayor que 0 y no superar 100.','weight');return;}
  if(type==='grade'&&state.subjects.find(item=>item.id===values.subjectId)?.evaluationMode==='ufpso'&&state.grades.some(entry=>entry.subjectId===values.subjectId&&entry.stage===values.stage&&entry.id!==form.dataset.id)){fail('Ya existe esa previa o examen. Edita la evaluación existente.','stage');return;}
  if(type==='subject'&&values.evaluationMode!==state.subjects.find(item=>item.id===form.dataset.id)?.evaluationMode&&state.grades.some(item=>item.subjectId===form.dataset.id)&&!confirm('Cambiar el tipo de evaluación puede cambiar el cálculo. Se conservarán las notas para que las revises. ¿Continuar?'))return;
  if(type==='goal'&&Number(values.current)>Number(values.target)){fail('El progreso no puede superar la meta total.','current');return;}
  if(type==='wish'&&Number(values.saved)>Number(values.target)){fail('Lo ahorrado no puede superar el precio o meta.','saved');return;}
  if(type==='grade'&&state.grades.some(entry=>entry.subjectId===values.subjectId&&entry.stage===values.stage&&String(entry.name||'').trim().toLocaleLowerCase()===values.name.trim().toLocaleLowerCase()&&entry.id!==form.dataset.id)){fail('Ya existe un componente con ese nombre en esta materia. Cambia el nombre o edita la nota existente.','name');return;}
  if(['task','bill','reminder','class'].includes(type)){values.alerts=formData.getAll('alerts');values.alert=values.alerts[0]||'none';}
  if(type==='budget'){
    state.settings.monthlyBudget=Math.max(0,Number(values.monthlyBudget||0));for(const category of expenseCategories)state.budgets[category]=Math.max(0,Number(values[`budget-${category}`]||0));
  }else if(type==='wish-saving'){
    const wish=state.wishes.find(item=>item.id===form.dataset.id);if(wish)wish.saved=Math.min(Number(wish.target),Number(wish.saved||0)+Number(values.amount||0));
  }else{
    const collection=collectionFor[type],recordId=form.dataset.id;
    if(type==='transaction'||type==='wish'||type==='goal'||type==='habit'||type==='subject'||type==='grade'||type==='bill')for(const key of ['amount','target','current','saved','grade','weight','credits'])if(values[key]!==undefined&&values[key]!=='')values[key]=Number(values[key]);
    if(type==='task')values.date=values.date||'';
    if(type==='bill'){values.paid=values.paid==='true';values.repeatMonthly=values.repeatMonthly==='true';}
    if(type==='class'){values.days=days;delete values.day;}
    if(type==='note')values.updated=today();
    if(type==='task')values.done=state.tasks.find(t=>t.id===recordId)?.done||false;
    if(type==='habit'&&!recordId)values.logs={};
    const existing=recordId&&collection?state[collection].find(item=>item.id===recordId):null;
    if(type==='subject'&&existing&&state.grades.some(item=>item.subjectId===recordId)&&values.evaluationMode!==existing.evaluationMode)values.needsGradeReview=true;
    if(type==='grade'&&values.stage==='project'&&values.weight===undefined)values.weight=100;
    if(type==='class'){
      if(existing){const groupId=existing.scheduleGroupId||existing.id;state.classes=state.classes.filter(item=>item===existing||item.scheduleGroupId!==groupId);existing.subjectId=values.subjectId;existing.start=values.start;existing.end=values.end;existing.room=values.room;existing.alerts=values.alerts;existing.alert=values.alert;existing.day=days[0];existing.days=days;existing.scheduleGroupId=groupId;for(const day of days.slice(1))state.classes.push({id:uid(),...values,day,scheduleGroupId:groupId});}
      else {const groupId=uid();for(const day of days)state.classes.push({id:uid(),...values,day,scheduleGroupId:groupId});}
    }else if(existing)Object.assign(existing,values);else if(collection)state[collection].push({id:uid(),...values});
  }
  const another=type==='subject'&&event.submitter?.name==='saveAnother';
  const newSubjectId=type==='subject'&&!form.dataset.id?state.subjects.at(-1)?.id:null;
  save();if(type==='subject'&&pendingSubjectReturn){restoreFormAfterSubject(newSubjectId);return;}if(another){openForm('subject');showToast('Materia guardada. Puedes agregar otra.');return;}
  if(type==='subject'&&newSubjectId){render();modalRoot.innerHTML=`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>Materia guardada</h2><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><p>¿Qué quieres hacer ahora?</p><div class="form-actions"><button class="btn" data-action="subject-add-schedule" data-id="${newSubjectId}">Agregar horario</button><button class="btn secondary" data-modal="subject">Agregar otra materia</button></div></section></div>`;updateIcons();return;}
  if(type==='task')taskFilter=values.done?'done':'pending';
  closeModal({skipHistory:newTaskFromHome});
  if(newTaskFromHome){currentPage='tasks';history.replaceState({page:'tasks'},'',`#tasks`);render();}else render();
  showToast(type==='budget'?'Presupuesto guardado.':type==='class'?`${days.length} clase(s) guardada(s).`:type==='task'&&!values.date?'Tarea guardada en Pendientes, sin fecha.':type==='task'&&newTaskFromHome?'Tarea guardada. Aquí la tienes en Pendientes.':'Cambios guardados.');
}

