# ❌ Prompts Inefectivos - Qué NO Hacer

## 🚫 Características de Prompts Problemáticos

### Problemas comunes:
- **Vagos e imprecisos**: "Haz algo bueno"
- **Sin contexto**: No especifican tecnologías o entorno
- **Ambiguos**: Múltiples interpretaciones posibles
- **Sin restricciones**: No definen límites o requisitos
- **Demasiado generales**: Abarcan demasiado sin profundidad

---

## 💥 Ejemplos de Prompts Inefectivos y Sus Problemas

### 1. Prompts Demasiado Vagos

**❌ Prompt Problemático:**
```
"Crea una página web"
```

**🔍 Problemas:**
- No especifica propósito
- No define tecnologías
- No menciona diseño o funcionalidad
- No establece audiencia objetivo
- Resultado: Página genérica sin valor

**🎯 Resultado Típico:**
```html
<!DOCTYPE html>
<html>
<head><title>Mi Página</title></head>
<body><h1>Hola Mundo</h1></body>
</html>
```
*Técnicamente correcto, pero inútil*

---

### 2. Falta de Contexto Técnico

**❌ Prompt Problemático:**
```
"Haz una función que ordene una lista"
```

**🔍 Problemas:**
- No especifica lenguaje de programación
- No define tipo de datos
- No menciona criterios de ordenamiento
- No establece restricciones de performance
- Resultado: Solución genérica que puede no servir

**🎯 Resultado Típico:**
```python
def sort_list(lst):
    return sorted(lst)
```
*Funciona, pero ¿es lo que necesitabas?*

---

### 3. Instrucciones Contradictorias

**❌ Prompt Problemático:**
```
"Crea una app simple pero con muchas funciones avanzadas que sea fácil de usar pero también muy potente"
```

**🔍 Problemas:**
- Contradicciones internas (simple vs avanzado)
- Términos subjetivos sin definir
- Imposible de implementar coherentemente
- Resultado: Confusión y solución mediocre

---

### 4. Sin Especificaciones Técnicas

**❌ Prompt Problemático:**
```
"Arregla mi código"
```

**🔍 Problemas:**
- No proporciona el código
- No describe el problema
- No especifica comportamiento esperado
- No menciona entorno o tecnologías
- Resultado: Imposible de ayudar

---

### 5. Demasiado Ambicioso Sin Detalles

**❌ Prompt Problemático:**
```
"Crea un sistema completo como Netflix"
```

**🔍 Problemas:**
- Alcance masivo sin especificaciones
- No define MVP o fases
- No establece limitaciones
- No especifica tecnologías
- Resultado: Respuesta superficial o rechazo

---

## 🎭 Casos Reales de Prompts Problemáticos

### Caso 1: El Desarrollador Impaciente

**❌ Prompt:**
```
"Rápido, necesito un login"
```

**🔍 Qué falta:**
- ¿Qué tipo de autenticación?
- ¿Qué tecnologías usar?
- ¿Dónde se almacenan los usuarios?
- ¿Qué nivel de seguridad?
- ¿Diseño específico?

**💡 Resultado:** Login básico que no cumple requisitos reales

---

### Caso 2: El Perfeccionista Indeciso

**❌ Prompt:**
```
"Crea el mejor componente posible que sea perfecto para todo"
```

**🔍 Qué falta:**
- Definición de "mejor"
- Casos de uso específicos
- Restricciones técnicas
- Métricas de éxito

**💡 Resultado:** Componente genérico sobre-engineered

---

### Caso 3: El Novato Perdido

**❌ Prompt:**
```
"No sé programar, haz todo por mí"
```

**🔍 Qué falta:**
- Objetivos específicos
- Nivel de conocimiento
- Recursos disponibles
- Expectativas realistas

**💡 Resultado:** Frustración mutua

---

## 🔄 Transformando Prompts Inefectivos

### Ejemplo de Transformación 1

**❌ Antes:**
```
"Haz una API"
```

