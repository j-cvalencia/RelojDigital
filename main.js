let modo = document.querySelector('#modo');
const diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const mesesDelAño = [
  "Enero", 
  "Febrero", 
  "Marzo", 
  "Abril", 
  "Mayo", 
  "Junio", 
  "Julio", 
  "Agosto", 
  "Septiembre", 
  "Octubre", 
  "Noviembre", 
  "Diciembre"
];

function actualizarDatos() {
  let actual = new Date();

  let dia = diasSemana[actual.getDay()];
  let fecha = actual.getDate().toString().padStart(2, '0');
  let mes = mesesDelAño[actual.getMonth()];
  let año = actual.getFullYear().toString().padStart(2, '0');

  document.querySelector('#dia').innerText = dia;
  document.querySelector('#fecha').innerText = fecha;
  document.querySelector('#mes').innerText = mes;
  document.querySelector('#año').innerText = año;

  let horas = actual.getHours().toString().padStart(2, '0');
  let minutos = actual.getMinutes().toString().padStart(2, '0');
  let segundos = actual.getSeconds().toString().padStart(2, '0');

  document.querySelector('#horas').innerText = horas;
  document.querySelector('#minutos').innerText = minutos;
  document.querySelector('#segundos').innerText = segundos;
}
function cambiarModo() {
  document.body.classList.toggle('oscuro');
  document.querySelector('#informacion').classList.toggle('oscuro');
  document.querySelector('#modo').classList.toggle('oscuro');
}
actualizarDatos();
setInterval(actualizarDatos, 1000);

modo.addEventListener('click', cambiarModo);