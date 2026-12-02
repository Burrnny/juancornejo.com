// Dentro de la propuesta (/UMG/) la app se muestra solo como pantalla del teléfono:
// sin la guía lateral ni el marco, que los pone la página de la propuesta.
if (/[?&]embed=1/.test(location.search)) document.documentElement.classList.add('embed');
