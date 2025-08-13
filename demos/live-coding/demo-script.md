# 🎯 Script de Demo en Vivo - Programación con IA

## 📋 Preparación (5 minutos antes)

### Checklist Pre-Demo:
- [ ] Trae AI abierto y configurado
- [ ] Terminal preparado
- [ ] Navegador con pestañas listas
- [ ] Ejemplos de prompts preparados
- [ ] Código base limpio

---

## 🚀 Demo 1: "Vibe Coding" Perfecto (10 minutos)

### Escenario: Crear un componente React desde cero

**🎭 Narrativa:**
> "Imaginen que necesito crear un componente de tarjeta de producto para un e-commerce. Voy a mostrarles cómo comunicarme efectivamente con la IA."

### Paso 1: Prompt Inefectivo (Demostrar qué NO hacer)

**❌ Prompt Malo:**
```
"Haz un componente de tarjeta"
```

**🗣️ Explicar al público:**
- "Miren lo que pasa con un prompt vago"
- "La IA no sabe qué tecnología usar"
- "No tiene contexto del diseño"
- "Resultado: código genérico e inútil"

### Paso 2: Prompt Efectivo (Demostrar la diferencia)

**✅ Prompt Correcto:**
```
Crea un componente React funcional llamado 'ProductCard' con estas especificaciones:

Props:
- product: { id, name, price, image, rating, inStock }
- onAddToCart: function
- onViewDetails: function

Funcionalidad:
- Mostrar imagen del producto
- Nombre y precio
- Rating con estrellas (1-5)
- Botón "Agregar al carrito" (disabled si no hay stock)
- Botón "Ver detalles"
- Badge "Sin stock" si inStock es false

Estilos:
- Tailwind CSS
- Hover effects
- Responsive design
- Sombras y bordes redondeados

Accesibilidad:
- ARIA labels apropiados
- Keyboard navigation
- Screen reader friendly

TypeScript con interfaces tipadas.

Ejemplo de uso:
<ProductCard 
  product={sampleProduct} 
  onAddToCart={handleAddToCart}
  onViewDetails={handleViewDetails}
/>
```

**🗣️ Puntos clave a destacar:**
- "Especifico la tecnología exacta"
- "Defino todas las props con tipos"
- "Incluyo requisitos de accesibilidad"
- "Proporciono ejemplo de uso"
- "Resultado: código production-ready"

### Paso 3: Refinamiento Iterativo

**🔄 Prompt de Mejora:**
```
Optimiza el componente ProductCard anterior:

1. Agrega lazy loading para la imagen
2. Implementa skeleton loading state
3. Añade animaciones suaves con Framer Motion
4. Optimiza para performance con React.memo
5. Agrega prop para variante de tamaño (small, medium, large)

Mantén toda la funcionalidad existente.
```

**🗣️ Mensaje clave:**
> "La IA no es mágica en el primer intento. Como programadores, debemos iterar y refinar, igual que con cualquier herramienta."

---

## 🔧 Demo 2: Debugging Asistido por IA (8 minutos)

### Escenario: Error real en código React

**🎭 Preparar error intencional:**
```jsx
// Código con bug intencional
const ProductList = ({ products }) => {
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
```

**❌ Error simulado:**
```
TypeError: Cannot read properties of undefined (reading 'map')
```

### Paso 1: Prompt de Debugging Efectivo

```
Ayúdame a debuggear este error en mi componente React:

Error:
TypeError: Cannot read properties of undefined (reading 'map')
at ProductList (/components/ProductList.jsx:4:15)

Código problemático:
[PEGAR CÓDIGO COMPLETO]

Contexto:
- React 18 con TypeScript
- Datos vienen de API fetch
- Error ocurre al cargar la página
- products debería ser un array

Comportamiento esperado:
- Mostrar loading mientras carga
- Renderizar lista cuando datos están disponibles
- Manejar caso de array vacío

Investigación realizada:
- Console.log muestra que API responde correctamente
- Error aparece antes de que lleguen los datos
- products es undefined inicialmente

Solución requerida:
- Identificar causa raíz
- Implementar manejo defensivo
- Agregar loading states apropiados
- Mantener TypeScript strict mode
```

**🗣️ Puntos a destacar:**
- "Proporciono el error completo"
- "Incluyo todo el contexto técnico"
- "Explico qué ya investigué"
- "Defino exactamente qué necesito"

### Paso 2: Implementar la Solución

**🗣️ Mientras implemento:**
> "Miren cómo la IA no solo identifica el problema, sino que proporciona una solución robusta con manejo de estados y TypeScript."

---

## 🏗️ Demo 3: Arquitectura de Sistema (7 minutos)

### Escenario: Diseñar API REST completa

**🎭 Narrativa:**
> "Ahora voy a mostrar cómo usar IA para diseñar la arquitectura de un sistema completo."

### Prompt de Arquitectura:

