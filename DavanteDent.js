"use strict"; //al hacerlo estricto evito errores
const form = document.getElementById("FormCita"); //para encontrar el form de la cita

//Con esto cojo elementos del html usando el ID que les asigné:
const elId= document.getElementById("IDcita")
const elDia= document.getElementById("dia")
const elMes= document.getElementById("mes")
const elAño= document.getElementById("año")
const elHora= document.getElementById("hora")
const elMinutos= document.getElementById("minutos")

const elDNI= document.getElementById("DNI")
const elnombre= document.getElementById("nombre")
const elapellidos= document.getElementById("apellidos")
const eltelefono= document.getElementById("telefono")
const elfechaNac= document.getElementById("fechaNac")
const elobservaciones= document.getElementById("observaciones");

//botones, tabla y navegacion
const botonCancelar = document.getElementById("botonCancelar");
const botonLimpiar  = document.getElementById("botonLimpiar");
const cuerpoTabla   = document.getElementById("citas-cuerpo");

const apartadoFormulario = document.getElementById("apartadoFormulario");
const apartadoTabla = document.getElementById("apartadoTabla");
const botonCrearCita = document.getElementById("botonCrearCita");
const botonConsultarCita = document.getElementById("botonConsultarCita");

// botones crear y consultar cita
botonCrearCita.onclick = function() {
    apartadoFormulario.style.display = "block"; //esto muestra el formulario
    apartadoTabla.style.display = "none";      // la tabla se oculta
};

botonConsultarCita.onclick = function() {

    apartadoTabla.style.display = "block";      //asi enseña la tabla
    apartadoFormulario.style.display = "none";  //oculta el formulario (aqui no interesa)

    try{
    enseñarCitas();   //para ver los datos
    } catch(error) {
      console.error("Error al cargar las citas:", error);
    }
};

//hago esta "clave" para guardar datos
const claveStorage= "citasDentista";

//Aqui meto funciones de validacion

  function esDNIValido(dni) { //para validar el formato del DNI con 8 digitos y su letra 
  if (dni.length !== 9) {
    return false;
  }

  dni = dni.toUpperCase();

  for (let i = 0; i < 8; i++) {   // Compruebo los 8 primeros caracteres (números)
    if (dni[i] < "0" || dni[i] > "9") {
      return false;
    }
  }

  const letra = dni[8]; // Me aseguro de que el último carácter es una letra
  if (letra < "A" || letra > "Z") {
    return false;
  }

  return true;
}

function esDiaValido(dia) {
  const n = Number(dia);
  if (n < 1 || n > 31) return false; //para evitar meter numeros de dias que no existen
  return true;
}


function esMesValido(mes) {
  if (mes === "") return false;
  const n = Number(mes);
  if (!Number.isInteger(n)) return false;
  if (n < 1 || n > 12) return false;
  return true;
}

function esAñoValido(año) {
  if (año === "") return false;
  const n = Number(año);
  if (!Number.isInteger(n)) return false;
  if (n < 1910 || n > 2150) return false;
  return true;
}

function esHoraValida(hora) {
  if (hora === "") return false;
  const n = Number(hora);
  if (!Number.isInteger(n)) return false;
  if (n < 0 || n > 23) return false;
  return true;
}

function esMinutosValido(minutos) {
  if (minutos === "") return false;
  const n = Number(minutos);
  if (!Number.isInteger(n)) return false;
  if (n < 0 || n > 59) return false;
  return true;
}

function esNombreValido(nombre) {
  if (nombre.trim() === "") return false;
  return true;
}

function esApellidosValido(apellidos) {
  if (apellidos.trim() === "") return false;
  return true;
}

function esTelefonoValido(raw) {
  const cleaned = raw.replace(/[ \-]/g, "");
  return /^[0-9]{9}$/.test(cleaned);
}

function limpiarTelefono(raw) {
  return raw.replace(/[ \-]/g, "");
}

function esFechaNacValida(fechaNac) {
  if (fechaNac === "") return false;

  const hoy = new Date();
  const fn = new Date(fechaNac + "T00:00:00");

  if (fn > hoy) return false;
  return true;
}

