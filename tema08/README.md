# Tarea 8 · Formulario de inscripción

**Autor:** Justo Cenit Ruiz · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del tema 8 sobre maquetación accesible de formularios con Bootstrap, validación nativa HTML5 y validación personalizada en JavaScript, envío por GET y recogida de datos mediante `URLSearchParams` y `FormData`. Para probarla, abre la carpeta en VS Code, inicia **Live Server** (Go Live) y prueba el formulario con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se ve la interfaz completa recién cargada con mi nombre en la barra superior (navbar), los dos `fieldset` del formulario («Tus datos» y «Tu inscripción») distribuidos con la rejilla de Bootstrap y la tarjeta lateral del resumen.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Muestra el aviso nativo del navegador al intentar enviar con el teléfono mal escrito (incumpliendo el `pattern` de 9 cifras). Al quitar el atributo `required` desde el inspector de F12, el navegador permite enviar el campo vacío sin bloquearlo, lo que demuestra que validar en el cliente es fácil de saltar y el servidor siempre debe volver a validar los datos.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

Se ve `recibido.html` con la barra de direcciones arriba mostrando todos los datos enviados en la URL. El campo «Repite el correo» no llega porque no tiene atributo `name`. Nunca enviaría una contraseña por GET porque quedaría expuesta en texto plano en la barra de direcciones, en el historial del navegador y en los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Muestra cuatro errores distintos generados desde JavaScript con `mensajeDe()` y `mostrarError()`: el texto fijo de `OBLIGATORIOS` para campos vacíos (`valueMissing`), el aviso de correo no válido (`typeMismatch`), el mínimo de caracteres (`tooShort`) y el mensaje del atributo `title` cuando falla un `pattern`.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

Se aprecia el contador de caracteres de la textarea y el `<output>` del nivel actualizados en directo con el evento `input`, el error personalizado con `setCustomValidity` al no coincidir los correos y la lista generada con `new FormData(form)` al pulsar «Ver resumen».

## Reflexión

Validar con JavaScript en lugar de dejarlo solo al navegador permite controlar el diseño y la posición exacta de cada error (integrándolo con las clases de Bootstrap sin depender de los bocadillos propios de cada navegador), además de programar comprobaciones cruzadas entre campos como comparar los dos correos con `setCustomValidity`. Sin embargo, ninguna validación en el cliente basta por sí sola porque el usuario puede desactivar JavaScript o modificar el HTML desde F12, por lo que el servidor siempre tiene que validar de nuevo antes de guardar datos. Por último, al escribir el manejador del `submit` con una función flecha, `this` no apunta al formulario sino al contexto exterior (`window`), por lo que debemos usar `e.target` para referirnos al `<form>`.

## Fuentes

- [MDN Web Docs: Validación de formularios de datos](https://developer.mozilla.org/es/docs/Learn/Forms/Form_validation)
- [MDN Web Docs: URLSearchParams](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [MDN Web Docs: Objeto FormData](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Bootstrap 5 Documentation: Validation](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

Se ha utilizado Gemini como herramienta de apoyo para:
- Verificar la correcta maquetación de los campos y la rejilla responsiva de Bootstrap 5 en `index.html` y `recibido.html`.
- Comprobar la lógica de validación personalizada en `app.js` con `ValidityState`, `setCustomValidity` y la gestión de errores en grupos de botones `radio`.
- Revisar el uso seguro del DOM mediante `createElement` y `textContent` al pintar tanto los datos de `URLSearchParams` como la lista de `FormData`.