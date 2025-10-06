# 📸 Cómo Actualizar el Banner de Sponsors

El banner de sponsors aparece en la **página de inicio**, justo después del Hero principal. Es un scroll infinito con los logos de los sponsors activos.

---

## 🎯 Pasos para Agregar un Nuevo Sponsor

### **1. Subir el Logo del Sponsor**

Subí el logo a la carpeta:
```
/public/logos-sponsors/
```

**Recomendaciones para el logo:**
- Formato: PNG con fondo transparente (preferido) o JPG
- Tamaño: Aproximadamente 300x150px (ratio 2:1)
- Peso: Menos de 100KB (comprimilo con TinyPNG si es necesario)
- Nombre del archivo: `logo-nombre-sponsor.png`
  - Ejemplo: `logo-cerveceria-artesanal.png`

**Ejemplo de estructura:**
```
public/
└── logos-sponsors/
    ├── logo-ramos-generales.png
    ├── logo-de-pasarela.png
    ├── logo-pelu-dl.png
    └── logo-nuevo-sponsor.png  ← Tu nuevo logo aquí
```

---

### **2. Actualizar el JSON de Configuración**

Abrí el archivo:
```
/public/sponsors-banner.json
```

Agregá una nueva entrada al array `sponsors`:

```json
{
  "sponsors": [
    {
      "id": 1,
      "nombre": "Ramos Generales Pub",
      "logo": "/logos-sponsors/logo-ramos-generales.png",
      "link": "https://www.instagram.com/ramosgeneralespub/",
      "activo": true
    },
    {
      "id": 4,
      "nombre": "Nuevo Sponsor",
      "logo": "/logos-sponsors/logo-nuevo-sponsor.png",
      "link": "https://instagram.com/nuevo_sponsor",
      "activo": true
    }
  ]
}
```

**Explicación de los campos:**
- `id`: Número único (el siguiente disponible)
- `nombre`: Nombre del sponsor (para el atributo alt de la imagen)
- `logo`: Ruta al logo (siempre empieza con `/logos-sponsors/`)
- `link`: URL del Instagram, WhatsApp o web del sponsor
- `activo`: `true` para mostrarlo, `false` para ocultarlo sin borrarlo

---

### **3. Deploy Automático**

Una vez que hagas commit y push, el sitio se actualiza automáticamente:

```bash
git add public/logos-sponsors/logo-nuevo-sponsor.png
git add public/sponsors-banner.json
git commit -m "Agregar sponsor: Nuevo Sponsor"
git push origin main
```

Esperá 2-4 minutos y el nuevo sponsor aparecerá en el banner.

---

## ✏️ Casos de Uso Comunes

### **Ocultar un sponsor temporalmente (sin borrarlo)**

Cambiá `"activo": false` en el JSON:

```json
{
  "id": 2,
  "nombre": "De Pasarela",
  "logo": "/logos-sponsors/logo-de-pasarela.png",
  "link": "https://www.instagram.com/de__pasarela/",
  "activo": false
}
```

### **Cambiar el link de un sponsor**

Editá el campo `"link"`:

```json
{
  "id": 1,
  "nombre": "Ramos Generales Pub",
  "logo": "/logos-sponsors/logo-ramos-generales.png",
  "link": "https://wa.me/5493511234567",  ← Nuevo link de WhatsApp
  "activo": true
}
```

### **Reemplazar el logo de un sponsor**

1. Subí el nuevo logo con el mismo nombre (o uno nuevo)
2. Actualizá la ruta en el JSON si cambió el nombre:

```json
{
  "id": 1,
  "nombre": "Ramos Generales Pub",
  "logo": "/logos-sponsors/logo-ramos-nuevo.png",  ← Nuevo logo
  "link": "https://www.instagram.com/ramosgeneralespub/",
  "activo": true
}
```

### **Eliminar un sponsor completamente**

Borrá su entrada del JSON:

```json
{
  "sponsors": [
    // Borramos este sponsor
    // {
    //   "id": 2,
    //   "nombre": "Sponsor Viejo",
    //   ...
    // },
    {
      "id": 1,
      "nombre": "Ramos Generales Pub",
      ...
    }
  ]
}
```

Opcionalmente, también podés borrar su logo de `/public/logos-sponsors/`.

---

## 🎨 Características del Banner

### **Diseño:**
- ✅ Scroll automático infinito
- ✅ Se pausa al hacer hover
- ✅ Logos se iluminan al pasar el mouse
- ✅ Responsive (se adapta a móvil)
- ✅ Clickeable (abre el link del sponsor en nueva pestaña)

### **Performance:**
- ✅ Carga lazy de imágenes
- ✅ Animación optimizada con `will-change`
- ✅ Reduce animaciones si el usuario lo prefiere (accesibilidad)

---

## 📊 Ejemplo Completo

Archivo `sponsors-banner.json` con 4 sponsors:

```json
{
  "sponsors": [
    {
      "id": 1,
      "nombre": "Ramos Generales Pub",
      "logo": "/logos-sponsors/logo-ramos-generales.png",
      "link": "https://www.instagram.com/ramosgeneralespub/",
      "activo": true
    },
    {
      "id": 2,
      "nombre": "De Pasarela - Beer Truck",
      "logo": "/logos-sponsors/logo-de-pasarela.png",
      "link": "https://www.instagram.com/de__pasarela/",
      "activo": true
    },
    {
      "id": 3,
      "nombre": "D. Ledesma - Peluquería",
      "logo": "/logos-sponsors/logo-pelu-dl.png",
      "link": "https://wa.me/5493516533444",
      "activo": true
    },
    {
      "id": 4,
      "nombre": "Cervecería Artesanal",
      "logo": "/logos-sponsors/logo-cerveceria.png",
      "link": "https://instagram.com/cerveceria_artesanal",
      "activo": true
    }
  ]
}
```

---

## 🔧 Troubleshooting

### **El logo no aparece**
- Verificá que el archivo esté en `/public/logos-sponsors/`
- Verificá que la ruta en el JSON sea correcta (empieza con `/logos-sponsors/`)
- Verificá que `"activo": true`
- Hacé hard refresh del navegador: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)

### **El logo se ve pixelado**
- Subí un logo de mayor resolución (mínimo 300x150px)
- Asegurate que sea PNG de buena calidad

### **El logo se ve cortado**
- El contenedor se ajusta automáticamente
- Podés editar `SponsorsBanner.css` si necesitás más espacio:
  ```css
  .sponsor-banner-logo {
    max-width: 180px;  /* Aumentá este valor */
    max-height: 80px;  /* o este */
  }
  ```

---

## 💰 Cobrar por Publicidad

### **Paquetes sugeridos:**

**Básico** ($10.000/año):
- Logo en banner de inicio
- Link a Instagram/WhatsApp

**Destacado** ($20.000/año):
- Logo más grande en banner
- Aparición en sección de sponsors completa
- Mención en redes

**Premium** ($30.000/año):
- Todo lo anterior
- Logo en Hero principal
- Post exclusivo mensual

---

**¿Dudas?** Revisá el código en:
- Componente: `/src/components/SponsorsBanner.js`
- Estilos: `/src/components/SponsorsBanner.css`
- JSON: `/public/sponsors-banner.json`
