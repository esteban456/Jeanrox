# Metamorphosis

Landing estática de **Metamorphosis** para los programas **Ascender**, **Looksmaxxer** y **Genetic Killer**.

No necesita backend, dependencias ni proceso de compilación. Los botones de los planes abren directamente el formulario privado de Google.

## Estructura

```text
.
├── index.html              Landing principal
├── privacidad.html         Privacidad y términos
├── manifest.webmanifest    Configuración PWA
├── favicon.svg
├── assets/                 Fotos e iconos
├── css/
│   └── app.css             Todos los estilos del sitio
├── js/
│   ├── config.js           Marca, WhatsApp y correo
│   └── app.js              Animaciones y navegación
├── .nojekyll               Necesario para GitHub Pages
└── README.md
```

## Ver el sitio en local

Desde esta carpeta:

```powershell
python -m http.server 8765
```

Abre `http://127.0.0.1:8765`.

## Editar contenido

- **Textos, casos y planes:** `index.html`.
- **WhatsApp, correo y nombre de marca:** `js/config.js`.
- **Fotos:** `assets/` y `assets/cambios/`.
- **Privacidad y términos:** `privacidad.html`.
- **Formulario de compra:** los tres botones de planes y los enlaces del footer apuntan al mismo Google Form.

Si cambias `css/app.css`, `js/app.js` o `js/config.js`, actualiza el parámetro de caché en los HTML:

```html
?v=20261211
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube todo el contenido de esta carpeta a la rama `main`.
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`.
6. Guarda y espera a que GitHub publique el sitio.

La web quedará disponible en:

```text
https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/
```

Si usas un dominio propio, agrégalo en **Settings → Pages → Custom domain**.

## Notas

- El sitio es completamente estático: no hay formulario propio, Telegram, Web3Forms ni scripts de servidor.
- Las fotos de los casos se cargan desde `assets/cambios/`.
- La página de privacidad está marcada con `noindex`.
