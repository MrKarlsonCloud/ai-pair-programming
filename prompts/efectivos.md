# 🎯 Prompts Efectivos para Programación con IA

## ¿Qué hace efectivo un prompt?

### ✅ Características de un buen prompt:
- **Específico y técnico**: Usa terminología precisa
- **Contexto claro**: Explica el entorno y restricciones
- **Objetivos definidos**: Qué quieres lograr exactamente
- **Ejemplos concretos**: Muestra el formato esperado
- **Restricciones claras**: Qué NO debe hacer

---

## 📝 Ejemplos de Prompts Efectivos

### 1. Creación de Componente React

**❌ Prompt Inefectivo:**
```
"Haz un botón"
```

**✅ Prompt Efectivo:**
```
Crea un componente React funcional llamado 'ActionButton' con las siguientes especificaciones:

- Props: text (string), variant ('primary' | 'secondary' | 'danger'), onClick (function), disabled (boolean)
- Estilos: Usa Tailwind CSS
- Estados: hover, active, disabled
- Accesibilidad: ARIA labels apropiados
- TypeScript: Interfaces tipadas
- Exportación: export default

Ejemplo de uso:
<ActionButton 
  text="Guardar" 
  variant="primary" 
  onClick={handleSave} 
  disabled={isLoading} 
/>
```

### 2. API REST con Express

**❌ Prompt Inefectivo:**
```
"Crea una API"
```

**✅ Prompt Efectivo:**
```
Crea una API REST con Express.js para gestión de usuarios con estas especificaciones:

Endpoints requeridos:
- GET /api/users - Listar usuarios (paginación, filtros)
- GET /api/users/:id - Obtener usuario específico
- POST /api/users - Crear usuario
- PUT /api/users/:id - Actualizar usuario
- DELETE /api/users/:id - Eliminar usuario

Requisitos técnicos:
- Middleware: cors, helmet, express-rate-limit
- Validación: express-validator
- Base de datos: MongoDB con Mongoose
- Autenticación: JWT
- Manejo de errores: Middleware centralizado
- Logging: Winston
- Variables de entorno: dotenv

Estructura de Usuario:
{
  id: ObjectId,
  email: string (único),
  name: string,
  role: 'admin' | 'user',
  createdAt: Date,
  updatedAt: Date
}

Respuestas en formato JSON con códigos HTTP apropiados.
```

### 3. Función de Utilidad

**❌ Prompt Inefectivo:**
```
"Función para fechas"
```

**✅ Prompt Efectivo:**
```
Crea una función utilitaria en TypeScript llamada 'formatDateRange' que:

Propósito: Formatear rangos de fechas para mostrar en UI

Parámetros:
- startDate: Date | string
- endDate: Date | string
- locale?: string (default: 'es-ES')
- options?: Intl.DateTimeFormatOptions

Comportamiento:
- Si las fechas son del mismo día: "15 de marzo de 2024"
- Si son del mismo mes: "15-20 de marzo de 2024"
- Si son del mismo año: "15 de marzo - 10 de abril de 2024"
- Si son de años diferentes: "15 de marzo de 2024 - 10 de enero de 2025"

Manejo de errores:
- Validar que startDate <= endDate
- Manejar fechas inválidas
- Retornar string vacío en caso de error

Incluir tests unitarios con Jest.
```

### 4. Optimización de Performance

**❌ Prompt Inefectivo:**
```
"Optimiza este código"
```

**✅ Prompt Efectivo:**
```
Optimiza esta función React que renderiza una lista de 1000+ elementos:

[CÓDIGO ACTUAL]

Problemas identificados:
- Re-renders innecesarios
- No usa virtualización
- Filtros se ejecutan en cada render

Objetivos de optimización:
- Reducir tiempo de render inicial < 100ms
- Implementar virtualización (react-window)
- Memoizar cálculos pesados
- Usar React.memo para componentes hijos
- Implementar debounce para búsqueda

Restricciones:
- Mantener la funcionalidad actual
- No cambiar la API del componente
- Compatible con React 18
- Accesibilidad preservada

Métricas esperadas:
- Lighthouse Performance Score > 90
- First Contentful Paint < 1.5s
```

### 5. Debugging y Solución de Problemas

**❌ Prompt Inefectivo:**
```
"No funciona"
```

