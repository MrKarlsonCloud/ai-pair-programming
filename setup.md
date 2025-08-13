# 🚀 Setup del Webinar: Programación con IA

## 📋 Checklist Pre-Webinar

### ✅ **Verificación del Entorno**

#### 🖥️ **Sistema y Software**
- [ ] Node.js 18+ instalado
- [ ] npm 9+ funcionando
- [ ] TRAE AI configurado
- [ ] Navegador moderno (Chrome/Edge)
- [ ] Terminal/PowerShell disponible

#### 📁 **Estructura del Proyecto**
```
ai-pair-programming/
├── 📄 README.md                    # Descripción general
├── 📄 presentacion.md              # Guía completa del webinar
├── 📄 setup.md                     # Este archivo
├── 📁 ejemplos/
│   ├── 📁 web-app/                 # TaskMaster Pro (Demo)
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── script.js
│   └── 📁 api-rest/                # API REST (Demo)
│       ├── package.json
│       ├── server.js
│       ├── .env.example
│       ├── README.md
│       ├── middleware/
│       ├── routes/
│       └── utils/
├── 📁 prompts/
│   ├── efectivos.md                # Ejemplos de prompts buenos
│   └── inefectivos.md              # Ejemplos de prompts malos
├── 📁 demos/
│   └── live-coding/
│       └── demo-script.md          # Script para demos en vivo
└── 📁 recursos/
    └── cheatsheet.md               # Guía rápida para presentar
```

### 🔧 **Configuración de Ejemplos**

#### 📱 **Web App (TaskMaster Pro)**

**Verificación rápida:**
```powershell
# Navegar al directorio
cd "c:\Users\Karls\Desktop\devs\ai-pair-programming\ejemplos\web-app"

# Abrir en navegador (método 1)
start index.html

# O usar servidor local (método 2)
python -m http.server 8000
# Luego abrir: http://localhost:8000
```

**✅ Debe funcionar:**
- [ ] Interfaz se carga correctamente
- [ ] Se pueden agregar tareas
- [ ] Filtros funcionan
- [ ] Estadísticas se actualizan
- [ ] Responsive design

#### 🔌 **API REST**

**Instalación:**
```powershell
# Navegar al directorio
cd "c:\Users\Karls\Desktop\devs\ai-pair-programming\ejemplos\api-rest"

# Instalar dependencias
npm install

# Configurar variables de entorno
copy .env.example .env

# Iniciar servidor
npm run dev
```

**✅ Verificación:**
```powershell
# Health check
curl http://localhost:3000/health

# Info de la API
curl http://localhost:3000/api

# Test de registro
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@demo.com","password":"Test123!"}'
```

**✅ Debe responder:**
- [ ] Health check: `{"status":"OK","timestamp":"..."}`
- [ ] API info: Información de la API
- [ ] Registro: Token JWT válido

### 🎯 **Preparación de Demos**

#### 📝 **Prompts Preparados**

**Demo 1 - Prompt Inefectivo:**
```
Crea un componente de gráfico
```

**Demo 1 - Prompt Efectivo:**
```
Crea un componente React TypeScript para un dashboard de analytics que:

**Funcionalidad:**
- Muestre métricas de ventas en tiempo real
- Tenga gráficos de líneas y barras
- Permita filtrar por fecha (último mes, trimestre, año)
- Sea responsive (mobile-first)

**Tecnologías:**
- React 18 + TypeScript
- Recharts para gráficos
- Tailwind CSS para estilos
- React Query para datos

**Estructura:**
- Props tipadas con interfaces
- Custom hooks para lógica
- Componentes reutilizables
- Loading y error states

**Datos de ejemplo:**
- Ventas mensuales: [120k, 150k, 180k, 200k]
- Categorías: [Web, Mobile, Desktop]
- Formato: { date: string, value: number, category: string }
```

**Demo 2 - Debugging:**
```javascript
// Código con error para la demo
const TaskList = ({ tasks }) => {
  return (
    <div>
      {tasks.map(task => (
        <div key={task.id}>{task.title}</div>
      ))}
    </div>
  );
};
```

**Demo 2 - Prompt de Debugging:**
```
Tengo este error en React: 'Cannot read property 'map' of undefined'

**Código problemático:**
[pegar código arriba]

**Contexto:**
- Los datos vienen de una API
- A veces la respuesta es lenta
- El componente se renderiza antes de recibir datos

**Necesito:**
- Solución inmediata al error
- Mejores prácticas para loading states
- Manejo de errores robusto
- TypeScript para prevenir futuros errores
```

### 🛠️ **Herramientas Necesarias**

#### 💻 **Software Principal**
- **TRAE AI** - IDE principal para demos
- **Navegador** - Para mostrar resultados
- **Terminal** - Para comandos
- **Postman/curl** - Para testing de API

