// Monta el encabezado, la navegación y los avisos antes de iniciar la aplicación.
const loaderScript = document.currentScript;
const jsDirectory = new URL('./', loaderScript.src);
const projectDirectory = new URL('../', jsDirectory);
const parts = [
  ['#header-slot', 'components/header.html'],
  ['#footer-slot', 'components/bottom-nav.html'],
  ['#overlays-slot', 'components/overlays.html']
];
const fallbacks = {
  '#header-slot': '<header class="topbar"><div class="topbar-date" id="topbar-date"></div><div class="topbar-actions"><button class="icon-button" id="search-toggle" aria-label="Buscar"><span data-symbol="search"></span></button><button class="icon-button" data-action="notifications" aria-label="Notificaciones"><span data-symbol="bell"></span><span class="notification-count" id="notification-count" aria-hidden="true"></span></button><button class="icon-button theme-toggle" id="theme-toggle" data-action="toggle-theme" aria-label="Cambiar tema"><span data-symbol="sun"></span></button><button class="avatar avatar-small" id="top-avatar" data-page="settings" aria-label="Ajustes">J</button></div></header>',
  '#footer-slot': '<nav class="bottom-nav" aria-label="Todas las secciones"><button class="mode-arrow" data-action="scroll-modes" data-direction="-1" aria-label="Secciones anteriores">‹</button><div class="bottom-mode-track" id="mode-track"><button class="mode-link" data-page="home"><span data-symbol="home"></span><small>Inicio</small></button><button class="mode-link" data-page="tasks"><span data-symbol="tasks"></span><small>Tareas</small></button><button class="mode-link" data-page="expenses"><span data-symbol="wallet"></span><small>Finanzas</small></button><button class="mode-link" data-page="study"><span data-symbol="school"></span><small>Universidad</small></button><button class="mode-link" data-page="schedule"><span data-symbol="calendar"></span><small>Horario</small></button><button class="mode-link" data-page="grades"><span data-symbol="habits"></span><small>Notas</small></button><button class="mode-link" data-page="calendar"><span data-symbol="event"></span><small>Calendario</small></button><button class="mode-link" data-page="notes"><span data-symbol="notes"></span><small>Apuntes</small></button><button class="mode-link" data-page="habits"><span data-symbol="habits"></span><small>Hábitos</small></button><button class="mode-link" data-page="pomodoro"><span data-symbol="timer"></span><small>Pomodoro</small></button><button class="mode-link" data-page="personal"><span data-symbol="heart"></span><small>Personal</small></button><button class="mode-link" data-page="settings"><span data-symbol="settings"></span><small>Ajustes</small></button></div><button class="mode-arrow" data-action="scroll-modes" data-direction="1" aria-label="Secciones siguientes">›</button><button class="nav-add" data-action="open-quick" aria-label="Crear"><span data-symbol="plus"></span></button><button class="fixed-more" data-page="more"><span data-symbol="grid"></span><small>Más</small></button></nav>',
  '#overlays-slot': '<div id="modal-root"></div><div id="toast" class="toast" role="status" aria-live="polite"></div>'
};

Promise.all(parts.map(async ([selector, file]) => {
  const slot = document.querySelector(selector);
  try {
    const response = await fetch(new URL(file, projectDirectory));
    if (!response.ok) throw new Error('HTTP ' + response.status + ' en ' + file);
    slot.innerHTML = await response.text();
  } catch (error) {
    console.warn('Usando el componente integrado para ' + file, error);
    slot.innerHTML = fallbacks[selector];
  }
})).then(() => {
  const app = document.createElement('script');
  app.src = new URL('./app.js', jsDirectory);
  document.body.append(app);
}).catch(error => {
  document.body.innerHTML = '<main style="font:16px system-ui;padding:2rem;max-width:40rem;margin:auto"><h1>No se pudo abrir el panel</h1><p>Abre esta carpeta con un servidor local como Live Server en Visual Studio Code. El navegador no carga los componentes desde una dirección file://.</p><p class="muted"></p></main>';
  console.error(error);
});
