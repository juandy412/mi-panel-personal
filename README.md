# Mi panel personal · proyecto organizado

Panel para una sola persona, hecho con HTML, CSS y JavaScript sin frameworks ni servidor de datos. Los registros se guardan en el navegador mediante localStorage.

## Funciones incluidas

- **Finanzas**: balance mensual, presupuesto, gastos por categoría, gráfica de seis meses, comparación con el mes anterior y movimientos editables con filtros.
- **Universidad**: materias con docente y salón, horario por día, notas ponderadas por actividad y apuntes por materia.
- **Vida diaria**: pagos con fecha y estado, lista de compras, deseos de ahorro y fechas importantes.
- **Inicio**: resumen compacto de tareas, siguiente clase, finanzas y acceso al espacio universitario.

La sección académica es un organizador personal: no se conecta ni importa notas desde la universidad. El acceso al SIA UFPSO abre el portal oficial en otra pestaña. Las calificaciones incluyen la escala 0–5, nota mínima 3,0, cálculo referencial 70/30 para materias teóricas y el promedio ponderado por créditos cuando estos están registrados. Confirma el tipo de curso y sus criterios con cada docente: la práctica y algunos proyectos pueden tener reglas distintas.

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
- **icon.svg**: logo de Mi Panel Personal; el manifiesto define el nombre de instalación y los tamaños del icono.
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
- **js/app.js**: navegación, lógica de las pantallas, almacenamiento local e interacciones.

El calendario permite añadir festivos como eventos; aún no importa automáticamente la lista oficial de un país. El proyecto comienza sin registros de ejemplo. Agrega tus datos reales desde cada pantalla. Cada dispositivo guarda su propia copia; usa Ajustes para exportar o importar un respaldo. Al subir una actualización a GitHub Pages, puede ser necesario quitar el icono instalado y volver a añadirlo para que el celular recoja el nombre y el logo nuevos.
