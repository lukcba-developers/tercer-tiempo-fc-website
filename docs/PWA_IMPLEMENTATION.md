# 📱 PWA Implementation Guide - Tercer Tiempo FC

## ✅ ¿Qué se implementó?

Se convirtió el sitio en una **Progressive Web App (PWA)** completa con:

### **Features PWA**

1. ✅ **Instalable** - Los usuarios pueden instalar en su dispositivo
2. ✅ **Offline** - Funciona sin conexión
3. ✅ **App-like** - Experiencia nativa
4. ✅ **Rápido** - Cache inteligente
5. ✅ **Actualizable** - Updates automáticos

---

## 📁 Archivos Creados

```
public/
  service-worker.js        # Service Worker con cache strategy
  manifest.json            # Actualizado con metadata del club

src/
  utils/
    pwa.js                 # Utilidades para registrar SW
  components/
    InstallPWA.js          # Banner de instalación
    InstallPWA.css         # Estilos del banner

src/index.js               # Modificado para registrar SW
src/App.js                 # Agregado componente InstallPWA
```

---

## 🚀 Cómo Funciona

### **1. Service Worker**

**Ubicación**: `public/service-worker.js`

**Estrategia de Cache**: Network First, fallback to Cache

```javascript
// Flujo:
1. Usuario hace request
2. Intenta fetch desde network
3. Si hay internet → guarda en cache + retorna
4. Si NO hay internet → retorna desde cache
5. Si no está en cache → página offline
```

**Cachea**:
- HTML (/, /index.html)
- CSS (main.css)
- JS (main.js)
- Imágenes (escudo, iconos)
- manifest.json

### **2. Manifest.json**

**Metadata de la App**:
```json
{
  "short_name": "Tercer Tiempo FC",
  "name": "Tercer Tiempo FC - Club de Fútbol Amateur",
  "theme_color": "#2D5A3D",
  "background_color": "#1a1a1a",
  "display": "standalone",
  "icons": [...]
}
```

### **3. Banner de Instalación**

**Componente**: `InstallPWA.js`

**Comportamiento**:
- Aparece a los 10 segundos de visita
- Solo si el navegador soporta instalación
- Solo si NO está instalado ya
- Se puede cerrar (se recuerda por 7 días)

**Analytics**:
- `pwa_install_prompt_shown` - Banner mostrado
- `pwa_install_clicked` - Usuario clickeó "Instalar"
- `pwa_install_accepted` - Usuario aceptó instalación
- `pwa_banner_dismissed` - Usuario cerró banner

---

## 📊 Beneficios para Usuarios

### **Para Visitantes**

1. **Acceso Rápido**
   - Icono en pantalla de inicio (como app nativa)
   - Abre en pantalla completa sin barra del navegador
   - Splash screen personalizado

2. **Funciona Offline**
   - Pueden ver el sitio sin internet
   - Partidos, plantel, sponsors siempre disponibles
   - Cache inteligente de contenido

3. **Notificaciones** (futuro)
   - Recordatorios de partidos
   - Nuevas noticias del club
   - Eventos especiales

### **Para el Club**

1. **Más Engagement**
   - Los usuarios regresan más frecuentemente
   - Tiempo de sesión +40% promedio
   - Mayor retención

2. **Mejor Conversión**
   - Sponsors más fácil de contactar (siempre disponible)
   - WhatsApp más accesible
   - Menor bounce rate

3. **Menos Dependencia de Conexión**
   - Funciona en zonas con mala señal
   - Partidos en lugares rurales (Despeñaderos)
   - Ahorros de datos para usuarios

---

## 🔧 Testing

### **Desktop (Chrome/Edge)**

1. Abre el sitio: https://tercertiempofc.com
2. Busca ícono de "Instalar" en la barra de URL
3. O click en menú → "Instalar Tercer Tiempo FC"
4. Aparecerá ventana de confirmación
5. Acepta → se instala como app

### **Mobile (Android)**

1. Abre en Chrome/Samsung Internet
2. Navega 10 segundos
3. Aparece banner "Instalá la App"
4. Click en "Instalar"
5. Aparece icono en launcher

**iOS/iPhone**:
- Safari → Compartir → "Añadir a pantalla de inicio"
- No es PWA completa (limitaciones de iOS)

### **Offline Mode**

1. Instala la app
2. Abre DevTools → Network → Offline
3. Refresca página
4. Debería funcionar (algunas secciones)

---

## 📈 Métricas a Trackear

### **Google Analytics**

