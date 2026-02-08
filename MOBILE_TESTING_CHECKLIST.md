# 📱 Checklist de Testing en Móvil

**Fecha:** 8 de Febrero, 2026  
**Objetivo:** Validar funcionalidades que requieren base de datos SQLite y hardware móvil

---

## 🚀 Cómo Ejecutar

### Opción 1: Expo Go (más rápido)
```bash
npm start
# Escanear QR con Expo Go desde tu Android
```

### Opción 2: Build Nativo (para QR Scanner)
```bash
eas build --platform android --profile preview
```

---

## 📋 FLUJO COMPLETO DE PROYECTOS

### ✅ 1. Crear Proyecto
- [ ] Tap en "Crear Nuevo Proyecto"
- [ ] Llenar formulario:
  - Nombre: "Historia de mi Abuela Rosa"
  - Tipo: Abuela
  - Idioma: Español
- [ ] Tap "Crear proyecto"
- [ ] **Verificar:** Proyecto aparece en lista
- [ ] **Verificar:** No se muestra error
- [ ] **Verificar:** Seedeo de 50 preguntas nativas

### ✅ 2. Ver Secciones del Proyecto
- [ ] Tap en proyecto creado
- [ ] **Verificar:** 5 secciones visibles:
  1. Infancia (0-12 años)
  2. Adolescencia (13-19 años)
  3. Juventud (20-35 años)
  4. Adultez (36+ años)
  5. Reflexión (cualquier edad)
- [ ] **Verificar:** Progreso inicial: 0/10 en cada sección
- [ ] **Verificar:** Colores diferenciados por sección
- [ ] **Verificar:** Iconos visibles

### ✅ 3. Ver Lista de Preguntas
- [ ] Tap en sección "Infancia"
- [ ] **Verificar:** 10 preguntas nativas visibles
- [ ] **Verificar:** Badge "Nativa" en cada pregunta
- [ ] **Verificar:** Ninguna tiene indicador ✓ (no respondidas)
- [ ] **Verificar:** Scroll funciona

### ✅ 4. Responder Primera Pregunta (solo texto)
- [ ] Tap en primera pregunta
- [ ] Escribir respuesta: "Mi abuela nació en un pueblo pequeño..."
- [ ] **NO** añadir multimedia aún
- [ ] Tap "Guardar Respuesta"
- [ ] **Verificar:** Vuelve a lista de preguntas
- [ ] **Verificar:** Pregunta ahora tiene ✓
- [ ] **Verificar:** Volver a SectionsScreen
- [ ] **Verificar:** Progreso Infancia: 1/10 (10%)

### ✅ 5. Editar Respuesta Existente
- [ ] Volver a lista de preguntas de Infancia
- [ ] Tap en pregunta respondida (tiene ✓)
- [ ] **Verificar:** Texto de respuesta se carga correctamente
- [ ] Modificar texto: añadir "... con calles de tierra"
- [ ] Tap "Guardar Respuesta"
- [ ] **Verificar:** Cambios se guardan
- [ ] **Verificar:** Progreso sigue en 1/10

---

## 📸 FLUJO DE MULTIMEDIA

### ✅ 6. Añadir Foto a Respuesta
- [ ] Abrir una pregunta (nueva o existente)
- [ ] Tap botón 📷 "Añadir Foto"
- [ ] **Verificar:** Solicita permisos de galería (primera vez)
- [ ] **Verificar:** Se abre galería del dispositivo
- [ ] Seleccionar una foto
- [ ] **Verificar:** Modal de título aparece
- [ ] Escribir título: "Casa de la abuela"
- [ ] Tap "Guardar"
- [ ] **Verificar:** Preview de foto aparece
- [ ] **Verificar:** Título visible debajo de preview
- [ ] Tap "Guardar Respuesta"
- [ ] **Verificar:** Foto se guarda correctamente

### ✅ 7. Ver Foto en Viewer
- [ ] Volver a la respuesta con foto
- [ ] Tap en preview de la foto
- [ ] **Verificar:** Se abre modal en pantalla completa
- [ ] **Verificar:** Foto se ve correctamente
- [ ] **Verificar:** Título visible
- [ ] Probar pinch to zoom (si implementado)
- [ ] Tap X para cerrar
- [ ] **Verificar:** Vuelve a pantalla de respuesta

