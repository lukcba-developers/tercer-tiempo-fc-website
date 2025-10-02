# 📋 Cómo Actualizar el Plantel del Equipo

Esta guía te explica cómo actualizar la información del plantel de Tercer Tiempo FC de forma fácil y rápida, sin tocar código.

---

## 📍 Ubicación de los Archivos

### 1. **Datos del Plantel (JSON)**
```
public/plantel.json
```
Este archivo contiene toda la información de los jugadores, estadísticas y posiciones.

### 2. **Fotos de Jugadores**
```
public/fotos-jugadores/
```
Esta carpeta contiene las fotos de cada jugador.

---

## ✏️ Actualizar Información de un Jugador

### Ejemplo: Actualizar estadísticas de Felipe Mischis

1. Abrí el archivo `public/plantel.json`
2. Buscá el jugador por nombre:

```json
{
  "id": 10,
  "nombre": "Felipe",
  "apellido": "Mischis",
  "nombreCompleto": "Felipe Mischis",
  "apodo": "El Colo",
  "posicion": "Defensa",
  "numero": null,
  "foto": "/fotos-jugadores/feli.jpeg",
  "descripcion": "Lo que no tengo de habilidad se equilibra con actitud...",
  "descripcionCorta": "Actitud de cordobés enojado: no pasa nadie",
  "estadisticas": {
    "partidosJugados": 5,
    "goles": 1,
    "asistencias": 1,
    "tarjetasAmarillas": 0,
    "tarjetasRojas": 0
  },
  "activo": true
}
```

3. Modificá los valores que necesites:
   - `partidosJugados`: Número de partidos jugados
   - `goles`: Cantidad de goles
   - `asistencias`: Cantidad de asistencias
   - `tarjetasAmarillas`: Tarjetas amarillas
   - `tarjetasRojas`: Tarjetas rojas

4. Guardá el archivo

5. Recargá la página - ¡Listo! Los cambios se ven automáticamente.

---

## ➕ Agregar un Jugador Nuevo

1. Abrí `public/plantel.json`
2. Dentro del array `"jugadores"`, agregá un nuevo objeto al final:

```json
{
  "id": 13,
  "nombre": "Nombre",
  "apellido": "Apellido",
  "nombreCompleto": "Nombre Apellido",
  "apodo": "El Apodo",
  "posicion": "Delantero",
  "numero": null,
  "foto": "/fotos-jugadores/nombre-apellido.jpg",
  "descripcion": "Descripción larga con **markdown** y emojis ⚽",
  "descripcionCorta": "Descripción corta para mostrar en cards",
  "estadisticas": {
    "partidosJugados": 0,
    "goles": 0,
    "asistencias": 0,
    "tarjetasAmarillas": 0,
    "tarjetasRojas": 0
  },
  "activo": true
}
```

3. **Importante**: No te olvides de agregar una **coma** (`,`) después del jugador anterior.

4. Actualizá `"estadisticasEquipo"` → `"totalJugadores"` con el nuevo número total.

5. Agregá la foto del jugador en `public/fotos-jugadores/nombre-apellido.jpg`

6. Guardá y recargá la página.

---

## 📸 Agregar Foto de un Jugador

### Pasos:

1. Conseguí una foto del jugador (formato: JPG, PNG)
2. Renombrá la foto con el formato: `nombre-apellido.jpg`
   - Ejemplo: `felipe-mischis.jpg`, `lucas-benavidez.jpg`
3. Copiá la foto a la carpeta:
   ```
   public/fotos-jugadores/
   ```
4. Actualizá el campo `"foto"` en el JSON:
   ```json
   "foto": "/fotos-jugadores/nombre-apellido.jpg"
   ```

### Tips:
- ✅ **Las fotos ahora se muestran en círculos** en las tarjetas de jugadores
- Si la foto no existe, el componente muestra automáticamente las iniciales del jugador con un ícono ⚽
- Usá fotos cuadradas o con aspect ratio 1:1 para mejor resultado
- Tamaño recomendado: 400x400px o 500x500px (mínimo 200x200px)
- La foto se recorta automáticamente en forma circular
- Se muestra con hover effect cuando pasás el mouse por encima

---

## 🏅 Posiciones Válidas

Las posiciones deben ser **exactamente** una de estas:

| Valor en JSON | Se muestra como |
|---------------|----------------|
| `"Arquero"` | Arquero |
| `"Defensa"` | Defensa |
| `"Mediocampista"` | Mediocampista |
| `"Delantero"` | Delantero |

**¡Importante!** Respetá mayúsculas y sin tilde en Arquero.

---

## 🎨 Formato de la Descripción

Las descripciones soportan **Markdown básico**:

```json
"descripcion": "Soy **Defensa**, ¡más firme que el **Obelisco de cemento**! Me dicen \"El **Saco 'e Papas**\", porque **siempre estoy atrás, ¡pero tapando los huecos!**"
```

- `**texto**` → Texto en **negrita**
- `\"texto\"` → Texto entre "comillas"
- Podés usar emojis directamente: ⚽ 🔥 💪 🏆

