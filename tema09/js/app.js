/*
  Tarea 9 · DWEC · Justo Cenit Ruiz
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.querySelector('#btnPropiedad');
btnPropiedad.onclick = () =>{
  anotar1('propiedad .onclick', 'primer manejador');
};
btnPropiedad.onclick = () =>{
  anotar1('propiedad .onclick', 'segundo manejador (el primero ya no esta)');
};


const btnListener = document.querySelector('#btnListener');
btnListener.addEventListener('click', () => {
  anotar1('addEventListener', 'primer manejador');
});
btnListener.addEventListener('click', () => {
  anotar1('addEventListener', 'segundo manejador');
});


const btnUnaVez = document.querySelector('#btnUnaVez');
btnUnaVez.addEventListener('click', (e) =>{
  anotar1('once: true', 'solo responde al primer click');
  e.currentTarget.textContent = 'Ya no responde';
  console.log('Ejercicio 1. btnUnaVez -> target:', e.target, '| currentTarget', e.currentTarget);
}, {once:true});

function limpiarRegistro1() {
  registro1.textContent = "";
}

const limpiar1 = document.querySelector('#limpiar1');
limpiar1.addEventListener('click', () =>{
  limpiarRegistro1();
  console.log('Ejercicio 1. Registro limpio');
});



// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2 · keydown en #teclas -> key: "${e.key}", code: "${e.code}", shift: ${e.shiftKey}`);
});

soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /^[0-9]$/.test(e.key);

  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.warn(`Ejercicio 2 · bloqueada tecla "${e.key}" en #soloCifras`);
  } else {
    aviso2.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    document.querySelector("#registro3").textContent = "";
    teclas.value = "";
    tecla.textContent = "-";
    codigo.textContent = "-";
    console.log("Ejercicio 2 · atajo Escape ejecutado: registros y #teclas limpiados");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked){
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio"){
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}


function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex" , "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const botonBorrar = document.createElement("button");
  botonBorrar.type = "button";
  botonBorrar.classList.add("btn-close");
  botonBorrar.setAttribute("aria-label", "Borrar");

  li.append(span, botonBorrar);
  ideas.append(li);
}


const formIdea = document.querySelector("#formIdea");

formIdea.addEventListener("submit", (e) =>{
  e.preventDefault();
  const texto = idea.value.trim();

  if (texto === ""){
    idea.classList.add("is-invalid");
    console.warn("Ejercicio 4. Intento de añadir una idea vacia");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
  console.log(`Ejercicio 4. idea añadida: "${texto}"`);
});

idea.addEventListener("input", () =>{
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) =>{
  const li = e.target.closest("li");
  if (li === null){
    return;
  }

  if (e.target.classList.contains("btn-close")){
    li.remove();
    console.log("Ejercicio 4. Idea borrada por delegacion");
  }else{
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4. idea tachada o destachada por delegacion");
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                     // ya está hecha: es el modelo
  
  cp: /^(?:0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  
  
  telefono: /^[6789][0-9]{8}$/,
  
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPQRSTVWXYZ]{3}$/i,

  correo: /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/
};


const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  if (!regla){
    return;
  }

  patron.textContent = String(regla);
  const valor = campo.value.trim();

  if (valor === ""){
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const esValido = regla.test(valor);
  campo.classList.toggle("is-valid", esValido);
  campo.classList.toggle("is-invalid", !esValido);
  console.log(`Ejercicio 5. Campo #${campo.id} -> "${valor}" valido: ${esValido}`);
});


const btnOcultar = document.querySelector("#ocultar");
const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");

btnOcultar.addEventListener("click", () =>{
  const regexTel = /[6789][0-9]{8}/g;
  const contenido = texto5.value;
  const coincidencias = contenido.match(regexTel);
  const total = coincidencias === null ? 0 : coincidencias.length;

  resultado5.textContent = contenido.replace(regexTel, "*********");
  aviso5.textContent = `Telefonos ocultados: ${total}`;
  console.log(`Ejercicio 5. Telefonos ocultados: ${total}`);
})

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  if (document.cookie === "") {
    return null;
  }
  const prefijo = `${nombre}=`;
  const encontrada = document.cookie.split("; ").find((parte) => parte.startsWith(prefijo));
  if (!encontrada) {
    return null;
  }
  return decodeURIComponent(encontrada.slice(prefijo.length));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombreGuardado = leerCookie("nombre");
  const temaGuardado = leerCookie("tema");
  const temaActual = temaGuardado === "oscuro" ? "oscuro" : "claro";

  aplicarTema(temaActual);
  document.querySelector("#temaOscuro").checked = temaActual === "oscuro";
  document.querySelector("#temaClaro").checked = temaActual === "claro";

  nombre6.value = nombreGuardado ?? "";

  const saludo = document.querySelector("#saludo");
  if (nombreGuardado) {
    saludo.textContent = `Hola, ${nombreGuardado}. Tu tema es el ${temaActual}.`;
  } else {
    saludo.textContent = "No hay preferencias guardadas.";
  }

  const verCookies = document.querySelector("#verCookies");
  verCookies.textContent = document.cookie === "" ? "(vacío)" : document.cookie;

  console.log("Ejercicio 6 · preferencias mostradas:", { nombreGuardado, temaActual, cookies: document.cookie });
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const valorNombre = nombre6.value.trim();

  if (valorNombre === "") {
    nombre6.classList.add("is-invalid");
    console.warn("Ejercicio 6 · intento de guardar preferencias sin nombre");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const temaMarcado = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", valorNombre);
  guardarCookie("tema", temaMarcado);
  mostrarPreferencias();
  console.log(`Ejercicio 6 · guardadas cookies nombre="${valorNombre}" y tema="${temaMarcado}"`);
});

nombre6.addEventListener("input", () => {
  nombre6.classList.remove("is-invalid");
});

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  nombre6.classList.remove("is-invalid");
  formPrefs.reset();
  mostrarPreferencias();
  console.log("Ejercicio 6 · preferencias borradas");
});

mostrarPreferencias();
