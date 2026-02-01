# Contributing Guide

¡Gracias por tu interés en contribuir a Tell Me Your Story! 🎉

## Tabla de contenidos

- [Código de conducta](#código-de-conducta)
- [Cómo contribuir](#cómo-contribuir)
- [Configuración del entorno](#configuración-del-entorno)
- [Guía de estilo](#guía-de-estilo)
- [Proceso de pull request](#proceso-de-pull-request)
- [Reportar bugs](#reportar-bugs)
- [Solicitar features](#solicitar-features)

## Código de conducta

Este proyecto se adhiere a un código de conducta. Al participar, te comprometes a mantener un ambiente respetuoso y colaborativo.

### Nuestros estándares

- Usar lenguaje acogedor e inclusivo
- Respetar puntos de vista y experiencias diferentes
- Aceptar crítica constructiva
- Enfocarse en lo que es mejor para la comunidad
- Mostrar empatía hacia otros miembros

## Cómo contribuir

### 1. Fork del repositorio

```bash
# Fork en GitHub, luego clona tu fork
git clone https://github.com/TU_USUARIO/tell-my-story.git
cd tell-my-story
```

### 2. Crea una rama

```bash
# Desde main, crea una nueva rama
git checkout -b feature/mi-nueva-feature
# o
git checkout -b fix/arreglo-bug
```

### 3. Realiza tus cambios

- Sigue la [guía de estilo](#guía-de-estilo)
- Escribe código limpio y bien documentado
- Añade tests si es aplicable
- Actualiza la documentación

### 4. Commit de cambios

```bash
git add .
git commit -m "feat: descripción concisa del cambio"
```

Usa [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` nueva funcionalidad
- `fix:` corrección de bug
- `docs:` cambios en documentación
- `style:` formateo, sin cambios en código
- `refactor:` refactorización sin añadir features
- `test:` añadir o modificar tests
- `chore:` actualización de dependencias, configuración

### 5. Push y Pull Request

```bash
git push origin feature/mi-nueva-feature
```

Luego abre un Pull Request en GitHub.

## Configuración del entorno

### Requisitos previos

- Node.js 18.x o superior
- npm 9.x o superior
- Xcode 15.x (para iOS)
- Android Studio (para Android)

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en iOS
npm run ios

# Iniciar en Android
npm run android

# Ejecutar tests (cuando estén disponibles)
npm test

# Linter
npm run lint

# Formatear código
npm run format
```

## Guía de estilo

### TypeScript

```typescript
// ✅ Bueno: tipos explícitos en funciones públicas
export async function createProject(dto: CreateProjectDto): Promise<Project> {
  // ...
}

// ❌ Malo: tipos inferidos en API pública
export async function createProject(dto) {
  // ...
}
```

### React Components

```typescript
// ✅ Bueno: Props interface, componente tipado
interface ProjectCardProps {
  project: Project;
  onPress: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onPress }) => {
  return <TouchableOpacity onPress={onPress}>...</TouchableOpacity>;
};

// ❌ Malo: sin tipos, desestructuración incorrecta
export const ProjectCard = (props) => {
  return <TouchableOpacity>...</TouchableOpacity>;
};
```

### Naming Conventions

| Tipo | Convención | Ejemplo |
|------|-----------|---------|
| Component | PascalCase | `ProjectCard.tsx` |
| Function | camelCase | `createProject()` |
| Variable | camelCase | `projectName` |
| Constant | UPPER_CASE | `MAX_PROJECTS` |
| Interface | PascalCase + I prefix (opcional) | `ProjectRepository` o `IProjectRepository` |
| Type | PascalCase | `ProjectType` |
| Enum | PascalCase | `LicenseStatus` |

### File Structure

```
src/
├── presentation/
│   ├── components/
│   │   └── MyComponent/
│   │       ├── index.ts              # Export
│   │       ├── MyComponent.tsx       # Component
│   │       └── MyComponent.styles.ts # Styles (opcional)
│   └── screens/
│       └── MyScreen.tsx
```

### Imports

```typescript
// ✅ Bueno: orden correcto
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Project } from '@domain/models';
import { ProjectService } from '@domain/services';
import { useTheme } from '@infrastructure/theme';

import { ThemedButton } from '@presentation/components/themed';

// ❌ Malo: desorden
import { ThemedButton } from '@presentation/components/themed';
import React from 'react';
import { useTheme } from '@infrastructure/theme';
import { View } from 'react-native';
```

### Comments

```typescript
/**
 * Crea un nuevo proyecto para el usuario actual
 * 
 * @param dto - Datos del proyecto (nombre, tipo, idioma)
 * @returns El proyecto creado con ID generado
 * @throws Error si se alcanzó el límite de proyectos
 * 
 * @example
 * const project = await createProject({
 *   name: 'Mi Historia',
 *   type: ProjectType.SINGLE,
 *   language: 'es',
 * });
 */
export async function createProject(dto: CreateProjectDto): Promise<Project> {
  // Validar límite de proyectos
  const license = await checkLicense();
  if (license.status === LicenseStatus.TRIAL && projectCount >= 1) {
    throw new Error('PROJECT_LIMIT_REACHED');
  }

  // Crear proyecto en base de datos
  return await projectRepo.create(dto);
}
```

### Accessibility

```typescript
// ✅ Bueno: accesibilidad completa
<TouchableOpacity
  accessible={true}
  accessibilityRole="button"
  accessibilityLabel="Crear proyecto"
  accessibilityHint="Abre el formulario para crear un nuevo proyecto"
  onPress={handlePress}
>
  <Text>Crear proyecto</Text>
</TouchableOpacity>

// ❌ Malo: sin accesibilidad
<TouchableOpacity onPress={handlePress}>
  <Text>Crear proyecto</Text>
</TouchableOpacity>
```

### Translations

```typescript
// ✅ Bueno: usa i18n
const { t } = useTranslation();
<Text>{t('projects.createButton')}</Text>

// ❌ Malo: hardcoded strings
<Text>Crear proyecto</Text>
```

## Proceso de Pull Request

### Checklist antes de enviar

- [ ] El código compila sin errores (`npm run type-check`)
- [ ] El linter pasa sin errores (`npm run lint`)
- [ ] El código está formateado (`npm run format`)
- [ ] Se añadieron traducciones ES/EN si es necesario
- [ ] Se actualizó la documentación si es necesario
- [ ] Se probó en iOS y Android (o al menos en uno)
- [ ] El commit message sigue Conventional Commits

### Descripción del PR

Usa esta plantilla:

```markdown
## Descripción
Breve resumen del cambio

## Tipo de cambio
- [ ] Bug fix
- [ ] Nueva feature
- [ ] Breaking change
- [ ] Documentación

## ¿Cómo se ha probado?
Describe las pruebas realizadas

## Screenshots (si aplica)
Añade capturas de pantalla

## Checklist
- [ ] Código compila
- [ ] Linter pasa
- [ ] Traducciones añadidas
- [ ] Documentación actualizada
```

### Review process

1. Un maintainer revisará tu PR
2. Puede haber comentarios y solicitudes de cambios
3. Realiza los cambios solicitados
4. Una vez aprobado, el PR será mergeado

## Reportar bugs

### Antes de reportar

- Busca en issues existentes
- Verifica que sea un bug real, no un error de configuración
- Asegúrate de estar en la última versión

### Cómo reportar

Abre un issue con esta información:

```markdown
**Descripción del bug**
Descripción clara y concisa

**Pasos para reproducir**
1. Ir a '...'
2. Hacer clic en '...'
3. Error aparece

**Comportamiento esperado**
Qué debería suceder

**Comportamiento actual**
Qué sucede en realidad

**Screenshots**
Si aplica, añade capturas

**Información del dispositivo**
- Plataforma: [iOS / Android / Web]
- Versión OS: [ej. iOS 17.2]
- Versión de la app: [ej. 1.0.0]

**Logs**
```
Pega logs relevantes aquí
```
```

## Solicitar features

### Antes de solicitar

- Busca en issues existentes
- Asegúrate de que la feature tenga sentido para el proyecto

### Cómo solicitar

Abre un issue con esta información:

```markdown
**¿Tu solicitud está relacionada con un problema?**
Descripción del problema

**Describe la solución que te gustaría**
Solución clara y concisa

**Describe alternativas consideradas**
Otras alternativas que consideraste

**Contexto adicional**
Cualquier otro contexto relevante
```

## Áreas donde necesitamos ayuda

### Alta prioridad
- Tests unitarios y E2E
- Mejoras de accesibilidad
- Optimización de rendimiento
- Documentación de código

### Media prioridad
- Nuevas traducciones (más allá de ES/EN)
- Mejoras de UI/UX
- Refactorización de código legacy

### Baja prioridad
- Ejemplos de uso
- Tutoriales
- Blog posts

## Preguntas frecuentes

### ¿Puedo trabajar en un issue sin asignación?

Sí, pero comenta en el issue primero para evitar duplicación de trabajo.

### ¿Cuánto tiempo tarda un PR en ser revisado?

Intentamos revisar dentro de 3-5 días hábiles.

### ¿Puedo añadir dependencias nuevas?

Consulta primero abriendo un issue. Preferimos mantener las dependencias mínimas.

### ¿Qué pasa si mi PR no es aceptado?

No te desanimes. Explica tu caso de uso y podemos discutir alternativas.

## Recursos útiles

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

## Contacto

- Email: [email@example.com](mailto:email@example.com)
- GitHub Issues: [github.com/yourusername/tell-my-story/issues](https://github.com/yourusername/tell-my-story/issues)

---

¡Gracias por contribuir! 🙏