//Incluyo funciones para los errores que puse en el html
function limpiarErrores() { 
  const ids = ["dia","mes","año","hora","minutos","nombre","apellidos","DNI","telefono","fechaNac","observaciones"];
  for (const id of ids) { //limpio el texto
    const msg = document.getElementById("error-" + id);
    if (msg) msg.textContent = "";
    const input = document.getElementById(id); //elimino la clase del inputo
    if (input) input.classList.remove("input-error");
  }
}

function setError(idCampo, texto) { //escribe mensaje en el campo como erroneo
  const msg = document.getElementById("error-" + idCampo);
  if (msg) msg.textContent = texto;
  const input = document.getElementById(idCampo);
  if (input) input.classList.add("input-error");
}

//añado el submit
 form.addEventListener("submit", (e) => {
  e.preventDefault();

//leo los valores (dentro del submit)
const dia = elDia.value;
const mes = elMes.value;
const año = elAño.value;
const hora = elHora.value;
const minutos = elMinutos.value;

const dni = elDNI.value;
const nombre = elnombre.value;
const apellidos = elapellidos.value;
const telefono = eltelefono.value;
const fechaNac = elfechaNac.value;
const observaciones = elobservaciones.value;

//uso las validaciones (dentro del submit)
limpiarErrores();

let ok = true;

if (!esDiaValido(dia)) { setError("dia", "Día inválido (1-31)."); ok = false; }
if (!esMesValido(mes)) { setError("mes", "Mes inválido (1-12)."); ok = false; }
if (!esAñoValido(año)) { setError("año", "Año inválido (1910-2150)."); ok = false; }
if (!esHoraValida(hora)) { setError("hora", "Hora inválida (0-23)."); ok = false; }
if (!esMinutosValido(minutos)) { setError("minutos", "Minutos inválidos (0-59)."); ok = false; }

if (!esDNIValido(dni.trim().toUpperCase())) { setError("DNI", "DNI inválido (8 números y letra)."); ok = false; }
if (!esNombreValido(nombre)) { setError("nombre", "Nombre obligatorio."); ok = false; }
if (!esApellidosValido(apellidos)) { setError("apellidos", "Apellidos obligatorios."); ok = false; }
if (!esTelefonoValido(telefono)) { setError("telefono", "Teléfono inválido (9 dígitos)."); ok = false; }
if (!esFechaNacValida(fechaNac)) { setError("fechaNac", "Fecha nacimiento inválida."); ok = false; }

if (!ok) return; //con esto si hay errores no se guarda


//obtengo citas (dentro del submit)
 let citas = obtenerCitas(); //obtengo las citas guardadas

//o bien creo o bien modifico (dentro del submit)
if (elId.value === "") {
  const citaNueva = {
    id: Date.now(),
    dia: Number(dia),
    mes: Number(mes),
    año: Number(año),
    hora: Number(hora),
    minutos: Number(minutos),
    dni: dni.trim().toUpperCase(),
    nombre: nombre.trim(),
    apellidos: apellidos.trim(),
    telefono: limpiarTelefono(telefono),
    fechaNac: fechaNac,
    observaciones: observaciones.trim()
  };
  citas.push(citaNueva);
} else {
  const idEditando = Number(elId.value);

  for (let i = 0; i < citas.length; i++) {
    if (citas[i].id === idEditando) {
      citas[i].dia = Number(dia);
      citas[i].mes = Number(mes);
      citas[i].año = Number(año);
      citas[i].hora = Number(hora);
      citas[i].minutos = Number(minutos);
      citas[i].dni = dni.trim().toUpperCase();
      citas[i].nombre = nombre.trim();
      citas[i].apellidos = apellidos.trim();
      citas[i].telefono = limpiarTelefono(telefono);
      citas[i].fechaNac = fechaNac;
      citas[i].observaciones = observaciones.trim();
      break;
    }
  }
}
//Se guarda y se limpia
 guardarCitas(citas);
 enseñarCitas();
 form.reset(); //resetea el formulario 
 restablecerFormulario();
});

