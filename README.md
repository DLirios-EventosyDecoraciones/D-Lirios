# D'Lirios · Eventos y decoraciones

Sitio estático en HTML, CSS y JavaScript, listo para GitHub Pages. No requiere instalar paquetes ni compilar.

## Estructura

```text
DECORACIONES/
├── index.html
├── styles.css
├── app.js
├── README.md
├── .gitignore
└── assets/
    ├── adulto-hombre/
    ├── aniversarios/
    ├── baby-shower/
    ├── bautizos/
    ├── bodas/
    ├── corporativos/
    ├── cumpleanos/
    ├── infantil/
    ├── promociones/
    ├── quinceanos/
    ├── revelacion-genero/
    └── toldos/
```

Las carpetas de fotos originales (por ejemplo, `MATRIMONIOS/` y `15 años/`) se conservan localmente. Las imágenes seleccionadas para el sitio se copiaron a `assets/` con nombres web sencillos; `.gitignore` excluye los originales y vídeos no usados. Los vídeos que aparecen en las categorías 50 años, adulto hombre, corporativos y cumpleaños mujer son excepciones porque se reproducen desde sus tarjetas.

## Editar el catálogo y los precios

Abre `app.js` y modifica el arreglo `CATALOGO`. Cada decoración usa estos campos:

```js
{
  id: 'boda-luz-y-flores',
  titulo: 'Luz y flores',
  categoria: 'Matrimonios',
  descripcion: 'Fondo romántico con flores y luces cálidas.',
  precio: 680,
  imagen: 'assets/bodas/matrimonio-luz-flores.jpg',
  alt: 'Decoración de matrimonio con flores',
  extras: [
    { id: 'luces-led', nombre: 'Luces LED', precio: 65 }
  ]
}
```

1. Copia la foto nueva a la subcarpeta correspondiente dentro de `assets/`.
2. Añade o actualiza un objeto en `CATALOGO`. `precio` y el precio de cada extra se expresan en soles, como números sin el símbolo `S/`.
3. Usa un `id` único por decoración y por extra dentro de esa decoración. La categoría se usa también para crear automáticamente el filtro.
4. Para extras cuyo importe depende del lugar, deja `precio: 0`; se mostrarán como “Por coordinar” y no se sumarán al estimado.
5. Actualiza la portada en `index.html` si deseas cambiar la foto principal.

Los importes que vienen en esta primera versión son valores de ejemplo para mostrar el funcionamiento del cotizador. Revisa y reemplaza cada precio por tus tarifas antes de compartir o publicar la web. El traslado y montaje se confirman por WhatsApp.

El número de contacto está en `WHATSAPP_NUMBER` al inicio de `app.js` y en el enlace directo del encabezado de `index.html`. Usa el número internacional solo con dígitos, sin `+`, espacios ni guiones.

## Probar en tu computadora

Puedes abrir `index.html` directamente en un navegador. Para probarlo como sitio servido localmente, abre la terminal integrada de VS Code en esta carpeta y ejecuta:

```powershell
py -m http.server 8000
```

Después visita `http://localhost:8000`. Detén el servidor con `Ctrl+C`.

## Publicar con Git y GitHub Pages

1. Abre VS Code y selecciona **Archivo > Abrir carpeta...**. Elige la carpeta `DECORACIONES` que contiene `index.html`.
2. Abre **Control de código fuente** en la barra lateral y selecciona **Inicializar repositorio** si todavía no usas Git en esta carpeta.
3. Revisa los archivos detectados. `.gitignore` deja fuera las carpetas originales de fotos y los vídeos; conserva `assets/`, donde están las imágenes seleccionadas para el sitio. No añadas las carpetas originales manualmente.
4. Escribe un mensaje como `Crear sitio web de D'Lirios` y selecciona **Confirmar**.
5. En Control de código fuente, selecciona **Publicar en GitHub**. Inicia sesión si VS Code te lo solicita, crea un repositorio público (por ejemplo, `dlirios-eventos`) y publica la rama principal.
6. En GitHub, abre el repositorio y entra a **Settings > Pages**.
7. En **Build and deployment**, elige **Deploy from a branch**. Selecciona la rama `main` y la carpeta `/(root)`, y pulsa **Save**.
8. Espera a que termine el despliegue. GitHub mostrará el enlace público en la misma sección de Pages. Para cambios posteriores, confirma y sincroniza los nuevos commits desde Control de código fuente de VS Code.

Al publicar, verifica la galería, los filtros, el cálculo y el enlace de WhatsApp desde el enlace de GitHub Pages. GitHub Pages es hosting estático: el formulario no guarda datos; el botón de envío abre WhatsApp con el resumen ya preparado.
