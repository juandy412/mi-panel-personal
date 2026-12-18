# Mi panel personal · proyecto organizado

Panel para una sola persona, hecho con HTML, CSS y JavaScript sin frameworks ni servidor de datos. Los registros se guardan en el navegador mediante localStorage.

## Funciones incluidas

- **Finanzas**: balance mensual, presupuesto, gastos por categoría, gráfica de seis meses, comparación con el mes anterior y movimientos editables con filtros.
- **Universidad**: materias, docentes, salones, créditos, horario, calificaciones y apuntes por materia.
- **Vida diaria**: pagos con fecha y estado, lista de compras, deseos de ahorro y fechas importantes.
- **Inicio**: resumen compacto de tareas, siguiente clase, finanzas y acceso al espacio universitario.
- Los formularios se ajustan al alto visible del celular, mantienen Guardar y Cancelar accesibles y permiten marcar avisos de clase.
- El calendario señala pagos; las previas de calificación se registran una vez cada una y se promedian por igual (70% entre tres previas y 30% examen final).
- Si una copia anterior tenía varias notas en la misma previa, la app las promedia en una sola entrada y conserva las entradas originales en `gradeArchive` dentro de la copia exportada.

La sección académica es un organizador personal y no importa notas desde la universidad. El acceso al SIA UFPSO abre el portal oficial. El Estatuto Estudiantil (Acuerdo 051 de 2019), artículos 120–122, describe la escala y aproximación numérica, el cálculo para materias teóricas y teórico-prácticas y las tres evaluaciones que componen la nota previa. La app usa esas reglas solo como referencia: el esquema de cada asignatura puede variar, así que confirma con tu docente y en el SIA. [Consulta el Estatuto oficial](https://ufpso.edu.co/media/contenido/dependencias/coordinaci%C3%B3n%20de%20pasant%C3%ADas%20/acuerdo%20no.%2051%20del%2013%20de%20septiembre%20de%202019%20%281%29_compressed.pdf).

El pénsum no viene precargado porque Ingeniería de Sistemas tiene planes curriculares distintos. Registra las materias, créditos, docentes y salones que aparecen en tu matrícula/SIA.

## Abrirlo en Visual Studio Code

1. Descomprime el ZIP del proyecto.
2. En Visual Studio Code elige **Archivo → Abrir carpeta** y selecciona la carpeta del proyecto.
3. Instala la extensión **Live Server** si aún no la tienes.
4. Haz clic derecho en **index.html** y elige **Open with Live Server**.

Los componentes HTML se cargan con fetch, así que no abras index.html directamente con file://. Para instalarlo en el celular, publícalo luego en un sitio HTTPS. La PWA incluye manifiesto y service worker.

## Dónde cambiar cada cosa

- **components/header.html**: fecha, búsqueda y controles superiores.
- **components/bottom-nav.html**: menú inferior desplazable, botón crear y acceso fijo a Más.
- **components/overlays.html**: raíz de modales y mensajes.
- **icon.svg** y **icons/**: logo y versiones de icono para Android/iPhone; **manifest.json** define el nombre de instalación.
- **css/01-tokens.css**: colores y tema claro/oscuro.
- **css/02-base.css**: tipografía y estilos básicos.
- **css/03-layout.css**: estructura general y navegación.
- **css/04-components.css**: tarjetas, botones, chips y componentes compartidos.
- **css/05-home.css**: estilos de Inicio.
- **css/06-records-calendar.css**: tareas, gastos y calendario.
- **css/07-study.css**: estudio, materias y notas.
- **css/08-other-tools.css**: hábitos, Pomodoro y herramientas personales.
- **css/09-forms.css**: formularios, modales y avisos.
- **css/10-responsive.css**: adaptación a celular y computador.
- **js/load-components.js**: monta los fragmentos HTML reutilizables.
- **js/modules/01-base-y-datos.js**: estado, almacenamiento y funciones compartidas.
- **js/modules/02-pantallas.js**: contenido de las pantallas.
- **js/modules/03-formularios.js**: formularios y ventanas emergentes.
- **js/modules/04-interacciones.js**: botones, navegación y arranque.
- **js/modules/**: la aplicación se inicia con los cuatro módulos que carga `js/load-components.js`; no se necesita un archivo JavaScript duplicado.

El paquete incluye un icono de libro abierto con circuitos digitales (SVG y PNG de 192, 512, adaptable y Apple Touch), nombre instalable ‘Mi Panel Personal’ y aviso para aplicar actualizaciones del service worker. La entrada suave anima solo el contenido, no el logo. El primer splash del icono lo muestra el sistema operativo y no se puede quitar desde la página. El aviso del día anterior a una clase se programa para las 20:00. Las alarmas del archivo .ics incluyen clases, tareas, pagos y fechas; su funcionamiento depende de la app de calendario que lo importe. El Pomodoro puede sonar, vibrar y mostrar una notificación mientras la PWA esté activa o cuando se reanude; sin servidor no funciona con la app totalmente cerrada.

El calendario permite cargar los 18 festivos nacionales de Colombia, incluidos Jueves y Viernes Santo; revisa los eventos antes de usarlos. El proyecto comienza sin registros de ejemplo. Agrega tus datos reales desde cada pantalla. Cada dispositivo guarda su propia copia en `localStorage` con la clave `mi-panel-organizacion-v2`; usa Ajustes para exportar o importar un respaldo. La app conserva los datos al actualizarse. Al publicar una nueva versión, abre la PWA y toca **Actualizar** cuando aparezca el aviso; el service worker cambia de versión para descargar los archivos nuevos. El service worker actual usa `mi-panel-static-v17`. Si no aparece, cierra la aplicación instalada, abre el sitio en el navegador y recarga. Borrar los datos del sitio fuerza una instalación limpia, pero también borra los datos de `localStorage`: exporta antes un respaldo. En Chrome Android se pueden quitar los datos del sitio desde los controles del sitio. En iPhone, los datos de Safari están en **Ajustes → Apps → Safari → Avanzado → Datos de sitios web**; elimina los datos del dominio y vuelve a abrirlo en Safari antes de añadir otra vez el acceso a inicio.
