# Tell Me Your Story - Cuéntame Tu Historia 📖

> Mobile app para preservar historias de vida a través de preguntas organizadas por etapas vitales

Una aplicación móvil que replica un libro físico de storytelling, permitiendo a los usuarios responder preguntas sobre su vida organizadas por secciones, adjuntar multimedia y exportar sus historias.

[![React Native](https://img.shields.io/badge/React%20Native-0.76.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-52.0.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## ✨ Características principales

- 📚 **5 secciones de vida**: Infancia, Adolescencia, Juventud, Adultez, Reflexión
- ❓ **50+ preguntas predefinidas** en español e inglés
- 🎤 **Grabación de audio** con placeholder para transcripción
- 📊 **Timeline cronológico** de respuestas con agrupación por años
- 📄 **Exportación PDF/JSON** para respaldo y compartir
- 🌓 **Temas claro/oscuro** con modo automático
- 🌍 **Multiidioma** (ES/EN) con i18next
- 🔐 **Sistema de licencias** con trial de 7 días y QR unlock
- ♿ **Accesibilidad WCAG 2.1** con soporte para screen readers
- ✨ **Animaciones fluidas** con Reanimated y haptic feedback

## 🚀 Quick Start

### Prerequisitos

- **Node.js** 18.x o superior
- **npm** o **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **iOS**: Xcode y iOS Simulator (solo Mac)
- **Android**: Android Studio con emulador configurado

### Instalación

```bash
# Clonar repositorio
git clone <repository-url>
cd book

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# Ejecutar en plataforma específica
npm run ios       # iOS (requiere Mac)
npm run android   # Android
npm run web       # Web (con limitaciones)
```

### Primer inicio

1. La app iniciará en el **onboarding** (WelcomeScreen)
2. Puedes elegir:
   - Escanear código QR del libro físico
   - Iniciar **prueba gratuita de 7 días**
   - Comprar acceso completo (placeholder)
3. Crea tu primer proyecto y comienza a responder preguntas

## 📁 Arquitectura del proyecto

```
book/
├── src/
│   ├── data/                    # Capa de datos
│   │   ├── database/            # SQLite config y migrations
│   │   ├── fixtures/            # Datos de seed (preguntas)
│   │   └── repositories/        # Repositorios (patrón Repository)
│   ├── domain/                  # Lógica de negocio
│   │   ├── models/              # Entidades y DTOs
│   │   ├── services/            # Servicios de dominio
│   │   └── types/               # Enums e interfaces
│   ├── infrastructure/          # Servicios externos
│   │   ├── i18n/                # Internacionalización (ES/EN)
│   │   ├── notifications/       # Push notifications
│   │   ├── services/            # Export, License, Seed
│   │   ├── storage/             # AsyncStorage wrapper
│   │   ├── theme/               # Sistema de temas
│   │   └── utils/               # Accessibility, animations
│   ├── presentation/            # Capa de UI
│   │   ├── components/          # Componentes reutilizables
│   │   │   ├── themed/          # Componentes con tema
│   │   │   ├── common/          # EmptyState, ErrorState
│   │   │   ├── projects/        # ProjectCard
│   │   │   └── ...
│   │   ├── navigation/          # Navigators y tipos
│   │   └── screens/             # Pantallas por módulo
│   │       ├── onboarding/      # Welcome, QR Scanner, Purchase
│   │       ├── auth/            # Login, Register
│   │       ├── projects/        # CRUD de proyectos
│   │       ├── sections/        # Secciones y preguntas
│   │       ├── answers/         # Crear/editar respuestas
│   │       ├── timeline/        # Vista cronológica
│   │       ├── settings/        # Configuración y licencia
│   │       └── export/          # Exportar/importar
│   └── store/                   # State management (Zustand)
├── assets/                      # Recursos estáticos
├── App.tsx                      # Entry point
├── app.json                     # Expo config
└── package.json
```

### Patrón de arquitectura: Clean Architecture

- **Data**: Manejo de persistencia y fuentes de datos
- **Domain**: Lógica de negocio independiente de UI
- **Infrastructure**: Integraciones externas (i18n, storage, etc.)
- **Presentation**: UI y interacciones con usuario
- **Store**: Estado global reactivo

## 🛠️ Tech Stack

### Core
- **React Native** 0.76.5 - Framework móvil multiplataforma
- **Expo SDK** 52.0.0 - Toolchain y runtime
- **TypeScript** 5.x - Tipado estático

### Data & Storage
- **expo-sqlite** ~15.0.0 - Base de datos local
- **@react-native-async-storage/async-storage** ^2.2.0 - Storage key-value

### Navigation & UI
- **@react-navigation/native** ^7.1.28 - Navegación
- **react-native-reanimated** ~3.16.1 - Animaciones
- **expo-haptics** - Feedback táctil

### Internationalization & Localization
- **i18next** ^24.2.0 - Framework i18n
- **react-i18next** ^15.3.0 - Integración React
- **expo-localization** ^17.0.8 - Detección de idioma

### Multimedia
- **expo-av** ~15.0.0 - Audio/video
- **expo-image-picker** ~16.0.0 - Selector de imágenes
- **expo-camera** ~16.0.18 - Cámara

### Export & Sharing
- **expo-print** ^15.0.8 - Generación PDF
- **expo-sharing** ~13.0.0 - Compartir archivos
- **expo-document-picker** ^14.0.8 - Selector de documentos
- **expo-file-system** ~18.0.0 - Sistema de archivos

### Others
- **zustand** ^5.0.2 - State management
## ♿ Accesibilidad

La app cumple con **WCAG 2.1 Level AA**:

### Implementado:
- ✅ Touch targets mínimos: 44x44 pts
- ✅ Roles de accesibilidad (button, header, link, etc.)
- ✅ Labels y hints descriptivos
- ✅ Estados accesibles (disabled, checked, selected)
- ✅ Soporte para screen readers (VoiceOver/TalkBack)
- ✅ Contraste de colores adecuado
- ✅ Escalado de texto del sistema
- ✅ Navegación por teclado (web)

### Utilidades:
Ver `src/infrastructure/utils/accessibility.ts` para helpers.

## 🎭 Animaciones

### Implementadas:
- Entrada de ProjectCard con spring animation
- Barra de progreso con timing animation
- Haptic feedback en botones y acciones
- Transiciones de navegación suaves

### Configuración:
```typescript
import { SPRING_CONFIG, ANIMATION_DURATION } from '@infrastructure/utils/animations';

// Spring suave
useSpring(value, SPRING_CONFIG.GENTLE);

// Timing con easing
withTiming(value, {
  duration: ANIMATION_DURATION.NORMAL,
  easing: EASING.EASE_OUT_CUBIC,
});
```

## 📱 Pantallas principales

### Onboarding
- `WelcomeScreen` - Bienvenida con opciones
- `BookCheckScreen` - Pregunta sobre libro físico
- `QRScannerScreen` - Escáner de código QR
- `PurchaseScreen` - Placeholder compra in-app

### Autenticación (Placeholder)
- `LoginScreen` - Login con email/password
- `RegisterScreen` - Registro de usuario

### Proyectos
- `ProjectsListScreen` - Lista de proyectos con stats
- `CreateProjectScreen` - Crear nuevo proyecto
- `EditProjectScreen` - Editar proyecto existente

### Secciones y Preguntas
- `SectionsScreen` - 5 secciones de vida
- `QuestionsListScreen` - Preguntas por sección
- `CreateQuestionScreen` - Crear pregunta custom

### Respuestas
- `AnswerDetailScreen` - Crear/editar respuesta
  - Texto, autor, fecha
  - Grabación de audio
  - Placeholders foto/video

### Timeline
- `TimelineScreen` - Vista cronológica
  - Agrupación por años
  - Cards con proyecto/pregunta/respuesta

### Configuración
- `SettingsScreen` - Menú principal
- `NotificationSettingsScreen` - Recordatorios
- `LanguageSettingsScreen` - Cambio de idioma
- `ThemeSettingsScreen` - Modo claro/oscuro
- `LicenseStatusScreen` - Estado y upgrade
- `ExportScreen` - Exportar PDF/JSON
- `ImportScreen` - Importar proyectos

## 🔧 Configuración del proyecto

### app.json
```json
{
  "expo": {
    "name": "Tell Me Your Story",
    "slug": "tell-my-story",
    "version": "1.0.0",
    "platforms": ["ios", "android", "web"],
    "plugins": [
      "expo-av",
      "expo-camera",
      "expo-notifications",
      [
        "expo-barcode-scanner",
        {
          "cameraPermission": "Permite escanear el código QR del libro"
        }
      ]
    ]
  }
}
```

### tsconfig.json
Path aliases configurados:
```typescript
"@data/*": ["src/data/*"],
"@domain/*": ["src/domain/*"],
"@infrastructure/*": ["src/infrastructure/*"],
"@presentation/*": ["src/presentation/*"],
"@store/*": ["src/store/*"]
```

## 🚧 TODOs y mejoras futuras

### Funcionalidades pendientes:
- [ ] Autenticación real con backend
- [ ] Sincronización cloud (Firebase/Supabase)
- [ ] Transcripción audio-to-text automática
- [ ] Selector de fecha nativo
- [ ] Galería de fotos y videos
- [ ] Compra in-app real (App Store/Play Store)
- [ ] Compartir proyectos entre usuarios
- [ ] Plantillas de preguntas personalizables
- [ ] Estadísticas y métricas de progreso

### Mejoras técnicas:
- [ ] Tests E2E con Detox
- [ ] Tests unitarios con Jest
- [ ] CI/CD con GitHub Actions
- [ ] Sentry para error tracking
- [ ] Analytics (Mixpanel/Amplitude)
- [ ] Performance monitoring
- [ ] Optimización de bundle size
- [ ] Code splitting y lazy loading

## 🐛 Debugging

### Habilitar debug logs:
```typescript
// En App.tsx
console.log('[DEBUG]', 'Mensaje de debug');
```

### React Native Debugger:
1. Instalar: `brew install --cask react-native-debugger`
2. Iniciar: `open "rndebugger://set-debugger-loc?host=localhost&port=8081"`
3. En la app: Shake device > Debug

### Inspeccionar SQLite:
```bash
# iOS
xcrun simctl get_app_container booted <bundle-id> data

# Android
adb exec-out run-as <package-name> cat databases/mydb.db > mydb.db
```

Abrir con: [DB Browser for SQLite](https://sqlitebrowser.org/)

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Contribuir

Las contribuciones son bienvenidas. Por favor:
1. Fork el repositorio
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte, contactar a [email@example.com](mailto:email@example.com)

## 🙏 Agradecimientos

- React Native y Expo team
- Comunidad open source
- Todos los contribuidores

---

**Hecho con ❤️ para preservar historias de vida**

## 📋 Scripts disponibles

```bash
npm start          # Iniciar servidor Expo
npm run ios        # Ejecutar en iOS
npm run android    # Ejecutar en Android
npm run web        # Ejecutar en navegador
npm run lint       # Ejecutar ESLint
npm run lint:fix   # Fix automático de ESLint
npm run format     # Formatear con Prettier
npm run type-check # Verificar tipos TypeScript
```

## 🗄️ Base de datos

### Esquema SQLite

#### Tablas principales:
- `users` - Usuarios (placeholder auth)
- `licenses` - Licencias y trials
- `projects` - Proyectos de usuario
- `questions` - Preguntas (nativas y custom)
- `answers` - Respuestas con multimedia
- `multimedia` - Archivos adjuntos

### Migraciones
Las migraciones se ejecutan automáticamente al iniciar la app. Ver `src/data/database/migrations.ts`.

### Seed data
50 preguntas predefinidas en ES/EN se cargan automáticamente:
- `src/data/fixtures/questions-es.json`
- `src/data/fixtures/questions-en.json`

## 🌍 Internacionalización

### Idiomas soportados
- 🇪🇸 Español (es-ES)
- 🇬🇧 English (en-US)

### Estructura de traducciones
```
src/infrastructure/i18n/locales/
├── es.json  # ~270 claves
└── en.json  # ~270 claves
```

### Categorías de traducciones:
- `common` - Textos generales
- `projects` - Gestión de proyectos
- `questions` - Preguntas y secciones
- `answers` - Respuestas y multimedia
- `settings` - Configuración
- `license` - Sistema de licencias
- `errors` - Mensajes de error
- `empty` - Estados vacíos

### Uso en componentes:
```typescript
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
const text = t('projects.createNew');
```

## 🎨 Sistema de temas

### Modos disponibles:
- ☀️ **Light** - Tema claro
- 🌙 **Dark** - Tema oscuro
- 🔄 **Auto** - Sigue el sistema

### Configuración:
```typescript
import { useTheme } from '@infrastructure/theme';

const { theme, currentTheme, setTheme } = useTheme();

// Usar colores
<View style={{ backgroundColor: theme.colors.card }} />

// Cambiar tema
setTheme('dark'); // 'light' | 'dark' | 'auto'
```

### Paleta de colores:
- `primary`, `secondary` - Colores principales
- `background`, `card`, `surface` - Fondos
- `text`, `textSecondary`, `textTertiary` - Textos
- `border`, `divider` - Separadores
- `success`, `warning`, `error` - Estados

## 🔐 Sistema de licencias

### Tipos de licencia:
1. **TRIAL** - 7 días gratuitos, 1 proyecto máximo
2. **FULL** - Acceso completo mediante:
   - Código QR del libro físico
   - Compra in-app (placeholder)
3. **BLOCKED** - Trial expirado

### QR Codes válidos para testing:
```
TELLMYHISTORY-2026-BOOK-001
TELLMYHISTORY-2026-BOOK-002
TELLMYHISTORY-2026-BOOK-003
TELLMYHISTORY-2026-BOOK-004
TELLMYHISTORY-2026-BOOK-005
```

### Validaciones:
- Cada código QR solo puede usarse una vez
- Trial de 7 días desde primer uso
- Warning cuando quedan < 3 días de trial
- Límite de 1 proyecto en trial

## 📤 Exportar e Importar

### Formatos de exportación:

#### PDF
- Incluye todas las respuestas con formato
- Secciones organizadas
- Metadata del proyecto
- Fecha y autor de cada respuesta

#### JSON
- Backup completo del proyecto
- Incluye preguntas, respuestas y metadata
- Referencias a multimedia (URIs)
- Compatible para importar

### Importar proyectos:
1. Ir a Settings > Exportar/Importar
2. Seleccionar archivo JSON
3. Se crea como nuevo proyecto
4. Los datos originales no se modifican

## ♿ Accesibilidad
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## 🌟 Features

- **Offline First**: Full functionality without internet
- **Multi-language**: Spanish and English support
- **Themeable**: Light/dark modes with customizable colors
- **Multimedia Support**: Photos, videos, and audio recordings
- **Daily Reminders**: Notifications for answering questions
- **Export/Import**: Share stories between devices

## ⚠️ Limitaciones conocidas

### QR Scanner en Expo Go SDK 54
El escáner QR (`QRScannerScreen`) **no funciona en Expo Go SDK 54** debido a incompatibilidad del módulo `expo-barcode-scanner` con el modo Bridgeless de React Native New Architecture.

**Estado actual**:
- ✅ En desarrollo (tunnel/web): Funciona correctamente
- ❌ En Expo Go SDK 54: Módulo deshabilitado, muestra placeholder
- ⏳ **Pendiente**: Requiere build nativo (EAS Build o `npx expo run:android`)

**Workaround temporal**:
- Botón "Escanear más tarde" permite iniciar trial de 7 días
- Puede probar códigos QR manualmente en build nativo

**Para habilitar QR en producción**:
```bash
# Build nativo con EAS
eas build --platform android --profile preview

# O build local
npx expo run:android
```

### Otras limitaciones de Expo Go
- Audio/video/cámara: Funcionalidad limitada vs build nativo
- SQLite: Solo disponible en móvil/tablet (web usa mock)
- Notificaciones: Requieren configuración adicional en build

## 📖 Documentation

- [Project Plan](PROJECT_PLAN.md) - Complete development plan
- [Architecture](ARCHITECTURE.md) - System architecture and design patterns
- [Testing](TESTING.md) - Testing strategy and test cases
- [Contributing](CONTRIBUTING.md) - Development guidelines
- [Changelog](CHANGELOG.md) - Version history

## 🔒 License

Private - All rights reserved

## 👥 Contributors

Built with ❤️ for preserving family stories

---

**Status**: Phase 1 - Foundation & Infrastructure  
**Version**: 1.0.0  
**Last Updated**: January 27, 2026
