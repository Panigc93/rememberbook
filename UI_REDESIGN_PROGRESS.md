# 🎨 UI Redesign Progress - Marrón Oscuro & Naranja

**Fecha:** 8 de Febrero, 2026  
**Estado:** En progreso

---

## ✅ Cambios Completados

### 1. Theme Provider - Paleta de Colores

**Nueva paleta aplicada:**

#### Modo Oscuro (Principal)
- **Background:** `#2D0101` (marrón muy oscuro, base del diseño)
- **Background Secondary:** `#3D1515`
- **Surface:** `#3D1515`
- **Card:** `#3D1515`
- **Primary (Naranja):** `#FF6B35`
- **Textos:** Blancos y tonos claros
- **Bordes:** Tonos marrones más claros

#### Modo Claro (Alternativo)
- **Background:** `#F5F1ED` (beige cálido)
- **Surface:** `#FFFFFF`
- **Primary (Naranja):** `#FF6B35`
- **Textos:** Marrones oscuros

### 2. Tipografía Modernizada
- ✅ Cambiado a **Sans-serif** system fonts
- ✅ Stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- ✅ Legibilidad mejorada en fondos oscuros

### 3. Bordes Redondeados
- ✅ Aumentados para diseño más moderno:
  - `xs`: 8px (antes 4px)
  - `sm`: 12px (antes 8px)
  - `md`: 16px (antes 12px)
  - `lg`: 20px (antes 16px)
  - `xl`: 28px (antes 24px)

### 4. Componentes Themed Actualizados

#### ThemedButton
- ✅ Bordes más redondeados (`borderRadius.lg` = 20px)
- ✅ Usa nuevo color naranja por defecto

#### ThemedCard
- ✅ Bordes más redondeados (`borderRadius.lg` = 20px)
- ✅ Sin bordes para look más limpio
- ✅ Sombras más pronunciadas (elevation 5, shadowRadius 8)

#### ThemedImagePlaceholder (NUEVO)
- ✅ Componente para placeholders de imágenes
- ✅ Tamaños: sm, md, lg, xl
- ✅ Iconos de MaterialCommunityIcons
- ✅ Borde punteado para indicar espacio de imagen

---

## 🔄 Próximos Pasos

### 1. Eliminar Emojis - Reemplazar con Iconos Modernos

**Pantallas a actualizar:**

#### Settings
- [ ] `🔑` → `MaterialCommunityIcons: "key-outline"`
- [ ] `🔔` → `MaterialCommunityIcons: "bell-outline"`
- [ ] `🌐` → `MaterialCommunityIcons: "web"`
- [ ] `🎨` → `MaterialCommunityIcons: "palette-outline"`
- [ ] `📤` → `MaterialCommunityIcons: "export"`

#### Proyectos - Tipos
- [ ] `woman` emoji → `MaterialCommunityIcons: "human-female"`
- [ ] `man` emoji → `MaterialCommunityIcons: "human-male"`
- [ ] `people` emoji → `MaterialCommunityIcons: "human-male-male"`
- [ ] `👵` → `MaterialCommunityIcons: "human-female-female"`
- [ ] `👤` → `MaterialCommunityIcons: "account-outline"`
- [ ] `👥` → `MaterialCommunityIcons: "account-group-outline"`

#### Secciones
- [ ] Infancia → `MaterialCommunityIcons: "baby-face-outline"`
- [ ] Adolescencia → `MaterialCommunityIcons: "school-outline"`
- [ ] Juventud → `MaterialCommunityIcons: "run"`
- [ ] Adultez → `MaterialCommunityIcons: "briefcase-outline"`
- [ ] Reflexión → `MaterialCommunityIcons: "head-lightbulb-outline"`

#### Timeline
- [ ] `📅` → `MaterialCommunityIcons: "calendar-clock"`

#### Empty States
- [ ] `📁` (Sin proyectos) → `MaterialCommunityIcons: "folder-open-outline"`
- [ ] `📅` (Sin respuestas) → `MaterialCommunityIcons: "calendar-blank-outline"`

### 2. Añadir Placeholders de Imágenes

**Ubicaciones:**

- [ ] **CreateProjectScreen:** Cada tipo de proyecto (6 tipos)
  - Madre: placeholder con icono `human-female`
  - Padre: placeholder con icono `human-male`
  - Abuelo: placeholder con icono `human-male-male`
  - Abuela: placeholder con icono `human-female-female`
  - Yo mismo: placeholder con icono `account-outline`
  - Otro: placeholder con icono `account-group-outline`

- [ ] **SectionsScreen:** Header de cada sección (5 secciones)
  - Espacio para imagen temática de cada etapa de vida

