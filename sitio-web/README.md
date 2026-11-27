# Dollar Studios · La hegemonía del dólar

Sitio web estático, listo para publicar. No necesita servidor ni instalación: React y Framer Motion ya vienen dentro de la carpeta `vendor/`.

## Verlo en tu computadora
Abre `index.html` con doble clic en Chrome, Edge, Safari o Firefox. Necesita internet solo para cargar las tipografías de Google Fonts.

## Publicarlo en internet (gratis)

**Opción 1 · Netlify Drop (la más rápida, 1 minuto)**
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `sitio-web` completa.
3. Netlify te da una dirección pública (puedes cambiar el nombre en *Site settings*).

**Opción 2 · GitHub Pages**
1. En GitHub, abre el repositorio → *Settings* → *Pages*.
2. En *Source*, elige la rama donde está esta carpeta y la carpeta `/sitio-web` (o copia su contenido a `/docs` y elige esa carpeta).
3. Guarda; en uno o dos minutos aparece la dirección pública.

**Opción 3 · Vercel**
Importa el repositorio en https://vercel.com/new y define `sitio-web` como *Root Directory*. No hace falta comando de compilación.

## Editar el contenido
El código fuente está en `../dollar-studios-src/` (`app.jsx` y `shell.html`). Las cifras, episodios y fuentes están al inicio de `app.jsx`, en las constantes `SRC`, `EPISODES`, `ACTORS` y `SCENARIOS`.