### ✅ 8. Grabar Audio
- [ ] Abrir una pregunta
- [ ] Tap botón 🎤 "Añadir Audio"
- [ ] **Verificar:** Solicita permisos de micrófono (primera vez)
- [ ] **Verificar:** Modal de grabación aparece
- [ ] **Verificar:** Indicador pulsante visible
- [ ] Tap "Iniciar grabación"
- [ ] **Verificar:** Contador de tiempo corre (0:00, 0:01, 0:02...)
- [ ] Hablar durante 10 segundos
- [ ] Tap "Detener grabación"
- [ ] **Verificar:** Modal de título aparece
- [ ] Escribir título: "Voz de mi abuela"
- [ ] Tap "Guardar"
- [ ] **Verificar:** Preview de audio aparece
- [ ] Tap "Guardar Respuesta"

### ✅ 9. Reproducir Audio
- [ ] Volver a la respuesta con audio
- [ ] Tap en preview de audio
- [ ] **Verificar:** Modal de reproductor aparece
- [ ] Tap botón Play ▶️
- [ ] **Verificar:** Audio se reproduce
- [ ] **Verificar:** Barra de progreso avanza
- [ ] **Verificar:** Tiempo actual actualiza (0:01, 0:02...)
- [ ] **Verificar:** Tiempo total visible (ej: 0:10)
- [ ] Tap Pause ⏸️
- [ ] **Verificar:** Audio se pausa
- [ ] **Verificar:** Barra de progreso se detiene
- [ ] Tap Play de nuevo
- [ ] **Verificar:** Continúa desde donde pausó
- [ ] Dejar reproducir hasta el final
- [ ] **Verificar:** Se resetea automáticamente

### ✅ 10. Añadir Video
- [ ] Abrir una pregunta
- [ ] Tap botón 🎥 "Añadir Video"
- [ ] **Verificar:** Se abre galería
- [ ] Seleccionar un video
- [ ] **Verificar:** Modal de título aparece
- [ ] Escribir título: "Video familiar"
- [ ] Tap "Guardar"
- [ ] **Verificar:** Preview de video aparece con duración
- [ ] Tap "Guardar Respuesta"

### ✅ 11. Ver Video (Placeholder o Player)
- [ ] Volver a respuesta con video
- [ ] Tap en preview de video
- [ ] **Si implementado:** Ver video en player
- [ ] **Si placeholder:** Verificar mensaje "coming soon"

### ✅ 12. Eliminar Multimedia
- [ ] Abrir respuesta con multimedia
- [ ] Tap en X de un preview
- [ ] **Verificar:** Multimedia desaparece de UI
- [ ] Tap "Guardar Respuesta"
- [ ] Volver a la respuesta
- [ ] **Verificar:** Multimedia eliminada permanentemente

### ✅ 13. Múltiple Multimedia
- [ ] Abrir una pregunta
- [ ] Añadir 2 fotos diferentes
- [ ] Añadir 1 audio
- [ ] **Verificar:** 3 previews visibles
- [ ] Tap "Guardar Respuesta"
- [ ] Volver y verificar que todos persisten
- [ ] Eliminar solo 1 foto
- [ ] **Verificar:** Solo esa foto se elimina, otras quedan

---

## 📊 ACTUALIZACIÓN DE CONTADORES

### ✅ 14. Progreso en Secciones
- [ ] Responder 3 preguntas en "Infancia"
- [ ] Volver a SectionsScreen
- [ ] **Verificar:** Infancia muestra 3/10 (30%)
- [ ] Responder 5 preguntas más en "Infancia"
- [ ] **Verificar:** Infancia muestra 8/10 (80%)
- [ ] Responder 2 preguntas restantes
- [ ] **Verificar:** Infancia muestra 10/10 (100%) ✓

### ✅ 15. Crear Pregunta Personalizada
- [ ] Ir a lista de preguntas de "Adolescencia"
- [ ] Tap botón "+"
- [ ] Escribir pregunta: "¿Cuál fue tu primer trabajo?"
- [ ] Tap "Crear Pregunta"
- [ ] **Verificar:** Pregunta aparece en lista
- [ ] **Verificar:** Badge "Personalizada" (no "Nativa")
- [ ] **Verificar:** Está al final de la lista
- [ ] Responder esa pregunta
- [ ] **Verificar:** Cuenta para progreso (11/11 o X/11)

### ✅ 16. Timeline con Respuestas
- [ ] Responder al menos 5 preguntas en diferentes secciones
- [ ] Ir a tab "Timeline"
- [ ] **Verificar:** Lista de respuestas visible
- [ ] **Verificar:** Muestra nombre del proyecto
- [ ] **Verificar:** Muestra pregunta respondida
- [ ] **Verificar:** Muestra fragmento de respuesta
- [ ] **Verificar:** Indicador si tiene multimedia
- [ ] Tap en una respuesta
- [ ] **Verificar:** Navega a AnswerDetailScreen

