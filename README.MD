Instalación:
Instala express, usando "npm install express"
Luego, la app estará lista para usar

La home muestra un mensaje de bienvenida a la web.
Entra a "/hora" para leer la hora actual.
Entra a "/fechaCompleta" para leer la fecha y hora actual.
Si accedés a una ruta inexistente, la API responde según el formato aceptado:
HTML → página con mensaje de error
JSON → { error: 'Not found', path: '/ruta' }
Texto → 404 - Not found: /ruta
En caso de error del servidor:
HTML → página de error
JSON → { error: 'Internal Server Error', message: '...' }
Texto → 500 - Internal Server Error
