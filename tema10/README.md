# Tarea 10 · Cafetería con patrones

**Autor:** Justo Cenit Ruiz · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la aplicación de la cafetería organizada con módulos ES y el patrón MVC, aplicando los patrones Factoría, Decorador, Singleton y Observador. Para probarla, ábrela en VS Code con **Live Server** (Go Live) y mantén la consola (F12) abierta.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

La página muestra mi nombre y la consola registra `app.js cargado como módulo`. Al escribir `crearBebida("cafe")` sale el error `Uncaught ReferenceError: crearBebida is not defined` porque los módulos ES tienen su propio ámbito (scope) y no exponen sus funciones en el ámbito global (`window`), aunque `crearBebida` exista en `bebidas.js` y esté importada en `app.js`.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Se ve la carta con mi bebida **Especial Justo** y mi extra **Canela**, y un pedido con ambas. Mi bebida cuesta **1,50 €** porque el precio base es 1 € más 0,10 € por cada letra de mi primer nombre (Justo tiene 5 letras: `1 + 0,50 = 1,50 €`). Con el extra de canela (+0,30 €), el precio pasa a ser **1,80 €**.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al quitar una bebida con su botón `×`, el pedido ejecuta `notificar()` y se enteran los cuatro observadores suscritos: `pintarPedido` (actualiza la lista de líneas y el total), `pintarContador` (actualiza el badge con el número de bebidas), `anotar` (añade una nueva línea con la hora arriba del registro) y `firmar` (actualiza `#firma` con «Te atiende Justo · X bebidas»).

## Uso de IA

Se ha utilizado Gemini como apoyo paso a paso para revisar el código de los módulos, confirmar el porqué del error de ámbito en consola y estructurar la redacción del README. El código, las pruebas en Live Server y las capturas se han realizado personalmente.