botonCancelar.addEventListener("click", () => { //para cancelar la propia edicion
  restablecerFormulario();
  limpiarErrores();
  form.reset();
  elId.value = "";
});

botonLimpiar.addEventListener("click", () => { //para limpiar el formulario
  limpiarErrores();
  form.reset();
  restablecerFormulario();
  elId.value = "";
});

function guardarCitas(citas) { //guardo las citas en la cookie
  const json = JSON.stringify(citas); //convierto el array de objetos en cadena de texto
  const d = new Date(); //con esto creo un objeto fecha en el momento 
  d.setTime(d.getTime() + (240 * 24 * 60 * 60 * 1000)); //para q dure 240 dias, que da de sobra para que el profesor en cuestion pueda corregir el trabajo
  const expires = "expires=" + d.toUTCString(); //lo traduce al formato de las cookies
  document.cookie = claveStorage + "=" + encodeURIComponent(json) + ";" + expires + ";path=/"; //con (json) guarda los datos, (claveStorage) para el nombre , (expires) para la caducidad en la fecha y el path=/ es para que funcione en toda la web
} 

function obtenerCitas() { //obtengo las citas
  const nombreC = claveStorage + "="; //para el texto a bsuacr
  const ca = document.cookie.split(';'); // cojo todas la cookies separadas por ; y creo una lista con cookies individuales
  
  for (let i = 0; i < ca.length; i++) { //bucle para recorrer la lista
    let c = ca[i].trim(); //con trim se borran los espacios blancos del pricnipio y final, es esencial para las cookies porq si no la aplicaiconpodria pensar q no hay nad aguardado
    if (c.indexOf(nombreC) === 0) { //para comprobar q la cookie tiene el nombre de la aplicacion q estoy haciendo
      const valorCookie = decodeURIComponent(c.substring(nombreC.length, c.length)); //con esto me quedo con los datos, el decodeURIComponent desbloque alos caracteres especiales
      return JSON.parse(valorCookie); //convierto el texto recuperado en un array y asi la tabla lo puede mostrar
    }
  }
  return []; // asi si no hay cookie se devuelve vacio el array
}

//Ahora muestro la tabla
function enseñarCitas() {
  const citas = obtenerCitas();
  cuerpoTabla.innerHTML = "";

  if (citas.length === 0) {
    const tr = document.createElement("tr"); //esto crea una fila y le da un id (justo abajo)
    tr.id = "filavacia";
    const td = document.createElement("td"); //crea una celda
    td.colSpan = 8; //especifico q ocupe las 8 columnas
    td.textContent = "dato vacio";
    tr.appendChild(td); //meto el td dentro del tr
    cuerpoTabla.appendChild(tr); //meto el tr dentro de la tabla
    return;
  }

for (let i = 0; i < citas.length; i++) { //con este bucle recorro todas las citas y creo una fila para cada una
    const c = citas[i]; //c es una cita cocnreta del array
    const tr = document.createElement("tr");

//Lo siguiente constituye una fila de la tabla para los datos de una cita
    //Cita Nº
    const tdNum = document.createElement("td");
    tdNum.textContent = String(i + 1); //escribe el nº de la cita gracias al indice del bucle  for
    tr.appendChild(tdNum); //con appendChild meto un elemento dentro del otro

    //Fecha y hora (en mi html puse fecha y hora en una columna th)
    const tdFecha = document.createElement("td");
    tdFecha.textContent = obtenerFechaHora(c);
    tr.appendChild(tdFecha);

    // Paciente
    const tdPaciente = document.createElement("td");
    tdPaciente.textContent = c.apellidos + ", " + c.nombre;
    tr.appendChild(tdPaciente);

    // DNI
    const tdDni = document.createElement("td");
    tdDni.textContent = c.dni;
    tr.appendChild(tdDni);

    // Teléfono
    const tdTel = document.createElement("td");
    tdTel.textContent = c.telefono;
    tr.appendChild(tdTel);

    // Nacimiento (por defecto salia el formato AAAA-MM-DD y busque como cambiarlo a DD-MM-AAAA porq es lo acostumbrado en España)
    const tdNac = document.createElement("td");
    let fechaOriginal = c.fechaNac; //con esto cojo la fecha original (formato aaaa-mm-dd)
    let año = fechaOriginal.substring(0,4); //recorto a mano las 4 primeras letras contando posiciones
    let mes = fechaOriginal.substring(5,7); //igual pero letras de la posicion 5 a 7
    let dia = fechaOriginal.substring(8,10); //igual pero con las 2 ultimas letras

    tdNac.textContent = dia + "-" + mes + "-" + año; //en vez de poner tdNac.textContent=c.fechaNac como puse al principio, claro
    tr.appendChild(tdNac);

    // Observaciones
    const tdObs = document.createElement("td");
    tdObs.textContent = c.observaciones;
    tr.appendChild(tdObs);

//con todo esto hago la columna "acciones" en la tabla para q sea interactiva
 const tdAcc = document.createElement("td");

    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", () => {
      editarCita(c.id);
    });

    const botonBorrar = document.createElement("button");
    botonBorrar.type = "button";
    botonBorrar.textContent = "Borrar";
    botonBorrar.addEventListener("click", () => {
      borrarCita(c.id);
    });

    tdAcc.appendChild(botonEditar);
    tdAcc.appendChild(document.createTextNode(" "));
    tdAcc.appendChild(botonBorrar);

    tr.appendChild(tdAcc);
    cuerpoTabla.appendChild(tr);
  }
}

