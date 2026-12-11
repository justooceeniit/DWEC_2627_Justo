# Tarea 9 · Laboratorio de eventos

**Autor:** Justo Cenit Ruiz · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del tema 9 sobre eventos, expresiones regulares y cookies en JavaScript. Para probarla, abre la carpeta en VS Code, inicia **Live Server** (Go Live) para que funcionen bien las cookies y revisa los resultados y mensajes con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Se ve la página nada más cargarla con mi nombre en la navbar, las seis tarjetas de ejercicios y el ejercicio 6 sin preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Salen las líneas del registro tras pulsar los cuatro botones (con `.onclick` queda solo el segundo manejador, con `addEventListener` salen los dos y «Solo una vez» responde solo al primer clic) y una tecla pulsada con Mayús mostrando `e.key`, `e.code` y la etiqueta activa, mientras que en el campo de cifras se bloquean las letras con `preventDefault()` sin impedir teclas especiales ni atajos con Ctrl.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en «interior» con la captura y «Parar en medio» activados, primero bajan las fases de captura y luego suben las de burbujeo parándose en «medio» con `stopPropagation()` (`e.target` es la caja pulsada y `e.currentTarget` la que escucha en cada paso); en la lista de ideas, una idea nueva añadida se tacha con un solo manejador en `#ideas` gracias a la delegación de eventos.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Se ven los cinco campos con ejemplos válidos e inválidos comprobados con `test()` y anclados con `^` y `$` (por ejemplo, un código postal fuera de rango, un teléfono mal formado o una matrícula con caracteres no permitidos), y el texto con los teléfonos ocultados mediante `replace()` con `/g` y contados con `match()`.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Tras guardar el nombre y el tema oscuro y recargar la página, se mantiene el tema oscuro y el saludo leído desde las cookies, mostrando el contenido de `document.cookie` (guardadas con `max-age`, `path=/` y `SameSite=Lax`, y borradas poniendo `max-age=0`).

## Reflexión

El burbujeo permite que un evento suba desde el elemento pulsado hasta sus ancestros, y la delegación aprovecha eso poniendo un solo `addEventListener` en el contenedor padre en vez de uno por cada hijo, ahorrando memoria y funcionando también con elementos creados después con `createElement`. Comprobar un formato con una expresión regular en el navegador no basta porque el usuario puede saltarse la validación del cliente desde las herramientas de desarrollo o enviando peticiones directas, así que siempre hay que validar también en el servidor. En una cookie guardaría preferencias no sensibles como el tema visual o el idioma, y nunca guardaría contraseñas, datos sensibles ni tokens críticos sin protección adecuada.

## Fuentes

- [MDN Web Docs: EventTarget.addEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN Web Docs: Event.stopPropagation()](https://developer.mozilla.org/es/docs/Web/API/Event/stopPropagation)
- [MDN Web Docs: Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN Web Docs: document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)

## Uso de IA

Se ha utilizado Gemini para:
- Verificar la lógica de los eventos, la delegación, las expresiones regulares y la lectura/borrado de cookies en `js/app.js`.
- Entender dudas y errores durante las pruebas en el navegador y la consola.
- Redactar y revisar este `README.md` manteniendo la estructura de la plantilla y comprobando los requisitos de la práctica.