```
Diseña la arquitectura completa para una API REST de gestión de inventario que maneje:

Requisitos funcionales:
- CRUD de productos (10,000+ items)
- Gestión de categorías jerárquicas
- Control de stock en tiempo real
- Historial de movimientos
- Reportes y analytics
- Autenticación multi-rol

Requisitos no funcionales:
- 1000+ requests/segundo
- 99.9% uptime
- Respuesta < 200ms
- Escalabilidad horizontal
- Seguridad enterprise

Stack tecnológico:
- Node.js + Express
- PostgreSQL + Redis
- Docker + Kubernetes
- AWS/Azure

Entregables:
1. Estructura de base de datos
2. Arquitectura de microservicios
3. Endpoints de API
4. Estrategia de caching
5. Plan de seguridad
6. Monitoreo y logging
7. Estrategia de testing

Incluye diagramas en formato texto y justificación de decisiones técnicas.
```

**🗣️ Mensaje clave:**
> "Como ven, puedo obtener un diseño de sistema completo y profesional. Pero necesito conocimiento técnico para hacer las preguntas correctas y evaluar las respuestas."

---

## 💡 Demo 4: Optimización de Performance (5 minutos)

### Escenario: Optimizar código lento

**🎭 Mostrar código con problemas de performance:**

```jsx
// Código ineficiente intencional
const ExpensiveComponent = ({ data }) => {
  const processedData = data.map(item => {
    return {
      ...item,
      computed: heavyComputation(item),
      formatted: formatData(item)
    };
  });
  
  return (
    <div>
      {processedData.map(item => (
        <div key={item.id}>
          {item.name} - {item.computed} - {item.formatted}
        </div>
      ))}
    </div>
  );
};
```

### Prompt de Optimización:

```
Optimiza este componente React que causa lag con 1000+ elementos:

[CÓDIGO ACTUAL]

Problemas identificados:
- Re-cálculos en cada render
- No usa virtualización
- Computaciones pesadas sin memoización

Objetivos:
- Reducir tiempo de render < 50ms
- Implementar virtualización
- Memoizar cálculos pesados
- Mantener funcionalidad actual

Restricciones:
- React 18 + TypeScript
- No cambiar API del componente
- Mantener accesibilidad

Métricas esperadas:
- Lighthouse Performance > 90
- First Contentful Paint < 1s
```

**🗣️ Puntos clave:**
- "Identifico problemas específicos"
- "Establezco métricas medibles"
- "Defino restricciones claras"
- "Resultado: optimización profesional"

---

## 🎯 Mensajes Clave para el Público

### Durante las demos, enfatizar:

1. **"La IA es tan buena como tu prompt"**
   - Mostrar diferencia entre prompts vagos y específicos
   - Demostrar que el conocimiento técnico es crucial

2. **"Los programadores no desaparecen, evolucionan"**
   - "Yo sigo siendo quien define la arquitectura"
   - "Yo evalúo si la solución es correcta"
   - "Yo entiendo las implicaciones de seguridad"

3. **"Necesitas ser más técnico, no menos"**
   - "Para hacer buenas preguntas"
   - "Para evaluar respuestas"
   - "Para optimizar y refinar"

4. **"La IA amplifica tu conocimiento"**
   - "Si sabes poco, obtienes poco"
   - "Si sabes mucho, obtienes mucho más"

---

## 🛠️ Tips para la Demo en Vivo

### Preparación:
- **Practica los prompts** antes del webinar
- **Ten backups** de código preparado por si algo falla
- **Prepara explicaciones** para cada paso

### Durante la demo:
- **Habla mientras escribes** el prompt
- **Explica tu proceso de pensamiento**
- **Muestra errores** y cómo los corriges
- **Interactúa con la audiencia**

### Manejo de errores:
- **Si la IA da una respuesta mala**: "Perfecto, esto demuestra por qué necesitamos ser específicos"
- **Si hay problemas técnicos**: Usar código de backup y explicar qué habría pasado
- **Si algo no funciona**: "Esto es programación real, siempre hay que debuggear"

---

## 📝 Frases Clave para Usar

### Al inicio:
> "Voy a demostrar que la IA no reemplaza a los programadores, los convierte en arquitectos de software."

### Durante debugging:
> "Miren cómo mi experiencia me permite hacer las preguntas correctas para obtener la solución exacta."

### Al optimizar:
> "La IA puede generar código, pero yo sé qué optimizaciones necesito y cómo evaluarlas."

### Al finalizar:
> "Como ven, la IA es una herramienta poderosa, pero el cerebro que la dirige sigue siendo humano y debe ser cada vez más técnico."

---

## ⏱️ Timing Sugerido

- **Demo 1 (Vibe Coding)**: 10 minutos
- **Demo 2 (Debugging)**: 8 minutos  
- **Demo 3 (Arquitectura)**: 7 minutos
- **Demo 4 (Optimización)**: 5 minutos
- **Total**: 30 minutos de demos + Q&A

**¡Recuerda**: El objetivo es demostrar que la IA potencia a los programadores técnicos, no los reemplaza!