function obtenerFechaHora(c) { //recordatorio: la c es una cita del array 
  const dia = String(c.dia).padStart(2, "0");
  const mes = String(c.mes).padStart(2, "0");
  const año = String(c.año);

  const hora = String(c.hora).padStart(2, "0");
  const minutos = String(c.minutos).padStart(2, "0");

  return dia + "/" + mes + "/" + año + " " + hora + ":" + minutos; //devuelve un texto montado como he indicado
}

//funcion para editar
function editarCita(id) { 
  const citas = obtenerCitas();

  for (let i = 0; i < citas.length; i++) { //con el bucle for busco la cita con el id
    if (citas[i].id === id) {
      const c = citas[i]; //guarda la cita encontrada en c, asi no tengo q poner todo el rato citas[i] cada 2x3

      elId.value = String(c.id);

      elDia.value = c.dia;
      elMes.value = c.mes;
      elAño.value = c.año;
      elHora.value = c.hora;
      elMinutos.value = c.minutos;

      elDNI.value = c.dni;
      elnombre.value = c.nombre;
      elapellidos.value = c.apellidos;
      eltelefono.value = c.telefono;
      elfechaNac.value = c.fechaNac;
      elobservaciones.value = c.observaciones;

      botonCancelar.style.display = "inline-block"; //muestra el boton cancelar
      limpiarErrores();
      break; //para que no siga recorriendo el array si se ha encontrado la cita
    }
  } //con esto de abajo consigo que al darle a editar me lleve al formulario
  apartadoFormulario.style.display = "block";
  apartadoTabla.style.display = "none";
}

//funcion para borrar
function borrarCita(id) { //para eliminar citas concretas
  const citas = obtenerCitas();
  const nuevas = []; //crea un array nuevo vacio

  for (let i = 0; i < citas.length; i++) { //recorro y copia todas las citas menos las q tenga el id en cuestion para q se borre
    if (citas[i].id !== id) {
      nuevas.push(citas[i]);
    }
  }

  guardarCitas(nuevas);
  enseñarCitas();

  if (elId.value !== "" && Number(elId.value) === id) { //en esta parte si estaba editando la cita que he borrado se limpia todo y evito errores
    restablecerFormulario();
    form.reset();
    elId.value = "";
    limpiarErrores();
  }
}

//con esta funcion el formulario se deja como al principio
function restablecerFormulario() { 
  botonCancelar.style.display = "none";
  elId.value = "";
}

//llamo a enseñarCitas
enseñarCitas();

