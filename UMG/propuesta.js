// Propuesta UMG: escala de los teléfonos y reinicio de las demos.
(function () {
  const root = document.documentElement;

  // Que el teléfono quepa en alto en una laptop y en ancho en un celular.
  // 70 px = márgenes de la página (24 + 24) y el marco del teléfono (11 + 11).
  function fit() {
    const W = root.clientWidth, H = root.clientHeight;
    const s = Math.max(0.5, Math.min(1, (H - 150) / 844, (Math.min(W, 1120) - 70) / 390));
    root.style.setProperty('--s', s.toFixed(3));
  }
  fit();
  window.addEventListener('resize', fit);
  // No todos los cambios de tamaño disparan 'resize' (rotación tardía, emulación).
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(root);

  // Las demos guardan todo en memoria: recargar el iframe las deja como al principio.
  document.addEventListener('click', function (e) {
    const b = e.target.closest('[data-reset]');
    if (!b) return;
    const f = document.getElementById(b.getAttribute('data-reset'));
    if (f) f.src = f.src;
  });
})();
