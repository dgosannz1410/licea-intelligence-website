# 🚀 GUÍA DE DESPLIEGUE EN EASYPANEL

## Licea Intelligence Group - Landing Page

---

## ✅ CHECKLIST PRE-DESPLIEGUE

Antes de desplegar en Easypanel, verifica que hayas completado:

- [x] Git instalado y configurado
- [x] Repositorio local inicializado
- [x] Commit inicial creado
- [ ] Repositorio creado en GitHub
- [ ] Código subido a GitHub (push)
- [ ] Easypanel configurado

---

## 📋 PASO 1: CREAR REPOSITORIO EN GITHUB

### 1.1 Ir a GitHub
Abre tu navegador y ve a: **https://github.com/new**

### 1.2 Configurar Repositorio
```
Repository name: licea-intelligence-website
Description: Landing page corporativa para Licea Intelligence Group
Visibility: Public ✓ (recomendado)

⚠️ NO MARCAR:
- [ ] Add a README file
- [ ] Add .gitignore  
- [ ] Choose a license
```

### 1.3 Crear
Haz clic en **"Create repository"**

---

## 📤 PASO 2: SUBIR CÓDIGO A GITHUB

### 2.1 Ejecutar Script
En PowerShell, dentro de la carpeta del proyecto:

```powershell
.\push-to-github.ps1
```

### 2.2 Pegar URL
Cuando te pida la URL, pega algo como:
```
https://github.com/TU_USUARIO/licea-intelligence-website.git
```

### 2.3 Autenticación
Si te pide autenticación:
- **Usuario:** Tu nombre de usuario de GitHub
- **Contraseña:** Usa un **Personal Access Token** (no tu contraseña)

#### Crear Personal Access Token:
1. Ve a: https://github.com/settings/tokens
2. Click en "Generate new token (classic)"
3. Nombre: `Easypanel Deploy`
4. Permisos: Marca **`repo`** (todos los sub-permisos)
5. Click en "Generate token"
6. **Copia el token** (solo se muestra una vez)
7. Úsalo como contraseña al hacer push

---

## 🌐 PASO 3: DESPLEGAR EN EASYPANEL

### 3.1 Acceder a Easypanel
1. Ve a tu panel de Easypanel
2. URL: `https://tu-dominio.easypanel.host`
3. Inicia sesión

### 3.2 Crear Nueva Aplicación
1. Click en **"+ New"** o **"Create App"**
2. Selecciona **"GitHub"** como fuente

### 3.3 Conectar GitHub (Primera vez)
Si es tu primera vez:
1. Click en **"Connect GitHub"**
2. Autoriza Easypanel en GitHub
3. Selecciona los repositorios que quieres permitir
   - Opción A: **All repositories** (todos)
   - Opción B: **Only select repositories** → Selecciona `licea-intelligence-website`
4. Click en **"Install & Authorize"**

### 3.4 Configurar Aplicación

#### General Settings:
```
App Name: licea-intelligence-website
Repository: TU_USUARIO/licea-intelligence-website
Branch: main
```

#### Build Settings:
```
Type: Static Site
Build Command: (dejar vacío)
Output Directory: / (raíz)
Install Command: (dejar vacío)
```

#### Environment Variables:
```
(No necesitas ninguna por ahora)
```

#### Domain Settings:
```
Opción 1: Usar subdominio de Easypanel
- Automático: licea-intelligence-website.tu-panel.easypanel.host

Opción 2: Usar dominio personalizado
- Custom Domain: liceaintelgroup.com
- (Necesitarás configurar DNS)
```

### 3.5 Deploy
1. Click en **"Deploy"** o **"Create & Deploy"**
2. Espera 1-2 minutos
3. Verás logs del despliegue
4. Cuando termine, verás: ✅ **"Deployed successfully"**

### 3.6 Verificar
1. Click en el link del dominio
2. Verifica que la web se vea correctamente
3. Prueba el formulario de contacto
4. Verifica que lleguen los datos a tu webhook de n8n

---

## 🔧 CONFIGURACIÓN AVANZADA (Opcional)

### Dominio Personalizado

Si quieres usar `liceaintelgroup.com`:

#### En Easypanel:
1. Ve a tu app → **Domains**
2. Click en **"Add Domain"**
3. Ingresa: `liceaintelgroup.com`
4. Easypanel te dará una IP o CNAME

#### En tu proveedor de DNS:
1. Ve al panel de tu dominio (GoDaddy, Namecheap, etc.)
2. Agrega un registro:
   ```
   Type: A
   Name: @
   Value: [IP de Easypanel]
   TTL: 3600
   ```
3. Para www:
   ```
   Type: CNAME
   Name: www
   Value: [CNAME de Easypanel]
   TTL: 3600
   ```
4. Espera 5-60 minutos para propagación DNS

### SSL/HTTPS
Easypanel configura SSL automáticamente con Let's Encrypt.
- Espera 2-5 minutos después del deploy
- El certificado se renueva automáticamente

### Auto-Deploy
Para que se despliegue automáticamente al hacer push a GitHub:
1. En Easypanel → App Settings
2. Busca **"Auto Deploy"**
3. Actívalo ✓
4. Ahora cada push a `main` desplegará automáticamente

---

## 🐛 TROUBLESHOOTING

### Error: "Build failed"
**Causa:** Easypanel no encuentra index.html
**Solución:** 
- Verifica que `index.html` esté en la raíz del repositorio
- En Build Settings, confirma Output Directory: `/`

### Error: "Port already in use"
**Causa:** Conflicto de puertos
**Solución:**
- En Settings → Port, cambia a `80` o `8080`

### El formulario no envía datos
**Causa:** CORS bloqueado o webhook inactivo
**Solución:**
1. Verifica que el workflow de n8n esté activo
2. Abre la consola del navegador (F12) y busca errores
3. Verifica la URL del webhook en `script.js`

### Dominio personalizado no funciona
**Causa:** DNS no propagado o mal configurado
**Solución:**
1. Espera 1 hora para propagación
2. Verifica DNS con: https://dnschecker.org
3. Confirma que apunta a la IP correcta de Easypanel

---

## 📊 MONITOREO

### Logs en Tiempo Real
1. En Easypanel → Tu App
2. Click en **"Logs"**
3. Verás requests en tiempo real

### Analytics
Para agregar Google Analytics:
1. Edita `index.html`
2. Agrega el script de GA en el `<head>`
3. Haz commit y push
4. Easypanel desplegará automáticamente (si auto-deploy está activo)

---

## 🎉 ¡LISTO!

Tu sitio web estará disponible en:
- **Easypanel:** https://licea-intelligence-website.tu-panel.easypanel.host
- **Dominio personalizado:** https://liceaintelgroup.com (si lo configuraste)

### Próximos Pasos:
1. ✅ Prueba el formulario de contacto
2. ✅ Verifica que los datos lleguen a n8n
3. ✅ Comparte el link con tu equipo
4. ✅ Configura Google Analytics (opcional)
5. ✅ Agrega más contenido según necesites

---

## 📞 SOPORTE

**Problemas con el código:**
- Email: ventas@liceaintelgroup.com

**Problemas con Easypanel:**
- Docs: https://easypanel.io/docs
- Discord: https://discord.gg/easypanel

**Problemas con GitHub:**
- Docs: https://docs.github.com

---

**Creado:** Febrero 2026  
**Versión:** 1.0.0