**✅ Prompt Efectivo:**
```
Ayúdame a debuggear este error en mi aplicación Next.js:

Error:
```
TypeError: Cannot read properties of undefined (reading 'map')
at ProductList (/components/ProductList.tsx:15:23)
```

Código problemático:
[CÓDIGO COMPLETO]

Contexto:
- Next.js 13 con App Router
- Datos vienen de API externa (Stripe)
- Error ocurre solo en producción
- Funciona correctamente en desarrollo
- Estado inicial: products = undefined

Comportamiento esperado:
- Mostrar loading mientras carga
- Renderizar lista cuando datos están disponibles
- Manejar estado de error

Investigación realizada:
- Console.log muestra que API responde correctamente
- Network tab muestra 200 OK
- Error aparece antes de que lleguen los datos

Solución requerida:
- Identificar causa raíz
- Implementar manejo defensivo
- Agregar loading states apropiados
```

---

## 🎯 Plantillas de Prompts Reutilizables

### Para Crear Componentes
```
Crea un componente [FRAMEWORK] llamado '[NOMBRE]' que:

Funcionalidad:
- [DESCRIPCIÓN ESPECÍFICA]

Props/Parámetros:
- [LISTA DETALLADA]

Estilos:
- [SISTEMA DE ESTILOS]

Estados:
- [ESTADOS REQUERIDOS]

Accesibilidad:
- [REQUISITOS A11Y]

Ejemplo de uso:
[CÓDIGO DE EJEMPLO]
```

### Para APIs
```
Crea una API [TECNOLOGÍA] para [PROPÓSITO] con:

Endpoints:
- [LISTA COMPLETA]

Modelo de datos:
[ESQUEMA DETALLADO]

Middleware requerido:
- [LISTA ESPECÍFICA]

Seguridad:
- [MEDIDAS ESPECÍFICAS]

Manejo de errores:
- [ESTRATEGIA DETALLADA]
```

### Para Debugging
```
Ayúdame a resolver este problema:

Error específico:
[MENSAJE COMPLETO]

Código problemático:
[CÓDIGO RELEVANTE]

Contexto técnico:
- [TECNOLOGÍAS USADAS]
- [ENTORNO]
- [CONFIGURACIÓN]

Comportamiento actual vs esperado:
- Actual: [DESCRIPCIÓN]
- Esperado: [DESCRIPCIÓN]

Investigación realizada:
- [PASOS YA INTENTADOS]
```

---

## 💡 Tips para Mejorar tus Prompts

### 1. **Sé Específico con las Tecnologías**
- ❌ "JavaScript"
- ✅ "JavaScript ES2023 con Node.js 18, usando módulos ESM"

### 2. **Define el Contexto Completo**
- ❌ "En mi app"
- ✅ "En una aplicación React 18 con TypeScript, usando Vite como bundler"

### 3. **Incluye Ejemplos de Input/Output**
- ❌ "Función que procese datos"
- ✅ "Función que transforme [{id: 1, name: 'Juan'}] en {1: 'Juan'}"

### 4. **Especifica Restricciones**
- ❌ "Haz lo mejor que puedas"
- ✅ "Sin usar librerías externas, compatible con IE11, máximo 50 líneas"

### 5. **Pide Explicaciones**
- ❌ "Solo el código"
- ✅ "Incluye comentarios explicando la lógica y posibles optimizaciones"

---

## 🚀 Prompts Avanzados para Arquitectura

### Diseño de Sistema
```
Diseña la arquitectura para una aplicación de [TIPO] que maneje [ESCALA]:

Requisitos funcionales:
- [LISTA DETALLADA]

Requisitos no funcionales:
- Performance: [MÉTRICAS ESPECÍFICAS]
- Escalabilidad: [NÚMEROS CONCRETOS]
- Disponibilidad: [SLA REQUERIDO]

Restricciones:
- Presupuesto: [LÍMITES]
- Tecnologías: [STACK PERMITIDO]
- Tiempo: [TIMELINE]

Entregables esperados:
- Diagrama de arquitectura
- Stack tecnológico justificado
- Plan de implementación por fases
- Consideraciones de seguridad
- Estrategia de testing
```

---

## 📊 Métricas de Éxito

Un prompt efectivo debería resultar en:
- ✅ Código que funciona al primer intento (80%+)
- ✅ Cumple todos los requisitos especificados
- ✅ Sigue mejores prácticas del lenguaje/framework
- ✅ Incluye manejo de errores apropiado
- ✅ Es mantenible y legible
- ✅ Tiene la documentación necesaria

**Recuerda**: Un programador experto sabe hacer las preguntas correctas. La IA es tan buena como la especificación que le proporcionas.