- [ ] **WelcomeScreen:** Hero image placeholder
  - Imagen principal de bienvenida

- [ ] **ProjectCard:** Thumbnail del proyecto
  - Imagen pequeña asociada al tipo de proyecto

### 3. Actualizar Pantallas Específicas

#### WelcomeScreen
- [ ] Remover botón emoji "🚀"
- [ ] Usar icono `MaterialCommunityIcons: "rocket-launch-outline"`
- [ ] Añadir placeholder de imagen hero

#### BookCheckScreen
- [ ] Añadir placeholder para imagen de ejemplo del libro
- [ ] Iconos modernos para pasos

#### PurchaseScreen
- [ ] Cards con bordes más redondeados
- [ ] Iconos para cada opción de compra

#### ProjectsListScreen
- [ ] ProjectCard con placeholder de imagen
- [ ] Iconos modernos en lugar de emojis

#### SectionsScreen
- [ ] Cards de sección con placeholder de imagen de fondo
- [ ] Iconos de sección modernos

#### QuestionsListScreen
- [ ] Badge "Nativa/Personalizada" con diseño moderno
- [ ] Iconos para indicadores

#### AnswerDetailScreen
- [ ] Botones multimedia con iconos:
  - `📷` → `camera-outline`
  - `🎥` → `video-outline`
  - `🎤` → `microphone-outline`

### 4. Navigation Bottom Tabs
- [ ] Actualizar iconos de tabs:
  - Proyectos: `folder-outline`
  - Timeline: `timeline-outline`
  - Ajustes: `cog-outline`

### 5. Modal Componentes
- [ ] Bordes más redondeados en modales
- [ ] Aplicar nueva paleta de colores

### 6. Input Components
- [ ] TextInput con bordes redondeados
- [ ] Focus state con color naranja
- [ ] Placeholder color actualizado

---

## 📦 Dependencias Necesarias

Ya instaladas:
- ✅ `@expo/vector-icons` (incluye MaterialCommunityIcons)

---

## 🎯 Archivo de Iconos a Crear

Para facilitar el uso consistente de iconos, crear:

```typescript
// src/infrastructure/theme/icons.ts
export const THEME_ICONS = {
  // Settings
  license: 'key-outline',
  notifications: 'bell-outline',
  language: 'web',
  theme: 'palette-outline',
  export: 'export',
  
  // Project Types
  mother: 'human-female',
  father: 'human-male',
  grandfather: 'human-male-male',
  grandmother: 'human-female-female',
  myself: 'account-outline',
  other: 'account-group-outline',
  
  // Sections
  childhood: 'baby-face-outline',
  adolescence: 'school-outline',
  youth: 'run',
  adulthood: 'briefcase-outline',
  reflection: 'head-lightbulb-outline',
  
  // Multimedia
  photo: 'camera-outline',
  video: 'video-outline',
  audio: 'microphone-outline',
  
  // Navigation
  projects: 'folder-outline',
  timeline: 'timeline-outline',
  settings: 'cog-outline',
  
  // Empty States
  emptyFolder: 'folder-open-outline',
  emptyCalendar: 'calendar-blank-outline',
  
  // Actions
  add: 'plus-circle-outline',
  edit: 'pencil-outline',
  delete: 'delete-outline',
  save: 'content-save-outline',
  close: 'close',
  back: 'arrow-left',
  
  // States
  check: 'check-circle-outline',
  alert: 'alert-circle-outline',
  info: 'information-outline',
};
```

---

## 🧪 Testing Plan

Una vez completados los cambios:

- [ ] Verificar modo claro y oscuro
- [ ] Probar en Android (Expo Go)
- [ ] Verificar contraste de colores (accesibilidad)
- [ ] Validar que todos los iconos son visibles
- [ ] Confirmar que placeholders están en todos los lugares correctos
- [ ] Performance: asegurar que no hay lag con las nuevas sombras

---

## 📝 Notas de Diseño

**Filosofía del nuevo diseño:**
- Cálido y acogedor (marrón oscuro)
- Energético y llamativo (naranja para acciones)
- Moderno y limpio (bordes redondeados, sin bordes innecesarios)
- Espacioso (placeholders para imágenes futuras)
- Iconografía consistente (MaterialCommunityIcons)

**Inspiración:**
- Apps financieras modernas (fondo oscuro + acento naranja)
- Diseño material con twist personalizado
- Enfoque en contenido visual (preparado para fotos)

---

**Última actualización:** 8 de Febrero, 2026  
**Progreso:** 30% completado  
**Siguiente acción:** Reemplazar emojis con iconos modernos en todas las pantallas
