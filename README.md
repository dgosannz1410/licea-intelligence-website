# 🦁 Licea Intelligence Group - Landing Page

> Landing page corporativa elegante para Licea Intelligence Group, agencia B2B especializada en ecosistemas de IA para el sector inmobiliario.

[![Deploy to Easypanel](https://img.shields.io/badge/Deploy-Easypanel-blue)](https://easypanel.io)
[![License](https://img.shields.io/badge/License-Proprietary-red)](LICENSE)

## 🌐 Demo en Vivo

🔗 **[Ver Sitio Web](https://liceaintelgroup.com)** *(Próximamente)*

---

## 📋 Descripción

Sitio web corporativo profesional con diseño minimalista inspirado en Stratton Oakmont. Incluye:

- ✅ Diseño responsive (Mobile, Tablet, Desktop)
- ✅ Formulario de contacto integrado con n8n webhook
- ✅ Política de privacidad completa (LFPDPPP)
- ✅ Animaciones suaves y profesionales
- ✅ SEO optimizado
- ✅ 100% HTML, CSS y JavaScript vanilla (sin dependencias)

---

## 🎨 Características

### Diseño
- **Estilo:** Corporativo elegante, minimalista
- **Paleta:** Blanco Cremoso (#FDFCF0) + Azul Marino (#001A33)
- **Tipografía:** Cinzel (Display) + Inter (Body)
- **Layout:** Grilla de negocios con espacios amplios

### Secciones
1. **Hero** - Propuesta de valor principal
2. **Social Proof** - Métricas clave con contadores animados
3. **Servicios** - 5 servicios especializados con iconos SVG
4. **Valor Agregado** - Diferenciadores competitivos
5. **Resultados** - Impacto medible
6. **CTA** - Llamado a la acción
7. **Contacto** - Formulario integrado con n8n
8. **Footer** - Links y legal

### Tecnología
- HTML5 semántico
- CSS3 (Grid, Flexbox, Animations)
- JavaScript ES6+ (Fetch API, Intersection Observer)
- Integración con n8n webhook para captura de leads

---

## 🚀 Despliegue en Easypanel

### Método 1: Deploy Directo desde GitHub

1. **Conecta tu repositorio:**
   - Ve a Easypanel → New App → GitHub
   - Selecciona este repositorio
   - Branch: `main`

2. **Configuración:**
   - **Type:** Static Site
   - **Build Command:** *(dejar vacío)*
   - **Output Directory:** `/` (raíz)
   - **Port:** 80

3. **Deploy:**
   - Haz clic en "Deploy"
   - Espera 1-2 minutos
   - ¡Listo! 🎉

### Método 2: Deploy Manual

```bash
# 1. Clonar repositorio
git clone https://github.com/TU_USUARIO/licea-intelligence-website.git
cd licea-intelligence-website

# 2. Servir con cualquier servidor estático
# Opción A: Python
python -m http.server 8000

# Opción B: Node.js
npx http-server -p 8000

# Opción C: PHP
php -S localhost:8000
```

---

## 📁 Estructura del Proyecto

```
licea-intelligence-website/
├── index.html              # Página principal
├── privacidad.html         # Política de privacidad
├── styles.css              # Estilos globales
├── script.js               # JavaScript interactivo
├── README.md               # Este archivo
├── .gitignore              # Archivos ignorados por Git
└── images/
    └── logo.png            # Logo de Licea Intelligence Group
```

---

## ⚙️ Configuración

### Webhook de n8n

El formulario de contacto está configurado para enviar datos a:

```
https://n8ndiegolicea-n8n.p2ur9k.easypanel.host/webhook/dac06674-5eb6-4f34-875d-a790f719a90e
```

**Para cambiar el webhook:**
1. Edita `script.js`
2. Busca la línea 156: `const webhookURL = '...'`
3. Reemplaza con tu URL de webhook

**Estructura de datos enviados:**
```json
{
  "nombre": "string",
  "empresa": "string",
  "email": "string",
  "telefono": "string",
  "mensaje": "string",
  "fecha": "ISO 8601 timestamp",
  "origen": "Sitio Web - Licea Intelligence Group"
}
```

---

## 🔧 Desarrollo Local

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional pero recomendado)

### Instalación

```bash
# 1. Clonar repositorio
git clone https://github.com/TU_USUARIO/licea-intelligence-website.git
cd licea-intelligence-website

# 2. Abrir en navegador
# Opción A: Doble clic en index.html
# Opción B: Usar servidor local (recomendado)
python -m http.server 8000
# Luego abrir: http://localhost:8000
```

### Personalización

#### Cambiar Colores
Edita `styles.css` (líneas 15-30):
```css
:root {
    --navy-primary: #TU_COLOR;
    /* ... */
}
```

#### Cambiar Contenido
Edita `index.html`:
- Servicios (líneas 100-250)
- Información de contacto (líneas 370-410)

#### Cambiar Logo
Reemplaza `images/logo.png` con tu logo (512x512px recomendado)

---

## 📊 SEO

### Meta Tags Implementados
- ✅ Title tag descriptivo
- ✅ Meta description
- ✅ Meta keywords
- ✅ Viewport para responsive
- ✅ Charset UTF-8

### Estructura Semántica
- ✅ HTML5 semántico (`<header>`, `<nav>`, `<section>`, `<footer>`)
- ✅ Jerarquía de headings correcta (H1 único)
- ✅ Alt text en imágenes
- ✅ URLs amigables

---

## 🔒 Seguridad y Privacidad

### Política de Privacidad
- ✅ Cumple con LFPDPPP (Ley Federal de Protección de Datos Personales)
- ✅ Derechos ARCO documentados
- ✅ No usa cookies
- ✅ Datos encriptados en tránsito (HTTPS)

### Validación de Formularios
- ✅ Validación HTML5
- ✅ Validación JavaScript
- ✅ Sanitización de datos

---

## 📞 Contacto

**Licea Intelligence Group**
- 📧 Email: ventas@liceaintelgroup.com
- 📱 WhatsApp: +52 55 1289 3685
- 🌐 Web: [liceaintelgroup.com](https://liceaintelgroup.com)

---

## 📄 Licencia

© 2026 Licea Intelligence Group. Todos los derechos reservados.

Este proyecto es propiedad de Victor Manuel Rodríguez Licea y está protegido por derechos de autor.

---

## 🙏 Créditos

- **Diseño:** Inspirado en Stratton Oakmont
- **Fuentes:** Google Fonts (Cinzel, Inter)
- **Iconos:** SVG custom inline
- **Desarrollo:** HTML5, CSS3, Vanilla JavaScript
- **Hosting:** Easypanel

---

**Última actualización:** Febrero 2026  
**Versión:** 1.0.0
