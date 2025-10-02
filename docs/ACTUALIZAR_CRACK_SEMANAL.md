# 🏆 GUÍA RÁPIDA: Actualizar el Crack de la Semana

## ⚡ Pasos Rápidos (3 minutos)

### 1️⃣ Subir la foto del jugador (OPCIONAL)

```bash
# Guardá la foto en esta carpeta:
public/fotos-jugadores/nombre-jugador.jpg

# Ejemplo: public/fotos-jugadores/toti.jpg
```

### 2️⃣ Editar el archivo JSON

Abrí el archivo: **`public/crack-de-la-semana.json`**

**IMPORTANTE:** Cuando agregues un nuevo crack semanal:
1. El crack actual pasa a ser el **primero** de "cracksAnteriores"
2. Los demás se mueven una posición (incrementá `semanasPasadas` en 1)
3. Mantené máximo **3 cracks anteriores** (eliminá el más viejo)

```json
{
  "jugadorActual": {
    "nombre": "Santiago Toti",              ← Nombre completo
    "apodo": "El Toti",                     ← Apodo sin comillas
    "posicion": "Delantero",                ← Posición
    "foto": "/fotos-jugadores/toti.jpg",    ← Ruta de la foto (o null)
    "partidosJugados": 15,                  ← Total de partidos jugados
    "goles": 12,                            ← Goles en el torneo
    "asistencias": 3,                       ← Asistencias
    "rendimiento": 92,                      ← Porcentaje 0-100
    "laRompioPor": "¡Hat-trick en el clásico!",
    "fecha": "2025-10-09"                   ← Fecha del reconocimiento
  },
  "cracksAnteriores": [
    {
      "nombre": "Matías González",          ← El que ERA crack actual
      "apodo": "El Colo",
      "iniciales": "MG",                    ← 2 letras para el placeholder
      "foto": null,                         ← null si no tiene foto
      "destacadoPor": "2 golazos",          ← Descripción corta
      "semanasPasadas": 1                   ← Semana pasada
    },
    {
      "nombre": "Federico Martínez",
      "apodo": "La Muralla",
      "iniciales": "FM",
      "foto": null,
      "destacadoPor": "3 atajadas",
      "semanasPasadas": 2                   ← Hace 2 semanas
    },
    {
      "nombre": "Juan Pérez",
      "apodo": "El Profe",
      "iniciales": "JP",
      "foto": null,
      "destacadoPor": "2 goles",
      "semanasPasadas": 3                   ← Hace 3 semanas
    }
  ]
}
```

### 3️⃣ Guardar y listo! ✅

- Al guardar el JSON, la página se actualiza automáticamente
- Verificá en: http://localhost:3000 (scroll down a "Crack de la Cancha")

---

## 📝 Plantilla de Copy-Paste

### Para el jugador actual:
```json
{
  "nombre": "",
  "apodo": "",
  "posicion": "Mediocampista",
  "foto": null,
  "partidosJugados": 0,
  "goles": 0,
  "asistencias": 0,
  "rendimiento": 85,
  "laRompioPor": "",
  "fecha": "2025-10-02"
}
```

### Para cada crack anterior:
```json
{
  "nombre": "",
  "apodo": "",
  "iniciales": "XX",
  "foto": null,
  "destacadoPor": "",
  "semanasPasadas": 1
}
```

---

## 🎯 Posiciones válidas

- `"Arquero"`
- `"Defensor"`
- `"Mediocampista"`
- `"Delantero"`

---

## 💡 Tips

### Sin foto?
```json
"foto": null
```
→ Se mostrará un placeholder con las iniciales del jugador

### Foto desde internet?
```json
"foto": "https://ejemplo.com/foto.jpg"
```
→ Podés usar URLs completas

### ¿Cuántos cracks anteriores mostrar?
- **Máximo 3** (los más recientes)
- Si hay menos de 3, no pasa nada
- Si no querés mostrar ninguno: `"cracksAnteriores": []`

