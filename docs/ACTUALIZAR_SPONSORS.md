# 🤝 GUÍA: Actualizar Sponsors

## ⚡ Pasos Rápidos (3 minutos)

### 1️⃣ Subir el logo del sponsor (OPCIONAL)

```bash
# Guardá el logo en esta carpeta:
public/logos-sponsors/nombre-logo.png

# Ejemplo: public/logos-sponsors/logo-pelu-dl.png
```

**Formatos aceptados:** `.png`, `.jpg`, `.jpeg`, `.svg`, `.webp`
**Tamaño recomendado:** Máximo 200KB, 400x400px (transparente si es PNG)

### 2️⃣ Editar el archivo JSON

Abrí el archivo: **`public/sponsors.json`**

```json
{
  "sponsors": [
    {
      "id": 1,
      "nombre": "D. Ledesma - Peluquería",
      "categoria": "Servicios",
      "eslogan": "Cortes con estilo, atención personalizada",
      "descripcion": "D. Ledesma es la barbería y peluquería de referencia...",
      "logo": "/logos-sponsors/logo-pelu-dl.png",
      "tipo": "principal",
      "contacto": {
        "direccion": "Calle Falsa 123, Despeñaderos",
        "telefono": "+54 351 123 4567",
        "whatsapp": "https://wa.me/5493511234567?text=Hola!",
        "email": "contacto@dledesma.com",
        "web": "https://dledesma.com",
        "instagram": "https://instagram.com/dledesma",
        "facebook": "https://facebook.com/dledesma"
      },
      "beneficios": "Descuento 15% mostrando la remera del equipo"
    }
  ]
}
```

### 3️⃣ Tipos de Sponsors

**`"tipo": "principal"`** → Los Grandes de Siempre
- Logo grande
- Tarjeta destacada con fondo dorado
- Botón de contacto
- Máxima visibilidad

**`"tipo": "colaborador"`** → Los Colaboradores de Corazón
- Logo mediano
- Tarjeta estándar
- Sin botón de contacto

**`"tipo": "amigo"`** → Amigos del Club
- Logo pequeño
- Tarjeta compacta
- Diseño simple

### 4️⃣ Categorías disponibles

- `"Gastronomía"` - Bares, restaurantes, kioscos
- `"Servicios"` - Peluquerías, talleres, ferreterías
- `"Deportes"` - Casas deportivas
- `"Comercio"` - Comercios en general
- `"Salud"` - Farmacias, consultorios

---

## 📝 Plantilla para Nuevo Sponsor

```json
{
  "id": 99,
  "nombre": "",
  "categoria": "Servicios",
  "eslogan": "",
  "descripcion": "",
  "logo": "/logos-sponsors/logo-nombre.png",
  "tipo": "principal",
  "contacto": {
    "direccion": "",
    "telefono": "",
    "whatsapp": "",
    "email": "",
    "web": "",
    "instagram": "",
    "facebook": ""
  },
  "beneficios": ""
}
```

---

## 💡 Tips

### Sin logo personalizado?
Podés usar emojis:
```json
"logo": "✂️"
```

### Logo desde internet?
Podés usar URLs completas:
```json
"logo": "https://ejemplo.com/logo.png"
```

### ¿Cómo ordenar los sponsors?
El `"id"` determina el orden. Menor número = aparece primero.

### Contacto WhatsApp
Formato correcto:
```json
"whatsapp": "https://wa.me/5493511234567?text=Hola!%20Vengo%20por%20Tercer%20Tiempo%20FC"
```

---

## 🔄 Ejemplo Completo de Agregar Sponsor

**Situación:** Nuevo sponsor "Pizzería Don Carlos"

### Paso 1: Subir logo
```bash
public/logos-sponsors/logo-pizzeria-carlos.png
```

### Paso 2: Agregar al JSON

Abrí `public/sponsors.json` y agregá al final del array `"sponsors"`:

```json
{
  "id": 10,
  "nombre": "Pizzería Don Carlos",
  "categoria": "Gastronomía",
  "eslogan": "Las mejores pizzas de Despeñaderos",
  "descripcion": "Desde 1995 haciendo las mejores pizzas a la piedra de la zona. La pizza preferida de la banda.",
  "logo": "/logos-sponsors/logo-pizzeria-carlos.png",
  "tipo": "principal",
  "contacto": {
    "direccion": "Av. San Martín 456, Despeñaderos",
    "telefono": "+54 351 999 8888",
    "whatsapp": "https://wa.me/5493519998888?text=Hola!%20Vengo%20por%20Tercer%20Tiempo%20FC",
    "instagram": "https://instagram.com/pizzeriacarlos"
  },
  "beneficios": "2x1 en pizzas los días de partido mostrando la remera"
}
```

### Paso 3: Guardar y verificar
- Guardá el archivo JSON
- Refrescá http://localhost:3000/#sponsors
- ¡El nuevo sponsor aparece!

---

## 📦 Estructura de Archivos

```
public/
├── sponsors.json                    ← EDITAR ACÁ ⚡
├── logos-sponsors/
│   ├── logo-pelu-dl.png            ← TUS LOGOS ACÁ 🖼️
│   ├── logo-pizzeria-carlos.png
│   └── logo-bar-el-colo.png
```

---

## ❌ Errores Comunes

| Error | Solución |
|-------|----------|
| Logo no se ve | Verificá que la ruta sea `/logos-sponsors/nombre.png` (con `/` al inicio) |
| JSON roto | Verificá comas `,` entre objetos y que todas las `"` estén cerradas |
| Sponsor no aparece | Verificá que esté dentro del array `"sponsors": [ ... ]` |
| Logo muy grande | Redimensioná a máximo 400x400px antes de subir |

---

## 🎨 Optimizar Logos

### Tamaño recomendado:
- **Ancho/Alto:** 400x400px (cuadrado)
- **Peso:** Menos de 200KB
- **Formato:** PNG con transparencia (mejor) o JPG

### Herramientas online gratuitas:
- **Redimensionar:** https://www.iloveimg.com/resize-image
- **Comprimir:** https://tinypng.com/
- **Quitar fondo:** https://www.remove.bg/

---

## 🔍 Verificar JSON

Si el sitio no carga o hay errores, verificá la sintaxis:
1. Copiá todo el contenido de `sponsors.json`
2. Pegalo en: https://jsonlint.com/
3. Click en "Validate JSON"
4. Corregí los errores señalados

---

## 📞 ¿Problemas?

1. **JSON inválido:** Usá https://jsonlint.com/ para validar
2. **Logo no carga:** Verificá que el archivo exista en `public/logos-sponsors/`
3. **Cambios no se ven:** Refrescá con `Ctrl + F5` (Windows) o `Cmd + Shift + R` (Mac)

---

**Última actualización:** Octubre 2025
**Mantenido por:** Tercer Tiempo FC Dev Team 💚⚽
