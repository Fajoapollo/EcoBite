// MENÚ HAMBURGUESA
const boton = document.querySelector('.hamburguesa');
const menu = document.querySelector('#menu');
function cerrarMenu() {
  menu.classList.remove('abierto');
  boton.setAttribute('aria-expanded', 'false');
}
if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', cerrarMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });
}
// FORMULARIO DE PARTICIPACIÓN
const formulario = document.querySelector('#registro');
if (formulario) {
  formulario.addEventListener('submit', e => {
    e.preventDefault();
    document.querySelector('#mensaje').textContent = '¡Gracias por tu interés! Esta es una demostración; no se enviaron datos.';
    formulario.reset();
  });
}
