# Documentación — JL Web Studio

## Estructura
```text
/
├── index.html
├── conocenos.html
├── styles.css
├── script.js
├── img/
│   ├── foto perfil.png
│   └── logowat copia.png
├── AGENTS.md
├── MEMORY.md
├── Documentacion.md
├── constitution.md
└── .opencode/
    └── agents/
        ├── coordinator.md
        ├── planner.md
        ├── implementer.md
        ├── tester.md
        ├── reviewer.md
        ├── security.md
        └── refactorer.md
```

## Ejecutar en local
1. Coloca los archivos en una misma carpeta.
2. Abre `index.html` en el navegador. La página `conocenos.html` presenta a José y enlaza de vuelta a las secciones de inicio.
3. Para desarrollo, se recomienda usar Live Server en VS Code, aunque no es obligatorio.

## Publicación
La web es estática y puede publicarse en GitHub Pages si se cumplen sus condiciones. Sube `index.html`, `styles.css` y `script.js` a un repositorio y activa Pages desde la configuración del repositorio.

## Personalización imprescindible antes de publicar
- Confirma que el teléfono de WhatsApp es correcto.
- Sustituye `JL Web Studio` si eliges otro nombre.
- Añade un email real o elimina el enlace de email provisional.
- Comprueba que los precios, el mantenimiento y las modificaciones incluidas coinciden con el servicio que vas a prestar.
- Añade textos legales y política de privacidad adecuados a los datos y servicios que realmente utilices.
- Revisa las condiciones actuales del proveedor de hosting elegido.

## Formulario
No se ha añadido un formulario que simule enviar mensajes. La conversión principal se hace mediante enlaces a WhatsApp. Si se desea un formulario conectado a correo, habrá que integrar un servicio de formularios o un backend y explicar sus condiciones y posibles costes.

## Galería
Las dos primeras tarjetas muestran imágenes de referencia guardadas en `img/`; la tercera es un concepto gráfico creado con CSS. No deben presentarse como proyectos de clientes.

## SEO inicial
Incluye título, descripción, idioma y diseño responsive. Antes de lanzar, añadir imagen Open Graph, favicon, sitemap y Search Console si procede.