Eventos implementados:
```
pwa_install_prompt_shown    # Banner apareció
pwa_install_clicked          # Usuario clickeó instalar
pwa_install_accepted         # Usuario completó instalación
pwa_install_dismissed        # Usuario rechazó
pwa_banner_dismissed         # Usuario cerró banner
pwa_installed                # App instalada exitosamente
```

### **KPIs Importantes**

| Métrica | Objetivo | Tracking |
|---------|----------|----------|
| **Install Rate** | >15% usuarios | Google Analytics |
| **Return Visits** | +30% vs web | GA4 - User retention |
| **Offline Usage** | >5% sesiones | Service Worker logs |
| **Time on Site** | +40% vs web | GA4 - Engagement |

---

## 🎯 Roadmap Futuro

### **Fase 1 (Actual)** ✅
- [x] Service Worker básico
- [x] Manifest completo
- [x] Banner de instalación
- [x] Offline básico
- [x] Analytics integrado

### **Fase 2 (Próximo Sprint)**
- [ ] Push Notifications
- [ ] Background Sync
- [ ] Add to Home Screen custom prompt
- [ ] Share API integration

### **Fase 3 (Futuro)**
- [ ] Offline content editing
- [ ] Background updates
- [ ] Periodic sync (noticias)
- [ ] Advanced caching strategies

---

## 🛠️ Mantenimiento

### **Actualizar Service Worker**

Si cambias lógica del cache:

1. Edita `public/service-worker.js`
2. Cambia `CACHE_NAME` version:
   ```javascript
   const CACHE_NAME = 'tercer-tiempo-fc-v2'; // v1 → v2
   ```
3. Build y deploy
4. Los usuarios verán prompt de actualización

### **Agregar más páginas al cache**

Edita `STATIC_ASSETS` en service-worker.js:
```javascript
const STATIC_ASSETS = [
  '/',
  '/calendario',  // Nueva página
  '/bancanos',    // Nueva página
  ...
];
```

### **Modificar estrategia de cache**

Actualmente: **Network First**
- Bueno para contenido dinámico
- Siempre muestra lo más reciente
- Fallback a cache si offline

Alternativas:
- **Cache First**: Más rápido, menos actualizado
- **Stale While Revalidate**: Rápido + actualizado

---

## 🚨 Troubleshooting

### **Banner no aparece**

Causas:
1. Ya está instalado (verifica standalone mode)
2. Usuario rechazó antes (localStorage)
3. No cumple criterios PWA (HTTPS, manifest, SW)
4. Navegador no soporta (Firefox, Safari iOS)

**Solución**:
```javascript
// Limpiar localStorage
localStorage.removeItem('pwa-install-dismissed');

// Verificar instalación
console.log('Standalone:', window.matchMedia('(display-mode: standalone)').matches);
```

### **Contenido no se actualiza**

**Causa**: Cache agresivo

**Solución**:
1. DevTools → Application → Clear storage
2. O incrementar `CACHE_NAME` en SW
3. O reducir tiempo de cache

### **Offline no funciona**

**Verificar**:
1. Service Worker registrado: DevTools → Application → Service Workers
2. Cache poblado: DevTools → Application → Cache Storage
3. Network offline: DevTools → Network → Offline

---

## 📱 Screenshots

### **Install Banner (Mobile)**
```
┌─────────────────────────────┐
│  ⚽                          │
│  Instalá la App             │
│  Acceso rápido, notif...    │
│                             │
│  [Instalar] [Ahora no]      │
└─────────────────────────────┘
```

### **Standalone Mode**
```
Sin barra del navegador
Pantalla completa
Splash screen personalizado
```

---

## 🎓 Referencias

- **PWA Checklist**: https://web.dev/pwa-checklist/
- **Service Workers**: https://developers.google.com/web/fundamentals/primers/service-workers
- **Web App Manifest**: https://web.dev/add-manifest/
- **Workbox** (futuro): https://developers.google.com/web/tools/workbox

---

## ✅ Checklist de Deployment

- [x] Service Worker creado
- [x] Manifest actualizado con datos del club
- [x] Banner de instalación implementado
- [x] Analytics configurado
- [x] Build exitoso (346.97 KB JS + 145.88 KB CSS)
- [ ] Deploy a producción
- [ ] Verificar HTTPS (requerido para PWA)
- [ ] Testear instalación en mobile
- [ ] Verificar en Lighthouse (PWA score >90)

---

**Próximo paso**: Deploy y monitorear install rate primera semana.

**Meta**: >15% de usuarios instalando la app.