---

## ⚙️ SETTINGS AVANZADO

### ✅ 17. Tema - Modo Claro
- [ ] Ir a Settings > Tema
- [ ] Seleccionar "Claro" ☀️
- [ ] **Verificar:** Background cambia a blanco
- [ ] **Verificar:** Textos cambian a negro
- [ ] Navegar por varias pantallas
- [ ] **Verificar:** Tema se mantiene
- [ ] Cerrar app y volver a abrir
- [ ] **Verificar:** Tema persiste

### ✅ 18. Tema - Modo Oscuro
- [ ] Ir a Settings > Tema
- [ ] Seleccionar "Oscuro" 🌙
- [ ] **Verificar:** Background cambia a negro/gris oscuro
- [ ] **Verificar:** Textos cambian a blanco
- [ ] **Verificar:** Cards tienen fondo oscuro
- [ ] Navegar por varias pantallas
- [ ] **Verificar:** Todas respetan tema oscuro
- [ ] Cerrar app y volver a abrir
- [ ] **Verificar:** Tema persiste

### ✅ 19. Tema - Automático
- [ ] Configurar dispositivo en modo claro
- [ ] Ir a Settings > Tema
- [ ] Seleccionar "Automático" ⚙️
- [ ] **Verificar:** App usa tema claro
- [ ] Cambiar dispositivo a modo oscuro
- [ ] **Verificar:** App cambia automáticamente a oscuro
- [ ] Volver dispositivo a modo claro
- [ ] **Verificar:** App vuelve a claro

### ✅ 20. Notificaciones (si implementadas)
- [ ] Ir a Settings > Notificaciones
- [ ] Activar switch
- [ ] **Verificar:** Solicita permisos (primera vez)
- [ ] Seleccionar hora: 20:00
- [ ] Seleccionar días: Lun, Mié, Vie
- [ ] Tap "Guardar"
- [ ] **Verificar:** Configuración se guarda
- [ ] Tap "Enviar notificación de prueba"
- [ ] **Verificar:** Notificación aparece
- [ ] Esperar al día/hora configurado
- [ ] **Verificar:** Notificación programada llega

### ✅ 21. Límite de Trial (1 proyecto)
- [ ] Verificar que estás en Trial (Settings > Licencia)
- [ ] Crear 1 proyecto
- [ ] **Verificar:** Se crea correctamente
- [ ] Intentar crear un 2do proyecto
- [ ] **Verificar:** Muestra mensaje de límite
- [ ] **Verificar:** No permite crear más proyectos

---

## 🔍 QR SCANNER (Solo en Native Build)

### ✅ 22. Escanear Código QR
⚠️ **Requiere Native Build, no funciona en Expo Go**

- [ ] Ir a Onboarding > BookCheck
- [ ] Tap "Sí, tengo el libro"
- [ ] **Verificar:** Solicita permisos de cámara
- [ ] **Verificar:** Cámara se activa
- [ ] Apuntar a código QR válido: `TELLMYHISTORY-2026-BOOK-XXXXX`
- [ ] **Verificar:** Detecta y valida código
- [ ] **Verificar:** Muestra mensaje de éxito
- [ ] **Verificar:** Licencia cambia a "Completa"
- [ ] **Verificar:** Límite de proyectos se elimina
- [ ] Intentar escanear código inválido
- [ ] **Verificar:** Muestra error

---

## 🐛 CASOS DE BORDE

### ✅ 23. Respuesta Vacía
- [ ] Abrir una pregunta
- [ ] Intentar guardar SIN escribir texto
- [ ] **Verificar:** Muestra error o botón disabled
- [ ] **Verificar:** No se guarda

### ✅ 24. Proyecto Sin Nombre
- [ ] Crear Nuevo Proyecto
- [ ] Dejar nombre vacío
- [ ] **Verificar:** Botón "Crear" está disabled
- [ ] Escribir 2 caracteres
- [ ] **Verificar:** Botón sigue disabled (mínimo 3)
- [ ] Escribir 3 caracteres
- [ ] **Verificar:** Botón se habilita

### ✅ 25. Memoria de Multimedia
- [ ] Añadir 10 fotos en diferentes respuestas
- [ ] **Verificar:** Todas se guardan correctamente
- [ ] Eliminar 5 respuestas con fotos
- [ ] **Verificar:** Archivos se eliminan del filesystem
- [ ] Verificar espacio ocupado (si hay manera)

