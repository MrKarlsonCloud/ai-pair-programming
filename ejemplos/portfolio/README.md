# Portfolio Personal - Ejemplo

Un ejemplo completo de página de portfolio personal desarrollado con HTML5, CSS3 y JavaScript vanilla. Diseño moderno, responsivo y con animaciones suaves.

## 🌟 Características

- **Diseño Responsivo**: Se adapta perfectamente a dispositivos móviles, tablets y desktop
- **Navegación Suave**: Scroll suave entre secciones con navegación fija
- **Animaciones**: Efectos de entrada y hover en elementos
- **Formulario de Contacto**: Formulario funcional con validación
- **Menú Móvil**: Navegación hamburguesa para dispositivos móviles
- **Efectos Visuales**: Gradientes, sombras y transiciones modernas
- **Optimizado**: Código limpio y optimizado para rendimiento

## 📁 Estructura del Proyecto

```
portfolio/
├── index.html          # Estructura principal HTML
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
└── README.md           # Documentación
```

## 🚀 Secciones Incluidas

### 1. **Header/Navegación**
- Logo/nombre personal
- Menú de navegación responsivo
- Navegación fija con efecto de scroll

### 2. **Hero Section**
- Presentación principal
- Título con efecto de escritura
- Botones de acción (CTA)
- Imagen de perfil placeholder

### 3. **Sobre Mí**
- Descripción personal
- Estadísticas animadas
- Información profesional

### 4. **Proyectos**
- Grid de proyectos
- Tarjetas con hover effects
- Tecnologías utilizadas
- Enlaces a demo y código

### 5. **Habilidades**
- Categorías de skills (Frontend, Backend, Herramientas)
- Iconos de tecnologías
- Efectos hover interactivos

### 6. **Contacto**
- Información de contacto
- Formulario funcional
- Enlaces a redes sociales
- Validación de formulario

### 7. **Footer**
- Copyright y información adicional

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: 
  - Flexbox y Grid Layout
  - Animaciones y transiciones
  - Media queries para responsividad
  - Variables CSS
- **JavaScript ES6+**:
  - Intersection Observer API
  - Event Listeners
  - DOM Manipulation
  - Form Validation
- **Font Awesome**: Iconos
- **Google Fonts**: Tipografías (opcional)

## 🛠️ Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto

2. **Abrir el archivo** `index.html` en tu navegador web

3. **Personalizar el contenido**:
   - Edita `index.html` para cambiar textos, enlaces y estructura
   - Modifica `styles.css` para ajustar colores, fuentes y estilos
   - Actualiza `script.js` para añadir funcionalidades adicionales

## ✏️ Personalización

### Cambiar Colores
En `styles.css`, modifica las variables de color:

```css
:root {
    --primary-color: #3498db;
    --secondary-color: #2c3e50;
    --accent-color: #f39c12;
    --text-color: #333;
    --bg-color: #f8f9fa;
}
```

### Añadir Proyectos
En `index.html`, duplica la estructura de `.project-card`:

```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-tu-icono"></i>
    </div>
    <div class="project-content">
        <h3>Nombre del Proyecto</h3>
        <p>Descripción del proyecto...</p>
        <!-- resto del contenido -->
    </div>
</div>
```

### Modificar Información Personal
- Cambia el nombre en el hero section
- Actualiza la información de contacto
- Modifica las estadísticas en la sección "Sobre Mí"
- Añade tus propias habilidades y tecnologías

## 📱 Características Responsivas

- **Desktop**: Layout completo con sidebar de navegación
- **Tablet**: Adaptación de grid y espaciados
- **Mobile**: 
  - Menú hamburguesa
  - Layout de una columna
  - Botones y textos optimizados para touch

## 🎯 Funcionalidades JavaScript

- **Navegación suave** entre secciones
- **Menú móvil** interactivo
- **Animaciones de scroll** con Intersection Observer
- **Formulario de contacto** con validación
- **Contador animado** para estadísticas
- **Sistema de notificaciones**
- **Efectos parallax** suaves
- **Resaltado de sección activa** en navegación

## 🔧 Mejoras Futuras

- [ ] Integración con backend para formulario de contacto
- [ ] Modo oscuro/claro
- [ ] Galería de imágenes para proyectos
- [ ] Blog integrado
- [ ] Animaciones más avanzadas
- [ ] PWA (Progressive Web App)
- [ ] Optimización SEO
- [ ] Integración con CMS

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar este portfolio:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda con la personalización, no dudes en contactar.

---

**¡Disfruta creando tu portfolio personal! 🚀**