**✅ Después:**
```
Crea una API REST con Node.js y Express para gestionar productos de un e-commerce:

- Endpoints: CRUD completo para productos
- Base de datos: PostgreSQL con Prisma ORM
- Autenticación: JWT con roles (admin/user)
- Validación: Joi para request validation
- Documentación: Swagger/OpenAPI
- Testing: Jest con supertest

Modelo de Producto:
- id, name, description, price, category, stock, images[]

Respuestas JSON con códigos HTTP apropiados y manejo de errores.
```

### Ejemplo de Transformación 2

**❌ Antes:**
```
"Optimiza mi código"
```

**✅ Después:**
```
Optimiza esta función React que causa lag en la UI:

[CÓDIGO ESPECÍFICO]

Problemas observados:
- Render tarda 500ms+ con 100 items
- Re-renders en cada keystroke
- Memory leaks en unmount

Objetivos:
- Reducir tiempo de render < 50ms
- Eliminar re-renders innecesarios
- Implementar cleanup apropiado

Restricciones:
- Mantener funcionalidad actual
- React 18 + TypeScript
- No cambiar props interface
```

---

## 🚨 Señales de Alerta en Prompts

### Palabras/Frases Problemáticas:

**❌ "Algo como..."**
- Demasiado vago
- Múltiples interpretaciones

**❌ "El mejor/perfecto"**
- Subjetivo
- Sin criterios medibles

**❌ "Simple pero potente"**
- Contradictorio
- Sin definición clara

**❌ "Rápido/urgente"**
- Presión innecesaria
- Sacrifica calidad

**❌ "Como [empresa famosa]"**
- Alcance irreal
- Sin especificaciones

**❌ "Que funcione"**
- No define "funcionar"
- Sin criterios de éxito

---

## 📊 Impacto de Prompts Inefectivos

### Consecuencias Típicas:

1. **Tiempo Perdido** ⏰
   - Múltiples iteraciones
   - Rehacer trabajo
   - Clarificaciones constantes

2. **Calidad Comprometida** 📉
   - Soluciones genéricas
   - No cumple requisitos reales
   - Bugs y problemas

3. **Frustración** 😤
   - Expectativas no cumplidas
   - Comunicación ineficiente
   - Pérdida de confianza en IA

4. **Costos Elevados** 💸
   - Más tokens/requests
   - Tiempo de desarrollo
   - Refactoring posterior

---

## 🎯 Checklist: ¿Es tu Prompt Efectivo?

### Antes de enviar, pregúntate:

- [ ] ¿Especifiqué las tecnologías exactas?
- [ ] ¿Definí el contexto completo?
- [ ] ¿Incluí ejemplos concretos?
- [ ] ¿Establecí restricciones claras?
- [ ] ¿Definí criterios de éxito?
- [ ] ¿Es específico y no ambiguo?
- [ ] ¿Proporcioné toda la información necesaria?
- [ ] ¿Es realista y alcanzable?

**Si respondiste "No" a alguna, mejora tu prompt antes de enviarlo.**

---

## 🔧 Herramientas para Mejorar Prompts

### Template de Validación:
```
¿QUÉ? - [Descripción específica]
¿CÓMO? - [Tecnologías y métodos]
¿DÓNDE? - [Contexto y entorno]
¿CUÁNDO? - [Restricciones de tiempo]
¿POR QUÉ? - [Objetivos y criterios]
¿QUIÉN? - [Audiencia y usuarios]
```

### Método 5W1H para Prompts:
- **What** (Qué): Funcionalidad específica
- **Why** (Por qué): Objetivo y propósito
- **Where** (Dónde): Contexto técnico
- **When** (Cuándo): Timeline y restricciones
- **Who** (Quién): Usuarios y stakeholders
- **How** (Cómo): Tecnologías y métodos

---

## 💡 Reflexión Final

**Recuerda**: La IA es tan buena como la información que le proporcionas. Un prompt inefectivo no es culpa de la IA, sino de una comunicación deficiente.

### Principio Fundamental:
> "Si no puedes explicar claramente lo que quieres a un humano, tampoco podrás explicárselo a una IA."

**La clave del éxito**: Ser específico, técnico y claro en tus requerimientos. La IA puede hacer magia, pero necesita una varita mágica bien dirigida.