# Portafolio de Adrián Vibanco Rosales

Sitio web personal y currículum interactivo en español para presentar formación, trayectoria profesional, proyectos de software, aprendizaje, redes sociales y trabajo creativo.

El proyecto está construido como una página estática sin dependencias de Node.js ni procesos de compilación.

## Características

- Diseño tipo glass con estética artística y tipografía personalizada.
- Tema oscuro por defecto y selector de tema claro/oscuro.
- Navegación adaptable para escritorio y dispositivos móviles.
- Animaciones de entrada con respeto a `prefers-reduced-motion`.
- Buscador de proyectos por nombre, etiquetas y contenido.
- Filtros por categoría y estado de resultados en vivo.
- Generación de currículum PDF directamente desde el navegador.
- Sección audiovisual con reproductor adaptable de YouTube.
- Secciones de perfil, experiencia, proyectos, aprendizaje, creatividad y contacto.
- Enlaces a LinkedIn, GitHub, YouTube, Facebook, Twitch y Twitter/X.
- Datos reales de los sistemas FCAT, CTIRecep API y CTIRECEPDB.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla
- Google Fonts
- Blob API para generar el PDF
- GitHub Pages como opción de despliegue

## Ejecutar localmente

No requiere instalación de dependencias.

Puedes abrir `index.html` directamente en el navegador o iniciar un servidor local:

```powershell
python -m http.server 8080
```

Después visita:

```text
http://localhost:8080
```

## Desplegar en GitHub Pages

1. Confirma los cambios en la rama `master`.
2. Sube el repositorio a GitHub.
3. Abre **Settings > Pages**.
4. En **Build and deployment**, selecciona:
   - Source: **Deploy from a branch**
   - Branch: `master`
   - Folder: `/ (root)`
5. Guarda los cambios.

Si GitHub Pages está habilitado para este repositorio, el sitio debería estar disponible en:

```text
https://adrianvibancode.github.io/index/
```

## Estructura

```text
index/
├── index.html          # Contenido y estructura del sitio
├── css/
│   └── portfolio.css   # Estilos, temas y diseño responsivo
├── js/
│   └── portfolio.js    # Navegación, filtros, tema y generación del PDF
├── images/
│   └──                  # Fotografías e imágenes del portafolio
└── README.md
```

## Personalización

- El contenido principal está en `index.html`.
- Los colores y variables visuales se administran en `css/portfolio.css`.
- La búsqueda, el selector de tema y la creación del PDF están en `js/portfolio.js`.
- La información del PDF puede actualizarse dentro de `createResumePdf()`.
- Los proyectos se filtran mediante el atributo `data-tags` de cada tarjeta.

## Perfiles

- LinkedIn: https://www.linkedin.com/in/adrianvibanco/
- GitHub: https://github.com/adrianvibancode
- YouTube: https://www.youtube.com/@adrianvibancode
- YouTube: https://www.youtube.com/@adrianvibanco
- YouTube · Addy Feik: https://www.youtube.com/@AdrianVibancoRosales
- SoundCloud: https://soundcloud.com/adrianvibanco
- Facebook GROW: https://www.facebook.com/adrianvibancogrow/
- Facebook Vibancode: https://www.facebook.com/adrianvibancode/
- Facebook musical: https://www.facebook.com/adrianvibancomusic
- Twitch: https://www.twitch.tv/adrianvibancode
- Correo: adrianvibanco@outlook.com

## Licencia

Este proyecto se encuentra en desarrollo. Los contenidos personales, materiales creativos e identidades visuales pertenecen a Adrián Vibanco Rosales.
