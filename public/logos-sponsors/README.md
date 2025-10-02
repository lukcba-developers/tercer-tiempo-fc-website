# 🖼️ Logos de Sponsors

Esta carpeta contiene los logos de todos los sponsors del equipo.

## 📏 Especificaciones Recomendadas

- **Formato:** PNG con transparencia (preferido) o JPG
- **Tamaño:** 400x400px (cuadrado)
- **Peso máximo:** 200KB por imagen
- **Resolución:** 72-150 DPI

## 📂 Nomenclatura de Archivos

```
logo-nombre-sponsor.png
```

**Ejemplos:**
- `logo-pelu-dl.png` → D. Ledesma Peluquería
- `logo-bar-el-colo.png` → Bar El Colo
- `logo-pizzeria-carlos.png` → Pizzería Don Carlos

**Reglas:**
- Solo minúsculas
- Sin espacios (usar guiones `-`)
- Sin acentos ni caracteres especiales
- Extensión en minúscula (`.png`, `.jpg`)

## 🎨 Cómo Optimizar Logos

### 1. Redimensionar (si es muy grande)
https://www.iloveimg.com/resize-image
- Configurá: 400px x 400px
- Mantené proporciones si es rectangular

### 2. Comprimir (si pesa más de 200KB)
https://tinypng.com/
- Arrastrá tu imagen
- Descargá la versión comprimida

### 3. Quitar fondo (opcional)
https://www.remove.bg/
- Subí la imagen
- Descargá el PNG con transparencia

## 📝 Proceso Completo

1. **Preparar logo**
   - Redimensionar a 400x400px máximo
   - Comprimir a menos de 200KB
   - Quitar fondo si es necesario

2. **Guardar en esta carpeta**
   ```bash
   public/logos-sponsors/logo-nombre.png
   ```

3. **Actualizar JSON**
   Editá `public/sponsors.json`:
   ```json
   {
     "logo": "/logos-sponsors/logo-nombre.png"
   }
   ```

4. **Verificar**
   - Abrí http://localhost:3000/#sponsors
   - El logo debería verse nítido y centrado

## ✅ Checklist de Calidad

- [ ] Logo es cuadrado o tiene proporciones 1:1
- [ ] Fondo transparente (si es PNG)
- [ ] Peso menor a 200KB
- [ ] Nombre de archivo sin espacios ni mayúsculas
- [ ] Se ve nítido en pantalla
- [ ] Colores coinciden con la marca

## 🚫 Qué NO hacer

❌ Subir imágenes muy pesadas (>500KB)
❌ Usar nombres con espacios: `logo Bar El Colo.png`
❌ Logos pixelados o de baja calidad
❌ Logos con texto ilegible
❌ Imágenes muy horizontales o verticales (se verán mal)

## 📊 Logos Actuales

- ✅ `logo-pelu-dl.png` - D. Ledesma Peluquería (122KB)

---

**Tip:** Si no tenés logo, podés usar emojis en el JSON:
```json
"logo": "✂️"
```
