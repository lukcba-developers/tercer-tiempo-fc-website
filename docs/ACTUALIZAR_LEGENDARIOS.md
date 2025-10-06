# 📜 Cómo Actualizar los Legendarios del Equipo

Este documento te explica cómo agregar, modificar o eliminar jugadores de la sección **"Las Leyendas del Equipo"** en la página de Historia.

---

## 📂 Archivos Involucrados

1. **`/public/legendarios.json`** - Contiene la información de todos los legendarios
2. **`/public/fotos-leyendas/`** - Carpeta donde se guardan las fotos de los legendarios
3. **`/src/components/History.js`** - Componente que muestra los legendarios (NO necesitas editarlo)

---

## ✅ Paso 1: Agregar la Foto del Legendario

1. **Consigue la foto** del jugador (formato JPG o PNG preferentemente)
2. **Renombra el archivo** siguiendo el formato: `nombre-apellido.jpg`
   - Ejemplo: `dario-ledesma.jpg`, `martin-godoy.jpg`
3. **Sube la foto** a la carpeta: `/public/fotos-leyendas/`

**Ruta completa de ejemplo:**
```
/public/fotos-leyendas/dario-ledesma.jpg
/public/fotos-leyendas/martin-godoy.jpg
/public/fotos-leyendas/tomas-olmos.jpg
```

---

## ✅ Paso 2: Editar el JSON

Abrí el archivo `/public/legendarios.json` y editá directamente.

### **Agregar un Nuevo Legendario**

Copia este template y agregalo al array de `legendarios`:

```json
{
  "id": 4,
  "nombre": "Juan",
  "apellido": "Pérez",
  "nombreCompleto": "Juan Pérez",
  "apodo": "El Crack",
  "posicion": "Mediocampista",
  "numero": 10,
  "foto": "/fotos-leyendas/juan-perez.jpg",
  "descripcion": "Descripción larga del jugador con su historia...",
  "descripcionCorta": "Descripción corta para preview",
  "temporadas": ["2023", "2024", "2025"],
  "logros": ["Goleador histórico", "Capitán legendario", "MVP 2024"]
}
```

**Campos:**
- `id`: Número único (incrementa del último)
- `nombre`: Nombre del jugador
- `apellido`: Apellido del jugador
- `nombreCompleto`: Nombre completo (se muestra en la card)
- `apodo`: Apodo/sobrenombre (ej: "El Último 10", "El Capitán")
- `posicion`: Arquero, Defensa, Mediocampista o Delantero
- `numero`: Número de camiseta (puede ser `null` si no tiene)
- `foto`: Ruta a la foto (ej: `/fotos-leyendas/juan-perez.jpg`)
- `descripcion`: Historia completa del jugador
- `descripcionCorta`: Resumen breve
- `temporadas`: Array con los años que jugó (ej: `["2023", "2024"]`)
- `logros`: Array de logros destacados (máximo 3-4 recomendado)

---

### **Modificar un Legendario Existente**

Simplemente editá los campos del jugador que quieras cambiar en el JSON.

**Ejemplo - Cambiar el apodo de Dario:**

```json
{
  "id": 1,
  "nombre": "Dario",
  "apellido": "Ledesma",
  "apodo": "El Maestro"  ← Cambiá esto
  ...
}
```

---

### **Eliminar un Legendario**

Borrá todo el objeto del jugador del array `legendarios`.

**Antes:**
```json
{
  "legendarios": [
    { "id": 1, "nombre": "Dario", ... },
    { "id": 2, "nombre": "Martin", ... },
    { "id": 3, "nombre": "Tomas", ... }
  ]
}
```

**Después (eliminando a Martin):**
```json
{
  "legendarios": [
    { "id": 1, "nombre": "Dario", ... },
    { "id": 3, "nombre": "Tomas", ... }
  ]
}
```

---

## 📋 Ejemplo Completo de JSON

```json
{
  "legendarios": [
    {
      "id": 1,
      "nombre": "Dario",
      "apellido": "Ledesma",
      "nombreCompleto": "Dario Ledesma",
      "apodo": "El Último 10",
      "posicion": "Mediocampista",
      "numero": 10,
      "foto": "/fotos-leyendas/dario-ledesma.jpg",
      "descripcion": "Es como tango bien bailado... **puro gambeta, toque fino y magia, el último 10 de verdad**.",
      "descripcionCorta": "El último 10 de verdad",
      "temporadas": ["2024", "2025"],
      "logros": ["Cerebro del equipo", "Genio con la pelota", "Goleador histórico"]
    },
    {
      "id": 2,
      "nombre": "Martin",
      "apellido": "Godoy",
      "nombreCompleto": "Martin Godoy",
      "apodo": "El Capitán",
      "posicion": "Defensa",
      "numero": null,
      "foto": "/fotos-leyendas/martin-godoy.jpg",
      "descripcion": "El líder que llevó al equipo a la gloria. Corazón de león.",
      "descripcionCorta": "Corazón de león y líder nato",
      "temporadas": ["2024", "2025"],
      "logros": ["Capitán histórico", "Líder del vestuario", "Ídolo de la hinchada"]
    },
    {
      "id": 3,
      "nombre": "Tomas",
      "apellido": "Olmos",
      "nombreCompleto": "Tomas Olmos",
      "apodo": "El Histórico",
      "posicion": "Delantero",
      "numero": 9,
      "foto": "/fotos-leyendas/placeholder.jpg",
      "descripcion": "Goleador implacable. El 9 que nunca se olvidará.",
      "descripcionCorta": "El 9 que nunca se olvidará",
      "temporadas": ["2024", "2025"],
      "logros": ["Máximo goleador de la historia", "Hat-trick en finales", "Leyenda viva"]
    }
  ]
}
```

---

## 🚀 Paso 3: Verificar los Cambios

1. **Guardá el archivo** `legendarios.json`
2. **Refrescá la página** de Historia en el navegador
3. Los cambios deberían aparecer automáticamente

Si la foto no carga:
- Verificá que la ruta en `"foto"` sea correcta
- Verificá que el archivo de imagen existe en `/public/fotos-leyendas/`
- Si no hay foto, se mostrará una estrella dorada ⭐ como placeholder

---

## 🖼️ Foto Placeholder (sin foto)

Si todavía no tenés la foto del jugador, usá:

```json
"foto": "/fotos-leyendas/placeholder.jpg"
```

Se mostrará una estrella dorada hasta que subas la foto real.

---

## 📝 Tips

- **Máximo 3 legendarios recomendado** para que se vean bien en la grid
- Los logros se muestran como badges dorados debajo del jugador
- La foto debe ser **cuadrada** idealmente (se recorta en círculo automáticamente)
- Si la descripción es muy larga, se mostrará truncada en la vista previa

---

## ❓ Preguntas Frecuentes

**P: ¿Puedo tener más de 3 legendarios?**
R: Sí, pero se verá mejor con 3. Si agregás más, la grid se expandirá automáticamente.

**P: ¿Qué pasa si no tengo foto del jugador?**
R: Usá `/fotos-leyendas/placeholder.jpg` y se mostrará una estrella dorada.

**P: ¿Puedo cambiar el orden de los legendarios?**
R: Sí, el orden en el JSON es el orden en que aparecen en la página.

**P: ¿Necesito reiniciar el servidor después de cambiar el JSON?**
R: No, solo refrescá la página. Los JSON se cargan dinámicamente.

---

¡Listo! Ahora podés actualizar los legendarios fácilmente. 🚀⚽