### ✅ 26. Navegación con Respuesta Sin Guardar
- [ ] Abrir pregunta
- [ ] Escribir texto
- [ ] Presionar botón "Volver" sin guardar
- [ ] **Verificar:** No muestra warning (comportamiento actual)
- [ ] Volver a entrar
- [ ] **Verificar:** Texto NO se guardó (esperado)

### ✅ 27. Timeline con Muchas Respuestas
- [ ] Crear proyecto
- [ ] Responder 30+ preguntas
- [ ] Ir a Timeline
- [ ] **Verificar:** Scroll funciona suavemente
- [ ] **Verificar:** Pull-to-refresh funciona
- [ ] **Verificar:** No hay lag ni crashes

### ✅ 28. Cambiar Idioma con Contenido
- [ ] Crear proyecto en Español
- [ ] Responder 5 preguntas
- [ ] Cambiar idioma a English
- [ ] **Verificar:** UI cambia a inglés
- [ ] **Verificar:** Respuestas mantienen texto en español (correcto)
- [ ] **Verificar:** Navegación funciona
- [ ] Volver a español
- [ ] **Verificar:** Todo vuelve a español

---

## 📤 EXPORT/IMPORT (si implementado)

### ✅ 29. Exportar Proyecto a JSON
- [ ] Ir a Settings > Exportar proyecto
- [ ] Seleccionar proyecto
- [ ] Tap "Exportar a JSON"
- [ ] **Verificar:** Genera archivo
- [ ] **Verificar:** Opción de compartir aparece
- [ ] Abrir archivo JSON
- [ ] **Verificar:** Contiene:
  - Info del proyecto
  - Todas las preguntas
  - Todas las respuestas
  - Referencias a multimedia

### ✅ 30. Importar Proyecto desde JSON
- [ ] Ir a Settings > Importar
- [ ] Seleccionar archivo JSON exportado
- [ ] **Verificar:** Preview muestra datos correctos
- [ ] Tap "Importar"
- [ ] **Verificar:** Proyecto aparece en lista
- [ ] **Verificar:** Preguntas se importaron
- [ ] **Verificar:** Respuestas se importaron
- [ ] **Verificar:** Multimedia se importó (si hay)

---

## 🎯 CHECKLIST RÁPIDO (Smoke Test)

Si tienes poco tiempo, prueba esto como mínimo:

- [ ] ✅ Crear 1 proyecto
- [ ] ✅ Ver secciones con progreso 0/10
- [ ] ✅ Responder 1 pregunta (solo texto)
- [ ] ✅ Verificar progreso actualizado (1/10)
- [ ] ✅ Añadir 1 foto a respuesta
- [ ] ✅ Ver foto en viewer
- [ ] ✅ Grabar 1 audio
- [ ] ✅ Reproducir audio con progreso
- [ ] ✅ Eliminar 1 multimedia
- [ ] ✅ Ver Timeline con respuesta
- [ ] ✅ Cambiar idioma ES ↔ EN
- [ ] ✅ Cambiar tema Claro ↔ Oscuro
- [ ] ✅ Verificar persistencia (cerrar y reabrir app)

---

## 🐛 Bugs Conocidos a Verificar

### De Web (pueden estar en móvil también):
- [ ] Tema no persiste si DB falla
- [ ] ¿Modal de Alert.alert se muestra correctamente?
- [ ] ¿Notificaciones funcionan o dan error?

### A Descubrir en Móvil:
- [ ] Performance con muchas fotos
- [ ] Crash al grabar audio largo (>5 min)
- [ ] Memory leaks en multimedia
- [ ] Navegación con back button de Android

---

## 📝 Notas de Testing

**Espacio para anotar bugs encontrados:**

```
Bug #1: 
Descripción:
Pasos para reproducir:
Severidad: Alta/Media/Baja
Estado:

Bug #2:
...
```

**Dispositivo usado:**
- Marca:
- Modelo:
- Android versión:
- RAM:
- Expo Go versión: / Native Build

**Métricas de Performance:**
- Tiempo de carga inicial:
- FPS durante navegación:
- Uso de memoria:
- Tamaño de app instalada:

---

**✅ Testing completado el:** ___ / ___ / 2026  
**Bugs encontrados:** ___  
**Bugs críticos:** ___  
**Estado general:** 🟢 Listo / 🟡 Requiere fixes / 🔴 No funcional
