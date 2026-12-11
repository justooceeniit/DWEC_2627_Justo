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

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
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
// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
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

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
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

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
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

// TODO: crea un <li> como los del HTML (copia sus clases) con un <span class="flex-grow-1"> para el texto y un
//       <button type="button" class="btn-close" aria-label="Borrar">, y añádelo a #ideas.
//       Ojo: sin addEventListener. De los clics ya se encarga la lista.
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

// TODO: submit de #formIdea: cancela el envío. Si #idea está vacía (trim), márcala con "is-invalid" (el aviso ya
//       está en el HTML) y no sigas. Si no, quítale "is-invalid", llama a crearIdea(), vacía el formulario con
//       e.target.reset() y llama a actualizarTotal().
//       Y al escribir en #idea (evento input), quítale "is-invalid".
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
// TODO: la delegación. UN solo manejador de click en #ideas, no uno en cada <li>:
//       · const li = e.target.closest("li"); si es null, no hagas nada;
//       · si lo pulsado (e.target) tiene la clase "btn-close", borra el li con remove();
//       · si no, alterna en el li las clases "text-decoration-line-through" y "text-body-secondary";
//       · al final, actualizarTotal().
//       Comprueba que funciona igual con las dos ideas del HTML que con las que añades.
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

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                     // ya está hecha: es el modelo
  
  // TODO: cp: cinco cifras y, al principio, una provincia de 01 a 52. Pista: tres posibilidades
  //       entre paréntesis y separadas por | : 0 y una cifra de 1 a 9, de 1 a 4 y cualquier cifra, 5 y de 0 a 2.
  
  cp: /^(?:0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  
  // TODO: telefono: nueve cifras; la primera, 6, 7, 8 o 9.
  
  telefono: /^[6789][0-9]{8}$/,
  
  // TODO: matricula: cuatro cifras, un espacio opcional (?) y tres consonantes, sin vocales, Ñ ni Q.
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPQRSTVWXYZ]{3}$/i,
  // TODO: correo: algo, una @, algo, un punto y al menos dos letras al final ({2,}, no {2,4}).
  //       Constrúyela por partes y pruébala en regex101.com antes de ponerla aquí.
  correo: /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/
};

// TODO: delegación otra vez. UN solo manejador del evento input en #comprobador (el input de los campos sube):
//       · el campo es e.target y su expresión, REGLAS[e.target.id];
//       · escribe la expresión en #patron con String();
//       · si el valor (trim) está vacío, quita "is-valid" e "is-invalid" y no sigas;
//       · si no, compruébalo con test() y pon "is-valid" o "is-invalid" (classList.toggle con segundo parámetro).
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
// TODO: clic en #ocultar, con la expresión /[6789][0-9]{8}/g (la g: todas las coincidencias, no solo la primera):
//       · match() sobre el texto de #texto5 para contar los teléfonos (ojo: devuelve null si no hay ninguno);
//       · replace() para cambiarlos por "*********" y escribir el resultado en #resultado5;
//       · el total en #aviso5: «Teléfonos ocultados: 3.».
//       Después prueba a quitar la g: ¿qué cambia?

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

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// TODO: devuelve el valor de la cookie con ese nombre, decodificado con decodeURIComponent(), o null si no está.
//       document.cookie es un texto: "tema=oscuro; nombre=Luc%C3%ADa". Trocéalo con split("; ") y busca con
//       find() el trozo que empieza (startsWith) por `${nombre}=`. El valor es todo lo que va detrás de ese "=":
//       no uses split("="), que se pierde lo que haya detrás de un segundo "=".
function leerCookie(nombre) {

}

// TODO: vuelve a escribir la cookie vacía, con max-age=0 y el mismo path=/.
function borrarCookie(nombre) {

}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// TODO: lee las cookies "nombre" y "tema" y:
//       · aplica el tema (si no hay cookie, el claro) y marca su botón: #temaClaro o #temaOscuro (checked);
//       · pon el nombre en #nombre6 (o vacía la casilla si no hay);
//       · escribe en #saludo «Hola, Lucía. Tu tema es el oscuro.» o «No hay preferencias guardadas.»;
//       · enseña en #verCookies lo que hay en document.cookie, o «(vacío)».
function mostrarPreferencias() {

}

// TODO: submit de #formPrefs: cancela el envío. Si #nombre6 está vacío (trim), "is-invalid" y no sigas.
//       Si no, guarda las cookies "nombre" y "tema" (el valor del radio marcado: [name='tema']:checked)
//       y llama a mostrarPreferencias().

// TODO: clic en #borrarPrefs: borra las dos cookies, vacía el formulario con reset() y llama a mostrarPreferencias().

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