#### 📱 **Aplicaciones de Apoyo**
- **OBS/Zoom** - Para grabación/streaming
- **Timer** - Para controlar timing
- **Notas** - Cheatsheet visible

### ⏰ **Timeline de Preparación**

#### 📅 **1 Día Antes**
- [ ] Verificar todos los ejemplos funcionan
- [ ] Practicar demos completas
- [ ] Preparar prompts en archivos separados
- [ ] Configurar entorno de presentación

#### 🕐 **2 Horas Antes**
- [ ] Reiniciar sistema
- [ ] Verificar conexión a internet
- [ ] Abrir todas las aplicaciones necesarias
- [ ] Hacer test run completo

#### 🕕 **30 Minutos Antes**
- [ ] Cerrar aplicaciones innecesarias
- [ ] Configurar pantalla/proyector
- [ ] Tener agua y notas a mano
- [ ] Respirar profundo 😊

### 🚨 **Plan de Contingencia**

#### 🌐 **Si falla la conexión a internet:**
- [ ] Tener ejemplos pre-generados guardados
- [ ] Usar hotspot del móvil
- [ ] Continuar con teoría y ejemplos offline

#### 🤖 **Si la IA no responde bien:**
- [ ] "Esto demuestra por qué necesitan saber refinar prompts"
- [ ] Usar código backup pre-generado
- [ ] Convertir en momento de enseñanza

#### ⏱️ **Si se acaba el tiempo:**
- [ ] Priorizar demos sobre teoría
- [ ] Saltar a conclusiones clave
- [ ] Ofrecer recursos para profundizar

### 📊 **Métricas de Éxito**

#### ✅ **Durante la Presentación**
- [ ] Engagement de la audiencia
- [ ] Preguntas técnicas relevantes
- [ ] Demos funcionan sin problemas
- [ ] Timing se mantiene

#### 📈 **Post-Presentación**
- [ ] Feedback positivo
- [ ] Preguntas de seguimiento
- [ ] Interés en herramientas mencionadas
- [ ] Solicitudes de recursos adicionales

### 🎯 **Comandos Rápidos**

#### 🚀 **Iniciar Web App**
```powershell
cd "c:\Users\Karls\Desktop\devs\ai-pair-programming\ejemplos\web-app"
start index.html
```

#### 🔌 **Iniciar API**
```powershell
cd "c:\Users\Karls\Desktop\devs\ai-pair-programming\ejemplos\api-rest"
npm run dev
```

#### 🧪 **Test API**
```powershell
curl http://localhost:3000/health
curl http://localhost:3000/api
```

#### 📁 **Abrir Archivos Clave**
```powershell
# Presentación principal
code "c:\Users\Karls\Desktop\devs\ai-pair-programming\presentacion.md"

# Cheatsheet
code "c:\Users\Karls\Desktop\devs\ai-pair-programming\recursos\cheatsheet.md"

# Script de demos
code "c:\Users\Karls\Desktop\devs\ai-pair-programming\demos\live-coding\demo-script.md"
```

### 💡 **Tips Finales**

#### 🎤 **Para la Presentación**
- **Mantén energía alta** - El tema es emocionante
- **Interactúa con la audiencia** - Haz preguntas
- **Muestra código real** - No slides con código
- **Enfatiza el conocimiento técnico** - Es el mensaje central

#### 🔧 **Para las Demos**
- **Practica los prompts** - Deben fluir naturalmente
- **Ten backups listos** - Por si algo falla
- **Explica mientras tipeas** - Mantén a la audiencia enganchada
- **Celebra los resultados** - Muestra entusiasmo

#### 📚 **Para el Aprendizaje**
- **Comparte recursos** - Deja que profundicen
- **Fomenta la práctica** - Es la única forma de aprender
- **Mantente disponible** - Para preguntas posteriores
- **Sigue aprendiendo** - La IA evoluciona rápido

---

## 🎯 Checklist Final

### ✅ **Antes de Empezar**
- [ ] Todos los ejemplos funcionan
- [ ] Prompts preparados y probados
- [ ] Timing practicado
- [ ] Plan de contingencia listo
- [ ] Energía y entusiasmo al máximo

### 🚀 **¡Listo para Impactar!**

> *Recuerda: No estás enseñando a usar IA, estás enseñando a ser un mejor programador en la era de la IA.*

**¡Que tengas una presentación increíble! 🎉**

---

## 📞 Soporte Rápido

**Si algo no funciona:**

1. **Verificar logs** en `ejemplos/api-rest/logs/`
2. **Revisar variables** en `.env`
3. **Reinstalar dependencias** con `npm install`
4. **Usar ejemplos backup** en caso extremo

**Contactos de emergencia:**
- Documentación: Archivos README en cada carpeta
- Recursos: Carpeta `recursos/`
- Scripts: Carpeta `demos/`

**¡Todo está listo para una presentación exitosa! 🌟**