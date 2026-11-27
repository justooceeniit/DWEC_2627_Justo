/*
  Tarea 8 · DWEC · Justo Cenit Ruiz
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consulta = document.querySelector("#consulta");
const tbodyDatos = document.querySelector("#datos");
const aviso = document.querySelector("#avisoRecibido");

// 1. Escribe location.search en #consulta (o «(nada)» si está vacío)
if (location.search === "") {
  consulta.textContent = "(nada)";
  aviso.textContent = "No ha llegado ningún dato en la URL.";
  aviso.classList.remove("d-none");
  tbodyDatos.closest("table").classList.add("d-none");
  console.warn("recibido.js: no han llegado parámetros por GET.");
} else {
  consulta.textContent = location.search;

  // 2. Recorre los parámetros con for...of y añade a #datos una fila <tr> por par
  let total = 0;
  for (const [campo, valor] of parametros) {
    total++;
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const td = document.createElement("td");

    th.textContent = campo;
    td.textContent = valor === "" ? "(vacío)" : valor;

    tr.append(th, td);
    tbodyDatos.append(tr);
  }

  // 3. Si la URL tenía ? pero ningún parámetro válido
  if (total === 0) {
    aviso.textContent = "No se han recibido parámetros válidos.";
    aviso.classList.remove("d-none");
    tbodyDatos.closest("table").classList.add("d-none");
  } else {
    console.log(`recibido.js: se han pintado ${total} datos en la tabla.`);
  }
}