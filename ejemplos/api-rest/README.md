# 🚀 API REST Demo - Webinar Programación con IA

## 📋 Descripción

Esta API REST fue creada como demostración para el webinar "Programación con IA". Muestra cómo usar asistencia de IA para desarrollar una API profesional con todas las mejores prácticas.

## ✨ Características

### 🔐 **Autenticación y Seguridad**
- JWT con refresh tokens
- Hash de contraseñas con bcrypt
- Rate limiting
- Headers de seguridad con Helmet
- CORS configurado
- Validación robusta de datos

### 📊 **Logging y Monitoreo**
- Sistema de logging con Winston
- Logs estructurados por categorías
- Manejo de errores centralizado
- Health checks
- Métricas de performance

### 🏗️ **Arquitectura**
- Estructura modular
- Middleware reutilizable
- Manejo de errores asíncronos
- Validación con express-validator
- Documentación automática

## 🛠️ Instalación

### Prerrequisitos
- Node.js 18+ 
- npm 9+

### Pasos de instalación

1. **Clonar y navegar al directorio**
   ```bash
   cd ejemplos/api-rest
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   
   Edita el archivo `.env` según tus necesidades.

4. **Iniciar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Verificar instalación**
   ```bash
   curl http://localhost:3000/health
   ```

## 🚀 Uso

### Endpoints Principales

#### 📚 **Documentación**
```bash
GET /api/docs
```

#### 🔐 **Autenticación**
```bash
# Registrar usuario
POST /api/auth/register
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123!"
}

# Iniciar sesión
POST /api/auth/login
{
  "email": "juan@example.com",
  "password": "Password123!"
}

# Renovar token
POST /api/auth/refresh
{
  "refreshToken": "your-refresh-token"
}
```

#### 👥 **Usuarios** (Requiere autenticación)
```bash
# Listar usuarios
GET /api/users
Authorization: Bearer your-jwt-token

# Obtener usuario específico
GET /api/users/:id
Authorization: Bearer your-jwt-token
```

### Usuarios de Demo

La API incluye usuarios de prueba:

- **Admin**: `admin@demo.com` / `Admin123!`
- **Usuario**: `user@demo.com` / `User123!`

## 🧪 Testing

### Ejecutar tests
```bash
npm test
```

### Tests con watch mode
```bash
npm run test:watch
```

### Ejemplos con curl

```bash
# Health check
curl http://localhost:3000/health

# Información de la API
curl http://localhost:3000/api

# Registrar usuario
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

### Ejemplos con Postman

1. **Importar colección**: Usa los endpoints documentados arriba
2. **Configurar environment**: 
   - `baseUrl`: `http://localhost:3000`
   - `token`: (se obtiene del login)
3. **Flujo típico**:
   - POST `/api/auth/login` → Guardar token
   - GET `/api/users` con Authorization header

## 📁 Estructura del Proyecto

```
api-rest/
├── middleware/
│   └── errorMiddleware.js    # Manejo de errores
├── routes/
│   ├── auth.js              # Autenticación
│   ├── users.js             # Gestión de usuarios
│   └── products.js          # Gestión de productos
├── utils/
│   └── logger.js            # Sistema de logging
├── logs/                    # Archivos de log
├── server.js                # Servidor principal
├── package.json             # Dependencias
└── .env.example             # Variables de entorno
```

## 🔧 Scripts Disponibles

```bash
npm start          # Iniciar en producción
npm run dev        # Iniciar en desarrollo con nodemon
npm test           # Ejecutar tests
npm run test:watch # Tests en modo watch
npm run lint       # Linter
npm run format     # Formatear código
```

## 📊 Logging

La API genera logs estructurados en:

- `logs/combined.log` - Todos los logs
- `logs/error.log` - Solo errores
- `logs/access.log` - Requests HTTP

### Niveles de log:
- `error` - Errores críticos
- `warn` - Advertencias
- `info` - Información general
- `http` - Requests HTTP
- `debug` - Información de desarrollo

## 🛡️ Seguridad

### Medidas implementadas:
- ✅ Hash de contraseñas con bcrypt (12 rounds)
- ✅ JWT con expiración corta (15 min)
- ✅ Refresh tokens para renovación
- ✅ Rate limiting (100 req/15min)
- ✅ Headers de seguridad con Helmet
- ✅ Validación de entrada robusta
- ✅ CORS configurado
- ✅ Logging de eventos de seguridad

### Recomendaciones para producción:
- Usar HTTPS siempre
- Configurar secrets seguros
- Implementar 2FA
- Monitoreo de seguridad
- Backup de datos

## 🚀 Deployment

### Variables de entorno requeridas:
```bash
NODE_ENV=production
PORT=3000
JWT_SECRET=your-super-secure-secret
JWT_REFRESH_SECRET=your-refresh-secret
```

### Docker (opcional)
```dockerfile
# Dockerfile básico
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤖 Creado con IA

Esta API fue desarrollada usando asistencia de IA para demostrar:

### ✅ **Lo que la IA hace bien:**
- Generar código boilerplate
- Implementar patrones estándar
- Crear validaciones robustas
- Documentar código
- Seguir mejores prácticas

### 🧠 **Lo que requiere conocimiento humano:**
- Definir arquitectura
- Tomar decisiones de seguridad
- Evaluar trade-offs
- Optimizar performance
- Debugging complejo

## 📚 Recursos de Aprendizaje

### Tecnologías usadas:
- [Express.js](https://expressjs.com/) - Framework web
- [Winston](https://github.com/winstonjs/winston) - Logging
- [JWT](https://jwt.io/) - Autenticación
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js) - Hash de contraseñas
- [express-validator](https://express-validator.github.io/) - Validación

### Conceptos demostrados:
- REST API design
- JWT authentication
- Error handling
- Logging strategies
- Security best practices
- Code organization

## 🐛 Troubleshooting

### Problemas comunes:

**Error: Puerto en uso**
```bash
# Cambiar puerto en .env o matar proceso
lsof -ti:3000 | xargs kill -9
```

**Error: Módulos no encontrados**
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

**Error: JWT inválido**
- Verificar que el secret en .env coincida
- Verificar formato del token
- Verificar expiración

## 📞 Soporte

Esta API es para fines educativos y de demostración. Para preguntas:

- Revisar la documentación
- Verificar logs en `logs/`
- Usar herramientas de debugging

## 📄 Licencia

MIT - Libre para uso educativo y comercial.

---

**💡 Recuerda**: Esta API demuestra cómo la IA puede acelerar el desarrollo, pero el conocimiento técnico para arquitectura, seguridad y optimización sigue siendo esencial.