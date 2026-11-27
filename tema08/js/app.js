/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  Formulario de inscripción.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const contenedorMb3 = campo.closest(".mb-3");
  if (contenedorMb3) {
    const aviso = contenedorMb3.querySelector(".invalid-feedback");
    if (aviso) {
      aviso.textContent = "";
      aviso.classList.remove("d-block");
    }
  }
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Tienes que aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (campo.validity.typeMismatch) {
    return "Escribe un correo electrónico válido.";
  }
  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (campo.validity.patternMismatch || campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;
  }
  if (campo.validity.customError) {
    return campo.validationMessage;
  }
  return "";
}


//ejercicio 5: comprobación de correos
const inputEmail = document.querySelector("#email");
const inputEmail2 = document.querySelector("#email2");

function comprobarCorreos() {
  if (inputEmail2.value !== "" && inputEmail2.value !== inputEmail.value) {
    inputEmail2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    inputEmail2.setCustomValidity("");
  }
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    console.log("Formulario con errores. Foco en:", primerError.id || primerError.name);
    primerError.focus();
    return;
  }

  console.log("Formulario válido. Enviando...");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const textareaComentarios = document.querySelector("#comentarios");
const spanContador = document.querySelector("#contador");

textareaComentarios.addEventListener("input", () => {
  spanContador.textContent = textareaComentarios.value.length;
});

const inputNivel = document.querySelector("#nivel");
const outputValorNivel = document.querySelector("#valorNivel");

inputNivel.addEventListener("input", () => {
  outputValorNivel.textContent = inputNivel.value;
});

inputEmail.addEventListener("input", () => {
  comprobarCorreos();
  if (inputEmail2.checkValidity()) {
    quitarError(inputEmail2);
  }
});

inputEmail2.addEventListener("input", () => {
  comprobarCorreos();
});

const todosLosCampos = form.querySelectorAll("input, select, textarea");
todosLosCampos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  todosLosCampos.forEach((campo) => {
    quitarError(campo);
  });
  spanContador.textContent = "0";
  outputValorNivel.textContent = "5";
  inputEmail2.setCustomValidity("");
  console.log("Formulario reseteado");
});
// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const btnVerResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const listaResumen = document.querySelector("#resumen");

btnVerResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  listaResumen.textContent = "";
  let totalDatos = 0;

  for (const [campo, valor] of datos) {
    totalDatos++;
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
    listaResumen.append(li);
  }

  avisoResumen.textContent = `${totalDatos} datos. «Repite el correo» no sale porque no tiene atributo name, y las condiciones solo salen si están marcadas.`;
  console.log(`Resumen generado con ${totalDatos} datos`);
});