---

## 🔄 Ejemplo COMPLETO de actualización semanal

**Situación:** Es el 9 de Octubre 2025 y querés destacar a Toti

### ANTES (crack-de-la-semana.json actual):
```json
{
  "jugadorActual": {
    "nombre": "Matías González",
    "apodo": "El Colo",
    ...
  },
  "cracksAnteriores": [
    {"nombre": "Federico Martínez", "semanasPasadas": 1},
    {"nombre": "Juan Pérez", "semanasPasadas": 2},
    {"nombre": "Pablo Navarro", "semanasPasadas": 3}
  ]
}
```

### DESPUÉS (actualizado):
```json
{
  "jugadorActual": {
    "nombre": "Santiago Toti",
    "apodo": "El Toti",
    "posicion": "Delantero",
    "foto": "/fotos-jugadores/toti.jpg",
    "partidosJugados": 15,
    "goles": 12,
    "asistencias": 3,
    "rendimiento": 92,
    "laRompioPor": "¡Hat-trick en el clásico + aguante todo el partido!",
    "fecha": "2025-10-09"
  },
  "cracksAnteriores": [
    {
      "nombre": "Matías González",
      "apodo": "El Colo",
      "iniciales": "MG",
      "foto": null,
      "destacadoPor": "2 golazos y asado épico",
      "semanasPasadas": 1
    },
    {
      "nombre": "Federico Martínez",
      "apodo": "La Muralla",
      "iniciales": "FM",
      "foto": null,
      "destacadoPor": "3 atajadas clave",
      "semanasPasadas": 2
    },
    {
      "nombre": "Juan Pérez",
      "apodo": "El Profe",
      "iniciales": "JP",
      "foto": null,
      "destacadoPor": "2 goles",
      "semanasPasadas": 3
    }
  ]
}
```

**Cambios realizados:**
1. ✅ Toti es el nuevo crack actual
2. ✅ El Colo pasó a ser el 1º de cracks anteriores (semana pasada)
3. ✅ La Muralla pasó de 1 → 2 semanas
4. ✅ El Profe pasó de 2 → 3 semanas
5. ✅ Pablo (que era 3 semanas) se eliminó (solo mostramos 3)

---

## ❌ Errores comunes

| Error | Solución |
|-------|----------|
| No se ve la foto | Verificá que la ruta sea `/fotos-jugadores/nombre.jpg` |
| JSON roto | Verificá que todas las comillas `"` estén cerradas y todas las comas `,` estén |
| No se actualiza | Refrescá la página con `Ctrl + F5` (Windows) o `Cmd + Shift + R` (Mac) |
| No aparecen cracks anteriores | Verificá que `"cracksAnteriores"` tenga al menos 1 elemento |
| Aparece "Cargando..." | El JSON tiene un error de sintaxis, verificá en https://jsonlint.com/ |

---

## 📦 Estructura de archivos

```
public/
├── crack-de-la-semana.json          ← EDITAR ACÁ ⚡
├── fotos-jugadores/
│   ├── README.md
│   ├── .gitkeep
│   ├── toti.jpg                     ← TUS FOTOS ACÁ 📸
│   ├── colo.jpg
│   └── muralla.jpg
```

---

## 📞 ¿Problemas?

1. **Verificá sintaxis JSON:** https://jsonlint.com/
2. **Consola del navegador:** Presioná `F12` y revisá la pestaña "Console"
3. **Verificá que la foto exista:** `public/fotos-jugadores/nombre.jpg`
4. **Refrescá con cache limpio:** `Ctrl + Shift + R` o `Cmd + Shift + R`

---

## 🎬 Video tutorial (próximamente)

Si necesitás ayuda visual, grabá un video de 2 minutos mostrando cómo editar el JSON.

---

**Última actualización:** Octubre 2025
**Mantenido por:** Tercer Tiempo FC Dev Team 💚⚽
