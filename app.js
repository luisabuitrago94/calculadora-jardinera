const $ = (id) => document.getElementById(id);
const numberFormat = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const moneyFormat = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const inputIds = ['length', 'width', 'height', 'holes', 'diameter', 'quantity'];
function fmtArea(value) { return numberFormat.format(value); }
function fmtM2(cm2) { return numberFormat.format(cm2 / 10000) + ' m²'; }
function fmtMoney(value) { return '$' + moneyFormat.format(Math.round(value)); }
function positiveValue(id, label, integer = false, allowZero = false) {
  const field = $(id).closest('.field');
  const error = $(id + '-error');
  const value = Number($(id).value);
  let message = '';
  if (!Number.isFinite(value) || $(id).value.trim() === '') message = 'Ingresa un valor numérico.';
  else if (allowZero ? value < 0 : value <= 0) message = allowZero ? 'El valor no puede ser negativo.' : `${label}: usa un número mayor que cero.`;
  else if (integer && !Number.isInteger(value)) message = 'Ingresa un número entero.';
  if (field) field.classList.toggle('invalid', Boolean(message));
  if (error) error.textContent = message;
  return message ? null : value;
}
function readModel() {
  const l = positiveValue('length', 'Largo');
  const w = positiveValue('width', 'Ancho');
  const h = positiveValue('height', 'Alto');
  const holes = positiveValue('holes', 'Orificios', true, true);
  const diameter = positiveValue('diameter', 'Diámetro', false, true);
  if ([l,w,h,holes,diameter].some(v => v === null)) return null;
  const gross = l*w + 2*l*h + 2*w*h;
  const removed = holes * Math.PI * (diameter/2) ** 2;
  return {l,w,h,holes,diameter,gross,removed,net:Math.max(0,gross-removed)};
}
function updateModel() {
  const m = readModel();
  if (!m) return;
  $('gross-cm').textContent = fmtArea(m.gross); $('gross-m').textContent = fmtM2(m.gross);
  $('holes-cm').textContent = fmtArea(m.removed); $('holes-m').textContent = fmtM2(m.removed);
  $('net-cm').textContent = fmtArea(m.net); $('net-m').textContent = fmtM2(m.net);
  $('report-dimensions').textContent = `${numberFormat.format(m.l)} × ${numberFormat.format(m.w)} × ${numberFormat.format(m.h)} cm`;
  $('report-gross').textContent = `${fmtArea(m.gross)} cm²`; $('report-gross-m').textContent = fmtM2(m.gross);
  $('report-holes').textContent = `${fmtArea(m.removed)} cm²`; $('report-holes-m').textContent = fmtM2(m.removed);
  $('report-net').textContent = `${fmtArea(m.net)} cm²`; $('report-net-m').textContent = fmtM2(m.net);
  $('material-saved').textContent = `${fmtArea(m.net * .05)} cm²`;
}
function updateCosts() {
  const q = positiveValue('quantity', 'Cantidad', true);
  if (q === null) return;
  const total = 50000 + 37000*q;
  $('total-cost').textContent = fmtMoney(total);
  $('avg-cost').textContent = fmtMoney(total/q);
  $('report-quantity').textContent = `${q} ${q === 1 ? 'jardinera' : 'jardineras'}`;
  $('report-total').textContent = `${fmtMoney(total)} COP`;
}
function activateSection(sectionId, updateHash = false) {
  const id = document.getElementById(sectionId) ? sectionId : 'modelo';
  document.querySelectorAll('.page-section').forEach(section => section.classList.toggle('active', section.id === id));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.section === id));
  const active = document.querySelector(`.nav-link[data-section="${id}"]`);
  $('crumb-current').textContent = active ? active.textContent.trim().replace(/^\d+/, '').trim().toUpperCase() : 'MODELO GEOMÉTRICO';
  if (updateHash && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  window.scrollTo({top:0, behavior:'smooth'});
}
inputIds.forEach(id => $(id).addEventListener('input', () => { updateModel(); updateCosts(); }));
document.querySelectorAll('.nav-link, .brand').forEach(link => link.addEventListener('click', event => {
  const target = link.getAttribute('href').slice(1);
  if (!document.getElementById(target)) return;
  event.preventDefault(); activateSection(target, true);
}));
window.addEventListener('popstate', () => activateSection(location.hash.slice(1)));
$('print-button').addEventListener('click', () => { updateModel(); updateCosts(); window.print(); });
updateModel(); updateCosts(); activateSection(location.hash.slice(1) || 'modelo');
