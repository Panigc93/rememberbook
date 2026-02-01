# Testing Guide - Tell Me Your Story

Guía completa de casos de prueba para validar todas las funcionalidades de la aplicación.

## Índice

- [Pruebas de Onboarding](#pruebas-de-onboarding)
- [Pruebas de Proyectos](#pruebas-de-proyectos)
- [Pruebas de Secciones y Preguntas](#pruebas-de-secciones-y-preguntas)
- [Pruebas de Respuestas](#pruebas-de-respuestas)
- [Pruebas de Timeline](#pruebas-de-timeline)
- [Pruebas de Sistema de Licencias](#pruebas-de-sistema-de-licencias)
- [Pruebas de Exportación](#pruebas-de-exportación)
- [Pruebas de Configuración](#pruebas-de-configuración)
- [Pruebas de i18n](#pruebas-de-i18n)
- [Pruebas de Tema](#pruebas-de-tema)
- [Pruebas de Accesibilidad](#pruebas-de-accesibilidad)
- [Pruebas de Rendimiento](#pruebas-de-rendimiento)
- [Pruebas por Plataforma](#pruebas-por-plataforma)
- [Edge Cases y Validaciones](#edge-cases-y-validaciones)

---

## Pruebas de Onboarding

### TC-ON-001: Primera apertura de la app
- **Descripción**: La app debe mostrar el onboarding al primer inicio
- **Pasos**:
  1. Instalar la app (o limpiar AsyncStorage)
  2. Abrir la app
- **Resultado esperado**: Se muestra WelcomeScreen
- **Plataformas**: iOS, Android, Web
- **Prioridad**: Alta

### TC-ON-002: Navegación "Tengo el libro"
- **Pasos**:
  1. En WelcomeScreen, tap "Tengo el libro"
- **Resultado esperado**: Navega a QRScannerScreen
- **Validar**: 
  - Solicita permiso de cámara
  - Muestra preview de cámara
  - Muestra instrucciones de escaneo

### TC-ON-003: Navegación "No tengo el libro"
- **Pasos**:
  1. En WelcomeScreen, tap "No tengo el libro"
- **Resultado esperado**: Navega a PurchaseScreen
- **Validar**:
  - Muestra opciones de prueba y compra
  - Botones funcionan

### TC-ON-004: Escaneo de QR válido
- **Pasos**:
  1. Navegar a QRScannerScreen
  2. Escanear QR: `TELLMYHISTORY-2026-BOOK-001`
- **Resultado esperado**:
  - Muestra mensaje de éxito
  - Desbloquea licencia FULL
  - Navega a MainNavigator

### TC-ON-005: Escaneo de QR inválido
- **Pasos**:
  1. Escanear QR con formato incorrecto
- **Resultado esperado**: Muestra error "Código QR inválido"

### TC-ON-006: Escaneo de QR ya usado
- **Pasos**:
  1. Escanear un QR que ya fue usado
- **Resultado esperado**: Muestra error "Este código ya ha sido utilizado"

### TC-ON-007: Iniciar prueba gratuita
- **Pasos**:
  1. En PurchaseScreen, tap "Prueba gratuita"
- **Resultado esperado**:
  - Activa licencia TRIAL (7 días)
  - Navega a MainNavigator
  - Muestra banner de trial en alguna pantalla

### TC-ON-008: Proceso de compra (placeholder)
- **Pasos**:
  1. En PurchaseScreen, tap "Comprar app"
- **Resultado esperado**: Muestra alert de placeholder

---

## Pruebas de Proyectos

### TC-PR-001: Crear primer proyecto (Trial)
- **Pasos**:
  1. Con licencia TRIAL activa
  2. En ProjectsListScreen, tap botón "+"
  3. Llenar formulario: nombre "Mi Historia", tipo SINGLE
  4. Tap "Crear proyecto"
- **Resultado esperado**:
  - Proyecto creado exitosamente
  - Navega de vuelta a lista
  - Se muestra ProjectCard con progreso 0%

### TC-PR-002: Intentar crear segundo proyecto (Trial)
- **Pasos**:
  1. Con licencia TRIAL y 1 proyecto existente
  2. Intentar crear otro proyecto
- **Resultado esperado**: Muestra error "Límite de proyectos alcanzado en modo prueba"

### TC-PR-003: Crear múltiples proyectos (Full)
- **Pasos**:
  1. Con licencia FULL activa
  2. Crear 3 proyectos diferentes
- **Resultado esperado**: Todos se crean sin problemas

### TC-PR-004: Editar proyecto
- **Pasos**:
  1. En ProjectCard, tap icono de editar
  2. Cambiar nombre a "Mi Nueva Historia"
  3. Guardar
- **Resultado esperado**:
  - Nombre actualizado en lista
  - Timestamp updated_at actualizado

### TC-PR-005: Eliminar proyecto
- **Pasos**:
  1. En ProjectCard, tap icono de eliminar
  2. Confirmar eliminación
- **Resultado esperado**:
  - Muestra confirmación
  - Proyecto eliminado de lista
  - Respuestas asociadas también eliminadas

### TC-PR-006: Validación de nombre vacío
- **Pasos**:
  1. Intentar crear proyecto sin nombre
- **Resultado esperado**: Muestra error de validación

### TC-PR-007: Progress bar en ProjectCard
- **Pasos**:
  1. Responder 5 de 50 preguntas
  2. Verificar ProjectCard
- **Resultado esperado**: Progress bar muestra 10% (5/50)

### TC-PR-008: Lista vacía de proyectos
- **Pasos**:
  1. Sin proyectos creados
- **Resultado esperado**: Muestra EmptyState con ilustración y CTA

---

## Pruebas de Secciones y Preguntas

### TC-SQ-001: Visualizar secciones
- **Pasos**:
  1. Tap en un proyecto
- **Resultado esperado**:
  - Muestra 5 secciones de vida
  - Cada una con número de preguntas

### TC-SQ-002: Visualizar preguntas nativas
- **Pasos**:
  1. Tap en una sección (ej: "Infancia")
- **Resultado esperado**:
  - Muestra lista de preguntas predefinidas
  - Preguntas en idioma actual (ES o EN)

### TC-SQ-003: Crear pregunta custom
- **Pasos**:
  1. En QuestionsListScreen, tap "+"
  2. Escribir pregunta custom: "¿Cuál fue tu primer trabajo?"
  3. Guardar
- **Resultado esperado**:
  - Pregunta aparece en lista
  - Marcada como CUSTOM
  - Ordenada al final

### TC-SQ-004: Responder pregunta nativa
- **Pasos**:
  1. Tap en una pregunta sin responder
- **Resultado esperado**: Navega a AnswerDetailScreen con formulario vacío

### TC-SQ-005: Ver respuesta existente
- **Pasos**:
  1. Tap en pregunta ya respondida
- **Resultado esperado**: AnswerDetailScreen muestra datos guardados

### TC-SQ-006: Indicador visual de pregunta respondida
- **Pasos**:
  1. Responder una pregunta
  2. Volver a lista
- **Resultado esperado**: Pregunta muestra checkmark o color diferente

---

## Pruebas de Respuestas

### TC-AN-001: Crear respuesta básica
- **Pasos**:
  1. Abrir pregunta sin responder
  2. Llenar:
     - Texto: "Nací en Madrid en 1950..."
     - Autor: "Juan Pérez"
     - Fecha: "1950-05-15"
  3. Tap "Guardar"
- **Resultado esperado**:
  - Respuesta guardada en BD
  - Navega de vuelta
  - Pregunta marcada como respondida

### TC-AN-002: Editar respuesta existente
- **Pasos**:
  1. Abrir respuesta existente
  2. Modificar texto
  3. Guardar
- **Resultado esperado**: Cambios reflejados

### TC-AN-003: Validación de campos obligatorios
- **Pasos**:
  1. Intentar guardar sin texto
- **Resultado esperado**: Muestra error "El texto es obligatorio"

### TC-AN-004: Grabación de audio
- **Pasos**:
  1. Tap botón "Añadir audio"
  2. Dar permiso de micrófono
  3. Tap "Iniciar grabación"
  4. Esperar 10 segundos
  5. Tap "Detener"
- **Resultado esperado**:
  - Permiso solicitado correctamente
  - Timer funciona (00:10)
  - Modal muestra indicador animado
  - Alert de transcripción (placeholder)

### TC-AN-005: Cancelar grabación de audio
- **Pasos**:
  1. Iniciar grabación
  2. Tap "Cancelar"
- **Resultado esperado**:
  - Modal se cierra
  - Grabación descartada

### TC-AN-006: Audio sin permisos
- **Pasos**:
  1. Denegar permiso de micrófono
  2. Tap "Añadir audio"
- **Resultado esperado**: Muestra alert pidiendo habilitar permiso en Configuración

### TC-AN-007: Placeholder foto
- **Pasos**:
  1. Tap botón "Añadir foto"
- **Resultado esperado**: Muestra alert "Próximamente"

### TC-AN-008: Placeholder video
- **Pasos**:
  1. Tap botón "Añadir video"
- **Resultado esperado**: Muestra alert "Próximamente"

---

## Pruebas de Timeline

### TC-TL-001: Timeline vacío
- **Pasos**:
  1. Sin respuestas creadas
  2. Ir a tab Timeline
- **Resultado esperado**: Muestra EmptyState

### TC-TL-002: Timeline con respuestas
- **Pasos**:
  1. Crear 3 respuestas con fechas diferentes:
     - 1950-01-01
     - 1965-05-15
     - 1970-12-31
  2. Ir a Timeline
- **Resultado esperado**:
  - Muestra 3 años como headers (1950, 1965, 1970)
  - Respuestas agrupadas bajo su año
  - Orden descendente (más reciente arriba)

### TC-TL-003: Timeline con múltiples respuestas mismo año
- **Pasos**:
  1. Crear 5 respuestas con fechas en 1960
  2. Verificar Timeline
- **Resultado esperado**:
  - Header "1960" con 5 cards
  - Cards ordenados por fecha completa (descendente)

### TC-TL-004: Timeline scroll performance
- **Pasos**:
  1. Crear 50+ respuestas
  2. Scrollear Timeline
- **Resultado esperado**: Scroll fluido sin lag

---

## Pruebas de Sistema de Licencias

### TC-LC-001: Estado inicial (sin licencia)
- **Pasos**:
  1. App recién instalada sin completar onboarding
- **Resultado esperado**: Estado BLOCKED

### TC-LC-002: Licencia TRIAL activa
- **Pasos**:
  1. Activar trial
  2. Ir a Settings > Licencia
- **Resultado esperado**:
  - Status: "Prueba gratuita (7 días)"
  - Días restantes visible
  - Features: 1 proyecto, export limitado

### TC-LC-003: Licencia FULL activa
- **Pasos**:
  1. Escanear QR válido
  2. Verificar status en Settings > Licencia
- **Resultado esperado**:
  - Status: "Licencia completa"
  - QR code mostrado (truncado)
  - Features: proyectos ilimitados, export completo

### TC-LC-004: Licencia expirando (< 3 días)
- **Pasos**:
  1. Modificar trial_end_date en BD a dentro de 2 días
  2. Abrir Settings > Licencia
- **Resultado esperado**:
  - Warning box amarillo
  - Mensaje "Tu prueba expira pronto"

### TC-LC-005: Licencia BLOCKED (trial expirado)
- **Pasos**:
  1. Modificar trial_end_date a fecha pasada
  2. Intentar crear proyecto
- **Resultado esperado**: Error "Licencia expirada"

### TC-LC-006: QR codes válidos
- **Pasos**:
  1. Probar los 5 QR codes:
     - TELLMYHISTORY-2026-BOOK-001
     - TELLMYHISTORY-2026-BOOK-002
     - TELLMYHISTORY-2026-BOOK-003
     - TELLMYHISTORY-2026-BOOK-004
     - TELLMYHISTORY-2026-BOOK-005
- **Resultado esperado**: Todos funcionan y desbloquean FULL

### TC-LC-007: QR format inválido
- **Pasos**:
  1. Escanear: "INVALID-CODE"
- **Resultado esperado**: Error "Formato de código inválido"

---

## Pruebas de Exportación

### TC-EX-001: Exportar PDF con respuestas
- **Pasos**:
  1. Tener proyecto con 10+ respuestas
  2. Ir a Settings > Exportar
  3. Seleccionar proyecto
  4. Tap "Exportar PDF"
- **Resultado esperado**:
  - Genera PDF
  - Muestra share sheet
  - PDF contiene:
    * Título del proyecto
    * Fecha de generación
    * Secciones como headers
    * Preguntas y respuestas formateadas
    * Autor y fecha de evento

### TC-EX-002: Exportar PDF sin respuestas
- **Pasos**:
  1. Proyecto sin respuestas
  2. Intentar exportar PDF
- **Resultado esperado**: Muestra advertencia o PDF vacío con nota

### TC-EX-003: Exportar JSON
- **Pasos**:
  1. Exportar proyecto como JSON
  2. Verificar contenido
- **Resultado esperado**:
  - JSON válido
  - Contiene: project, questions, answers, multimedia (URIs)
  - Preserva IDs originales

### TC-EX-004: Importar JSON válido
- **Pasos**:
  1. Exportar proyecto A como JSON
  2. Ir a Settings > Importar
  3. Seleccionar JSON exportado
  4. Confirmar importación
- **Resultado esperado**:
  - Crea nuevo proyecto (nuevo ID)
  - Importa todas las preguntas y respuestas
  - No modifica proyecto original

### TC-EX-005: Importar JSON inválido
- **Pasos**:
  1. Intentar importar JSON malformado
- **Resultado esperado**: Muestra error "Archivo JSON inválido"

---

## Pruebas de Configuración

### TC-ST-001: Cambiar idioma ES → EN
- **Pasos**:
  1. Settings > Idioma
  2. Seleccionar "English"
- **Resultado esperado**:
  - Toda la UI cambia a inglés
  - Preguntas nativas en inglés
  - Cambio persiste al reiniciar

### TC-ST-002: Cambiar idioma EN → ES
- **Pasos**:
  1. Cambiar de English a Español
- **Resultado esperado**: UI y preguntas en español

### TC-ST-003: Cambiar tema Light → Dark
- **Pasos**:
  1. Settings > Tema
  2. Seleccionar "Oscuro"
- **Resultado esperado**:
  - Toda la app usa colores oscuros
  - Contraste adecuado
  - Cambio inmediato

### TC-ST-004: Cambiar tema a Auto
- **Pasos**:
  1. Seleccionar "Automático"
  2. Cambiar tema del sistema
- **Resultado esperado**: App sigue tema del sistema

### TC-ST-005: Notificaciones (placeholder)
- **Pasos**:
  1. Settings > Notificaciones
  2. Toggle switches
- **Resultado esperado**: UI funciona (sin notificaciones reales aún)

---

## Pruebas de i18n

### TC-I18N-001: Cobertura de traducciones
- **Pasos**:
  1. Navegar por toda la app en ES
  2. Cambiar a EN
  3. Navegar por toda la app
- **Resultado esperado**: No hay textos hardcodeados, todo traducido

### TC-I18N-002: Plurales
- **Pasos**:
  1. Verificar textos con plurales:
     - "1 proyecto" vs "2 proyectos"
     - "1 day" vs "2 days"
- **Resultado esperado**: Plurales correctos en ambos idiomas

### TC-I18N-003: Interpolación
- **Pasos**:
  1. Verificar textos dinámicos:
     - "Quedan 5 días"
     - "Progreso: 10%"
- **Resultado esperado**: Variables se reemplazan correctamente

---

## Pruebas de Tema

### TC-TH-001: Consistencia de colores Light
- **Pasos**:
  1. Tema claro activado
  2. Verificar todas las pantallas
- **Resultado esperado**:
  - Fondo blanco/claro
  - Texto oscuro
  - Colores primarios consistentes

### TC-TH-002: Consistencia de colores Dark
- **Pasos**:
  1. Tema oscuro activado
  2. Verificar todas las pantallas
- **Resultado esperado**:
  - Fondo oscuro
  - Texto claro
  - Contraste adecuado (WCAG AA)

### TC-TH-003: Themed components
- **Pasos**:
  1. Verificar ThemedButton, ThemedCard, ThemedText en ambos temas
- **Resultado esperado**: Colores correctos en cada tema

---

## Pruebas de Accesibilidad

### TC-ACC-001: Screen reader (VoiceOver/TalkBack)
- **Pasos**:
  1. Activar VoiceOver (iOS) o TalkBack (Android)
  2. Navegar por la app
- **Resultado esperado**:
  - Todos los botones tienen labels
  - Navegación lógica
  - Hints descriptivos

### TC-ACC-002: Touch targets
- **Pasos**:
  1. Verificar todos los botones pequeños
- **Resultado esperado**: Mínimo 44x44 pts

### TC-ACC-003: Escalado de texto
- **Pasos**:
  1. Aumentar tamaño de texto del sistema
  2. Abrir app
- **Resultado esperado**: Textos escalan, layout no se rompe

### TC-ACC-004: Contraste de colores
- **Pasos**:
  1. Usar herramienta de contraste
  2. Verificar text sobre backgrounds
- **Resultado esperado**: Ratio mínimo 4.5:1 (WCAG AA)

---

## Pruebas de Rendimiento

### TC-PERF-001: Tiempo de inicio
- **Pasos**:
  1. Medir tiempo desde splash hasta primera pantalla
- **Resultado esperado**: < 3 segundos

### TC-PERF-002: Scroll de lista larga
- **Pasos**:
  1. Lista con 100+ items
  2. Scrollear rápido
- **Resultado esperado**: 60 FPS, sin lag

### TC-PERF-003: Animaciones
- **Pasos**:
  1. Verificar todas las animaciones
- **Resultado esperado**: Fluidas, sin stuttering

### TC-PERF-004: Tamaño de base de datos
- **Pasos**:
  1. Crear 10 proyectos con 500 respuestas
  2. Verificar rendimiento
- **Resultado esperado**: Queries rápidas, UI responsiva

---

## Pruebas por Plataforma

### iOS Específico

#### TC-IOS-001: Safe area
- **Validar**: Contenido no se oculta bajo notch/home indicator

#### TC-IOS-002: Haptic feedback
- **Validar**: Haptics funcionan al tap botones

#### TC-IOS-003: Dark mode system
- **Validar**: Respeta configuración del sistema

### Android Específico

#### TC-AND-001: Back button
- **Validar**: Botón back del sistema funciona correctamente

#### TC-AND-002: Permisos runtime
- **Validar**: Solicita permisos de cámara y micrófono correctamente

#### TC-AND-003: Diferentes tamaños de pantalla
- **Validar**: Layout responsive en tablets y phones

### Web Específico

#### TC-WEB-001: Mock data
- **Validar**: Usa datos mock en lugar de SQLite

#### TC-WEB-002: Responsive design
- **Validar**: Funciona en escritorio y móvil

#### TC-WEB-003: Funcionalidades limitadas
- **Validar**: Muestra warnings para features no disponibles (cámara, audio)

---

## Edge Cases y Validaciones

### TC-EDGE-001: Base de datos corrupta
- **Simular**: Corromper archivo SQLite
- **Resultado esperado**: App detecta error y reinicializa

### TC-EDGE-002: Fecha inválida
- **Pasos**: Intentar ingresar fecha futura
- **Resultado esperado**: Validación o warning

### TC-EDGE-003: Texto muy largo
- **Pasos**: Respuesta con 10,000 caracteres
- **Resultado esperado**: Se guarda y muestra correctamente

### TC-EDGE-004: Caracteres especiales
- **Pasos**: Usar emojis, acentos, caracteres Unicode
- **Resultado esperado**: Se guardan y muestran correctamente

### TC-EDGE-005: Sin conexión (futuro)
- **Pasos**: Modo avión
- **Resultado esperado**: App funciona (solo local por ahora)

### TC-EDGE-006: Memoria baja
- **Simular**: Dispositivo con poca memoria
- **Resultado esperado**: App no crashea

### TC-EDGE-007: Actualización de versión
- **Pasos**: Instalar versión 1.0.0, luego 1.1.0
- **Resultado esperado**: Migraciones de BD funcionan, datos preservados

---

## Checklist de Regresión Rápida

Use este checklist para pruebas rápidas antes de cada release:

- [ ] Onboarding completo funciona
- [ ] Crear proyecto (trial y full)
- [ ] Responder 5 preguntas
- [ ] Exportar PDF se genera
- [ ] Cambiar idioma funciona
- [ ] Cambiar tema funciona
- [ ] Timeline muestra datos
- [ ] Licencia muestra status correcto
- [ ] Audio recording funciona
- [ ] No hay crashes en flujo principal
- [ ] Versiones iOS y Android funcionan
- [ ] Accesibilidad básica funciona

---

## Herramientas Recomendadas

### Para Testing Manual
- **iOS**: Xcode Simulator + dispositivo físico
- **Android**: Android Studio Emulator + dispositivo físico
- **Screen readers**: VoiceOver (iOS), TalkBack (Android)
- **Contrast checker**: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Para Testing Automatizado (Futuro)
- **E2E**: Detox
- **Unit tests**: Jest
- **Component tests**: React Native Testing Library
- **Visual regression**: Percy o Chromatic
- **Performance**: React Native Performance Monitor

### Para QA
- **Bug tracking**: GitHub Issues
- **Test management**: TestRail, Zephyr, o Excel
- **Screen recording**: iOS Screen Recording, Android ADB screenrecord

---

## Reportar Bugs

Al encontrar un bug, reportar con:

1. **ID**: TC que falló
2. **Plataforma**: iOS/Android/Web + versión
3. **Steps to reproduce**: Pasos exactos
4. **Resultado esperado**: Qué debería pasar
5. **Resultado actual**: Qué pasó
6. **Screenshots/Video**: Evidencia visual
7. **Logs**: Console logs si aplica
8. **Severidad**: Crítico/Alto/Medio/Bajo

---

**Última actualización**: Febrero 2026
**Total de casos de prueba**: ~80
