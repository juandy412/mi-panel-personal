const collectionFor={task:'tasks',transaction:'transactions',note:'notes',subject:'subjects',grade:'grades',class:'classes',habit:'habits',goal:'goals',wish:'wishes',reminder:'reminders',bill:'bills',shopping:'shopping'};
function inputField(name,label,value='',type='text',required=false,full=false,extra=''){
  return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${required?'required':''} ${extra}></div>`;
}
function selectField(name,label,value,options,full=false){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><select id="field-${name}" name="${name}">${options.map(([v,l])=>`<option value="${escapeHtml(v)}" ${String(v)===String(value)?'selected':''}>${escapeHtml(l)}</option>`).join('')}</select></div>`;}
function textareaField(name,label,value='',full=true){return `<div class="field ${full?'full':''}"><label for="field-${name}">${label}</label><textarea id="field-${name}" name="${name}">${escapeHtml(value)}</textarea></div>`;}
function modalFields(type,item={},defaultDate=''){
  const subjectOptions=[['','Sin materia'],...state.subjects.map(s=>[s.id,s.name])];
  if(type==='task')return inputField('title','Nombre de la tarea',item.title||'','text',true,true)+selectField('taskType','Tipo',item.taskType||'Tarea',[['Tarea','Tarea'],['Entrega','Entrega'],['Parcial','Parcial'],['Quiz','Quiz'],['Proyecto','Proyecto']])+inputField('date','Fecha límite',item.date||defaultDate||today(),'date',true)+inputField('time','Hora (opcional)',item.time||'','time')+selectField('alert','Avisarme',item.alert||'none',[['none','No avisar en la app'],['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']])+selectField('subjectId','Materia',item.subjectId||'',subjectOptions)+selectField('priority','Prioridad',item.priority||'Media',[['Baja','Baja'],['Media','Media'],['Alta','Alta']])+textareaField('details','Notas (opcional)',item.details||'');
  if(type==='transaction'){const transactionType=item.type||'expense',categories=transactionType==='income'?incomeCategories:expenseCategories,selectedCategory=categories.includes(item.category)?item.category:categories[0];return inputField('title','Descripción',item.title||'','text',true,true)+inputField('amount','Valor',item.amount||'','number',true,false,'min="1" step="1"')+selectField('type','Tipo',transactionType,[['expense','Gasto'],['income','Ingreso']])+selectField('category','Categoría',selectedCategory,categories.map(category=>[category,category]))+inputField('date','Fecha',item.date||today(),'date',true);}
  if(type==='note')return inputField('title','Título',item.title||'','text',true,true)+selectField('subjectId','Carpeta / materia',item.subjectId||'',subjectOptions,true)+textareaField('text','Tu apunte',item.text||'');
  if(type==='subject')return inputField('name','Nombre de la materia',item.name||'','text',true,true)+inputField('credits','Créditos académicos',item.credits??'','number',false,false,'min="0" max="20" step="1"')+selectField('evaluationMode','Tipo de evaluación',item.evaluationMode||'ufpso',[['ufpso','Teórica o teórico-práctica · UFPSO 70/30'],['project','Proyecto · sustentación final'],['custom','Personalizada · según el docente']],true)+inputField('teacher','Docente (opcional)',item.teacher||'')+inputField('room','Aula habitual',item.room||'')+inputField('color','Color de la materia',item.color||'#7d88ff','color');
  if(type==='grade'){const subject=state.subjects.find(s=>s.id===(item.subjectId||''));const mode=subject?.evaluationMode||'ufpso';const stages=mode==='project'?[['project','Componente del proyecto']]:mode==='ufpso'?[['previa1','Evaluación previa 1'],['previa2','Evaluación previa 2'],['previa3','Evaluación previa 3'],['final','Examen final']]:[['custom','Evaluación personalizada']];return selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true)+selectField('stage','Componente',item.stage||stages[0][0],stages,true)+inputField('name','Actividad o detalle',item.name||'','text',true,true)+inputField('grade','Nota (0 a 5)',item.grade??'','number',true,false,'min="0" max="5" step="0.01"')+(mode==='ufpso'?'<p class="record-meta full">Tres previas iguales (70%) y examen final (30%). Confirma el esquema con tu docente.</p>':inputField('weight',mode==='project'?'Peso del componente (%)':'Porcentaje según el docente',item.weight||'','number',true,false,'min="1" max="100" step="1"'));}
  if(type==='class')return selectField('subjectId','Materia',item.subjectId||'',subjectOptions,true)+selectField('day','Día',item.day??(defaultDate?fromKey(defaultDate).getDay():1),[[1,'Lunes'],[2,'Martes'],[3,'Miércoles'],[4,'Jueves'],[5,'Viernes'],[6,'Sábado'],[0,'Domingo']])+inputField('start','Hora de inicio',item.start||'07:00','time',true)+inputField('end','Hora de fin',item.end||'08:00','time',true)+inputField('room','Salón o lugar',item.room||'','text',false,true);
  if(type==='habit')return inputField('name','Nombre del hábito',item.name||'','text',true,true)+inputField('target','Meta diaria',item.target||1,'number',true,false,'min="1" step="1"')+inputField('unit','Unidad (vasos, minutos…)',item.unit||'veces','text',true);
  if(type==='goal')return inputField('name','Nombre de la meta',item.name||'','text',true,true)+inputField('current','Progreso actual',item.current||0,'number',true,false,'min="0" step="1"')+inputField('target','Meta total',item.target||1,'number',true,false,'min="1" step="1"')+inputField('unit','Unidad (o $ para dinero)',item.unit||'tareas','text',true);
  if(type==='wish')return inputField('name','¿Qué quieres conseguir?',item.name||'','text',true,true)+inputField('target','Precio o meta de ahorro',item.target||'','number',true,false,'min="1" step="1"')+inputField('saved','Ya ahorré',item.saved||0,'number',true,false,'min="0" step="1"');
  if(type==='reminder')return inputField('title','Título',item.title||'','text',true,true)+inputField('date','Fecha',item.date||defaultDate||today(),'date',true)+inputField('time','Hora (opcional)',item.time||'','time')+selectField('alert','Avisarme',item.alert||'none',[['none','No avisar en la app'],['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']])+selectField('kind','Tipo',item.kind||'Personal',[['Personal','Personal'],['Cumpleaños','Cumpleaños'],['Entrega','Entrega'],['Festivo','Festivo'],['Recordatorio','Recordatorio']]);
  if(type==='bill')return inputField('title','Nombre del pago',item.title||'','text',true,true)+inputField('amount','Valor estimado',item.amount||'','number',true,false,'min="0" step="100"')+inputField('date','Fecha límite',item.date||today(),'date',true)+inputField('time','Hora (opcional)',item.time||'','time')+selectField('alert','Avisarme',item.alert||'none',[['none','No avisar en la app'],['day','Un día antes'],['same','El mismo día'],['hour','Una hora antes']])+selectField('repeatMonthly','Repetir cada mes',String(Boolean(item.repeatMonthly)),[['false','No'],['true','Sí']])+selectField('paid','Estado',String(Boolean(item.paid)),[['false','Pendiente'],['true','Pagado']]);
  if(type==='shopping')return inputField('name','Qué necesitas',item.name||'','text',true,true)+inputField('quantity','Cantidad o detalle',item.quantity||'','text',false,true);
  if(type==='wish-saving')return inputField('amount','Cantidad que ahorraste',item.amount||'','number',true,true,'min="1" step="1"');
  if(type==='budget')return inputField('monthlyBudget','Presupuesto mensual general',state.settings.monthlyBudget,'number',true,true,'min="0" step="1"')+expenseCategories.map(category=>inputField(`budget-${category}`,`Límite para ${category}`,state.budgets[category]||0,'number',false,false,'min="0" step="1"')).join('');
  return '';
}
let modalOpener=null;
function openForm(type,itemId=null,defaultDate=''){
  modalOpener=document.activeElement;
  const collection=collectionFor[type];let item=itemId&&collection?state[collection].find(record=>record.id===itemId):null;
  if(type==='grade'&&itemId&&!item)item={subjectId:itemId};
  if(type==='wish-saving'&&itemId)item={id:itemId};
  const title=type==='wish-saving'?'Registrar ahorro':item?`Editar ${({task:'tarea',transaction:'movimiento',note:'nota',subject:'materia',grade:'calificación',class:'clase',habit:'hábito',goal:'meta',wish:'deseo',reminder:'fecha'})[type]}`:`Agregar ${({task:'tarea',transaction:'movimiento',note:'nota',subject:'materia',grade:'calificación',class:'clase',habit:'hábito',goal:'meta',wish:'deseo',reminder:'fecha',budget:'presupuesto'})[type]||'elemento'}`;
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><form id="record-form" data-type="${type}" data-id="${item?.id||''}"><div class="form-grid">${modalFields(type,item||{},defaultDate)}</div><div class="form-actions"><button class="btn full" type="submit">Guardar</button><button class="btn secondary" type="button" data-action="close-modal">Cancelar</button></div></form></section></div>`;
  const first=$('input,select,textarea',modalRoot);if(first&&first.type!=='color')first.focus();
}
function quickModal(){
  modalOpener=document.activeElement;
  modalRoot.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><div class="heading-kicker">Acción rápida</div><h2 id="modal-title">¿Qué vas a crear?</h2></div><button class="icon-action" data-action="close-modal" aria-label="Cerrar">✕</button></div><div class="more-grid">${[['task','Tarea','tasks'],['transaction','Ingreso o gasto','wallet'],['note','Apunte','notes'],['reminder','Fecha importante','calendar'],['class','Clase','school'],['shopping','Elemento de compra','grid']].map(([type,label,symbol])=>`<button class="more-tile" data-modal="${type}"><span class="more-icon" data-symbol="${symbol}"></span><strong>${label}</strong><span class="tile-cta">Crear →</span></button>`).join('')}</div></section></div>`;
  updateIcons();
}
function closeModal(){modalRoot.innerHTML='';if(modalOpener?.isConnected)modalOpener.focus();modalOpener=null;}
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
  if(type==='class'&&values.end<=values.start){showToast('La hora de fin debe ser posterior a la hora de inicio.');return;}
  if(type==='class'&&state.classes.some(item=>item.id!==form.dataset.id&&Number(item.day)===Number(values.day)&&values.start<item.end&&values.end>item.start)){showToast('Ese horario se cruza con otra clase del mismo día.');return;}
  if(type==='grade'&&(Number(values.grade)<0||Number(values.grade)>5||(values.weight!==undefined&&(Number(values.weight)<1||Number(values.weight)>100)))){showToast('Revisa la nota (0 a 5) y el porcentaje (1 a 100).');return;}
  if(type==='grade'&&values.weight!==undefined&&(!values.weight||Number(values.weight)<1||Number(values.weight)>100)){showToast('Escribe un porcentaje entre 1 y 100.');return;}
  if(type==='grade'&&state.subjects.find(item=>item.id===values.subjectId)?.evaluationMode==='ufpso'&&values.stage!=='previa3'&&state.grades.some(entry=>entry.subjectId===values.subjectId&&entry.stage===values.stage&&entry.id!==form.dataset.id)){showToast('Ya existe esa previa o examen. Edita la evaluación existente.');return;}
  if(type==='subject'&&values.evaluationMode!==state.subjects.find(item=>item.id===form.dataset.id)?.evaluationMode&&state.grades.some(item=>item.subjectId===form.dataset.id)&&!confirm('Cambiar el tipo de evaluación puede cambiar el cálculo. Se conservarán las notas para que las revises. ¿Continuar?'))return;
  if(type==='goal'&&Number(values.current)>Number(values.target)){showToast('El progreso no puede superar la meta total.');return;}
  if(type==='wish'&&Number(values.saved)>Number(values.target)){showToast('Lo ahorrado no puede superar el precio o meta.');return;}
  if(type==='budget'){
    state.settings.monthlyBudget=Math.max(0,Number(values.monthlyBudget||0));for(const category of expenseCategories)state.budgets[category]=Math.max(0,Number(values[`budget-${category}`]||0));
  }else if(type==='wish-saving'){
    const wish=state.wishes.find(item=>item.id===form.dataset.id);if(wish)wish.saved=Math.min(Number(wish.target),Number(wish.saved||0)+Number(values.amount||0));
  }else{
    const collection=collectionFor[type],recordId=form.dataset.id;
    if(type==='transaction'||type==='wish'||type==='goal'||type==='habit'||type==='subject'||type==='grade'||type==='bill')for(const key of ['amount','target','current','saved','grade','weight','credits'])if(values[key]!==undefined&&values[key]!=='')values[key]=Number(values[key]);
    if(type==='bill'){values.paid=values.paid==='true';values.repeatMonthly=values.repeatMonthly==='true';}
    if(type==='class')values.day=Number(values.day);
    if(type==='note')values.updated=today();
    if(type==='task')values.done=state.tasks.find(t=>t.id===recordId)?.done||false;
    if(type==='habit'&&!recordId)values.logs={};
    const existing=recordId&&collection?state[collection].find(item=>item.id===recordId):null;
    if(type==='subject'&&existing&&state.grades.some(item=>item.subjectId===recordId)&&values.evaluationMode!==existing.evaluationMode)values.needsGradeReview=true;
    if(type==='grade'&&values.stage==='project'&&values.weight===undefined)values.weight=100;
    if(existing)Object.assign(existing,values);else if(collection)state[collection].push({id:uid(),...values});
  }
  save();closeModal();render();showToast(type==='budget'?'Presupuesto guardado.':'Cambios guardados.');
}

