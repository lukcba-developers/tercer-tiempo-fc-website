# 📸 Fotos de Jugadores - Crack de la Semana

## ✅ Cómo actualizar el Crack de la Semana

### Paso 1: Subir la foto del jugador

1. Guardá la foto del jugador en esta carpeta (`public/fotos-jugadores/`)
2. Nombrala con un nombre simple, ejemplo: `colo.jpg`, `muralla.jpg`, `toti.jpg`
3. Formatos aceptados: `.jpg`, `.jpeg`, `.png`, `.webp`
4. Tamaño recomendado: máximo 500KB, 800x800px

### Paso 2: Editar el archivo JSON

1. Abrí el archivo: `public/crack-de-la-semana.json`
2. Editá solo la sección `"jugadorActual"`:

```json
{
  "jugadorActual": {
    "nombre": "Nombre Apellido",           // Nombre completo del jugador
    "apodo": "El Apodo",                   // Apodo sin comillas
    "posicion": "Mediocampista",           // Arquero, Defensor, Mediocampista, Delantero
    "foto": "/fotos-jugadores/foto.jpg",   // Nombre de la foto que subiste
    "partidosJugados": 12,                 // Cantidad de partidos jugados
    "goles": 8,                            // Goles en el torneo
    "asistencias": 5,                      // Asistencias en el torneo
    "rendimiento": 85,                     // Porcentaje de rendimiento (0-100)
    "laRompioPor": "¡Descripción corta de por qué es el crack!",
    "fecha": "2025-10-02"                  // Fecha del reconocimiento (YYYY-MM-DD)
  }
}
```

### Paso 3: Guardar y listo! 🎉

- Al guardar el archivo JSON, la página se actualiza automáticamente
- **NO necesitás reiniciar el servidor ni hacer nada más**
- Verificá en: http://localhost:3000

---

## 🔄 Ejemplo de actualización semanal

**Situación:** Querés destacar a "Toti" por la semana del 9 de octubre

1. Guardá `toti.jpg` en esta carpeta
2. Editá `crack-de-la-semana.json`:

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
  }
}
```

3. Guardá y refrescá la página

---

## ❓ Preguntas frecuentes

**Q: ¿Qué pasa si no tengo foto del jugador?**
- Poné `"foto": null` y se mostrará un placeholder con las iniciales

**Q: ¿Puedo usar fotos desde internet?**
- Sí, podés poner la URL completa: `"foto": "https://ejemplo.com/foto.jpg"`

**Q: ¿Cómo agrego jugadores a "Cracks Anteriores"?**
- Editá la sección `"cracksAnteriores"` en el JSON (máximo 3 jugadores)

**Q: ¿Dónde veo los cambios?**
- En la sección "¡El Crack de la Cancha de la Fecha!" de la página principal

---

## 📋 Plantilla vacía para copiar

```json
{
  "nombre": "",
  "apodo": "",
  "posicion": "",
  "foto": "/fotos-jugadores/",
  "partidosJugados": 0,
  "goles": 0,
  "asistencias": 0,
  "rendimiento": 0,
  "laRompioPor": "",
  "fecha": ""
}
```

---

## 📸 Fotos del Plantel Completo

Esta carpeta también contiene las fotos de todos los jugadores del plantel que aparecen en la sección "La Banda".

### 📋 Cómo agregar fotos del plantel:

1. **Nombrá las fotos** siguiendo el formato: `nombre-apellido.jpg`
   - Ejemplos: `felipe-mischis.jpg`, `lucas-benavidez.jpg`

2. **Guardá la foto** en esta carpeta (`public/fotos-jugadores/`)

3. **Actualizá el JSON** en `public/plantel.json`:
   ```json
   {
     "id": 10,
     "nombre": "Felipe",
     "apellido": "Mischis",
     "foto": "/fotos-jugadores/felipe-mischis.jpg",
     ...
   }
   ```

### ✅ Especificaciones:
- **Tamaño**: 400x400px o 500x500px
- **Formato**: JPG o PNG
- **Peso**: Máx. 200KB
- **Aspecto**: Cuadrada (1:1)

Las fotos se muestran en círculos de 80x80px con efecto hover. Si falta una foto, se muestran las iniciales del jugador automáticamente.

Ver guía completa en: `docs/ACTUALIZAR_PLANTEL.md`
