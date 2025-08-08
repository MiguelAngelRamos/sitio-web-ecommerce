# E-commerce (DummyJSON API + Bootstrap 5)

Sitio de ejemplo profesional con buenas prácticas, estructura modular en JS (ES Modules), Bootstrap 5 y Clean Code.
Usa la API pública de DummyJSON: https://dummyjson.com/

## Características
- Catálogo con búsqueda, filtros por categoría y paginación.
- Página de detalle de producto.
- Carrito persistente en `localStorage`.
- Login con token (simulado con DummyJSON) y protección de rutas.
- Componentes reutilizables: navbar, footer, tarjetas, spinners, toasts/alertas.
- Semántica HTML y estilos con Bootstrap 5 + variables CSS.
- Estructura escalable por páginas y servicios.

## Ejecutar
1. Usa un servidor estático (ej.: VS Code Live Server, `python -m http.server`, etc.).
2. Abre `index.html` en el navegador.
3. Login en `login.html` con:
   - username: `kminchelle`
   - password: `0lelplR`

## Estructura
```
dummyjson-ecommerce/
├── index.html
├── products.html
├── product.html
├── cart.html
├── checkout.html
├── login.html
├── css/
│   └── styles.css
├── img/
│   └── logo.svg
└── js/
    ├── api/
    │   └── client.js
    ├── services/
    │   ├── products.js
    │   ├── cart.js
    │   └── auth.js
    ├── ui/
    │   └── components.js
    └── pages/
        ├── home.js
        ├── products.js
        ├── product.js
        ├── cart.js
        ├── checkout.js
        └── login.js
```

## Notas de calidad
- Separación de responsabilidades (API, Servicios, UI, Páginas).
- Nombres descriptivos, funciones pequeñas, early returns, manejo básico de errores.
- Accesibilidad: `alt` en imágenes, `aria-` en componentes interactivos.
- Paleta de colores centralizada en `:root` (CSS variables).
