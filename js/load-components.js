// Monta el encabezado, la navegación y los avisos antes de iniciar la aplicación.
const loaderScript = document.currentScript;
const jsDirectory = new URL('./', loaderScript.src);
const projectDirectory = new URL('../', jsDirectory);
const parts = [
  ['#sidebar-slot', 'components/sidebar.html'],
  ['#header-slot', 'components/header.html'],
  ['#footer-slot', 'components/bottom-nav.html'],
  ['#overlays-slot', 'components/overlays.html']
];

Promise.all(parts.map(async ([selector, file]) => {
  const response = await fetch(new URL(file, projectDirectory));
  if (!response.ok) throw new Error('No se pudo cargar ' + file);
  document.querySelector(selector).innerHTML = await response.text();
})).then(() => {
  const app = document.createElement('script');
  app.src = new URL('./app.js', jsDirectory);
  document.body.append(app);
}).catch(error => {
  document.body.innerHTML = '<main style="font:16px system-ui;padding:2rem;max-width:40rem;margin:auto"><h1>No se pudo abrir el panel</h1><p>Abre esta carpeta con un servidor local como Live Server en Visual Studio Code. El navegador no carga los componentes desde una dirección file://.</p><p class="muted"></p></main>';
  console.error(error);
});