---

## 📊 Actualizar Estadísticas del Equipo

Al final del JSON, encontrás las estadísticas generales:

```json
"estadisticasEquipo": {
  "totalJugadores": 12,
  "promedioEdad": null,
  "partidosJugados": 5,
  "victorias": 3,
  "derrotas": 2,
  "golesAFavor": 26,
  "golesEnContra": 13
}
```

Actualizá estos valores después de cada partido:
- `partidosJugados`: Total de partidos jugados en la temporada
- `victorias`: Partidos ganados
- `derrotas`: Partidos perdidos
- `golesAFavor`: Goles que metió Tercer Tiempo
- `golesEnContra`: Goles recibidos

---

## 🚫 Desactivar un Jugador (sin borrarlo)

Si un jugador ya no juega pero querés mantener su info:

```json
"activo": false
```

El jugador se mantendrá en el JSON pero no aparecerá en el sitio.

---

## ❌ Eliminar un Jugador

1. Abrí `public/plantel.json`
2. Buscá el jugador y **eliminá todo su objeto** (desde `{` hasta `}`)
3. **¡Importante!** Asegurate de que las comas estén bien:
   - El último jugador del array **NO** lleva coma después
   - Todos los demás **SÍ** llevan coma

4. Actualizá `"totalJugadores"` en estadisticasEquipo

---

## 🔧 Estructura Completa de un Jugador

```json
{
  "id": 1,                           // Número único, no repetir
  "nombre": "Cristian",              // Nombre
  "apellido": "Suppo",               // Apellido
  "nombreCompleto": "Cristian Suppo", // Nombre completo para mostrar
  "apodo": "El Saco 'e Papas",       // Apodo o alias
  "posicion": "Defensa",             // Arquero | Defensa | Mediocampista | Delantero
  "numero": null,                    // Número de camiseta (null si no tiene)
  "foto": "/fotos-jugadores/cristian-suppo.jpg", // Path de la foto
  "descripcion": "Descripción larga...",          // Con markdown
  "descripcionCorta": "Descripción corta...",     // Texto simple
  "estadisticas": {
    "partidosJugados": 0,            // Número entero >= 0
    "goles": 0,                      // Número entero >= 0
    "asistencias": 0,                // Número entero >= 0
    "tarjetasAmarillas": 0,          // Número entero >= 0
    "tarjetasRojas": 0               // Número entero >= 0
  },
  "activo": true                     // true = se muestra | false = no se muestra
}
```

---

## ✅ Checklist Post-Actualización

Después de modificar `plantel.json`:

- [ ] El JSON tiene la estructura correcta (sin comas de más o de menos)
- [ ] Las comillas están bien cerradas
- [ ] Las posiciones son válidas (Arquero, Defensa, Mediocampista, Delantero)
- [ ] Los IDs son únicos
- [ ] Las fotos existen en `public/fotos-jugadores/`
- [ ] El `totalJugadores` está actualizado
- [ ] Guardaste el archivo

### Cómo Verificar:
1. Abrí la página en el navegador
2. Andá a la sección "La Banda"
3. Si no ves los cambios, presioná `Ctrl + Shift + R` (o `Cmd + Shift + R` en Mac) para forzar recarga

---

## ❓ Problemas Comunes

### No se ven los cambios
- **Solución**: Recargá con `Ctrl + Shift + R` para limpiar caché del navegador

### Error "JSON inválido"
- **Causa**: Falta una coma, comilla, llave, etc.
- **Solución**: Usá un validador online como [jsonlint.com](https://jsonlint.com)

### La foto no aparece
- **Verificá**:
  1. Que el path sea `/fotos-jugadores/nombre.jpg` (con `/` al inicio)
  2. Que el archivo exista en `public/fotos-jugadores/`
  3. Que el nombre coincida exactamente (respetando mayúsculas/minúsculas)

### El jugador no aparece
- **Verificá**:
  1. Que `"activo": true`
  2. Que la posición sea válida
  3. Que no haya errores en la consola del navegador (F12)

---

## 💡 Tips Pro

1. **Validá el JSON antes de guardar**: Copiá el contenido y pegalo en [jsonlint.com](https://jsonlint.com) para verificar que esté bien formateado.

2. **Hacé backup**: Antes de cambios grandes, guardá una copia de `plantel.json` con otro nombre.

3. **Mantené IDs consecutivos**: Cuando agregues jugadores, seguí la numeración (13, 14, 15...).

4. **Fotos optimizadas**: Comprimí las fotos antes de subirlas para que carguen más rápido. Usá [tinypng.com](https://tinypng.com).

---

## 📞 ¿Necesitás Ayuda?

Si algo no funciona o tenés dudas:
- Revisá la consola del navegador (presioná F12)
- Verificá el formato JSON en jsonlint.com
- Consultá con el equipo técnico

---

**¡Dale que va! Con esta guía vas a poder mantener actualizado el plantel como un campeón. ⚽🔥**
