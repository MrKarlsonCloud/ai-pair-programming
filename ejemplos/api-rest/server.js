// API REST Demo - Creada con asistencia de IA
// Demuestra arquitectura profesional y mejores prácticas

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import compression from 'compression';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Importar rutas y middleware
import { errorHandler, notFound } from './middleware/errorMiddleware.js';
import { logger } from './utils/logger.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import productRoutes from './routes/products.js';

// Configuración de ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ===== MIDDLEWARE DE SEGURIDAD =====

// Helmet para headers de seguridad
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    crossOriginEmbedderPolicy: false
}));

// CORS configurado
const corsOptions = {
    origin: function (origin, callback) {
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://127.0.0.1:5500',
            'https://webinar-demo.com'
        ];
        
        // Permitir requests sin origin (mobile apps, Postman, etc.)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('No permitido por CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: NODE_ENV === 'production' ? 100 : 1000, // límite de requests
    message: {
        error: 'Demasiadas peticiones desde esta IP, intenta de nuevo en 15 minutos.',
        retryAfter: '15 minutos'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
        res.status(429).json({
            success: false,
            error: 'Demasiadas peticiones',
            message: 'Has excedido el límite de peticiones. Intenta de nuevo más tarde.',
            retryAfter: '15 minutos'
        });
    }
});

app.use('/api/', limiter);

// ===== MIDDLEWARE GENERAL =====

// Compresión de respuestas
app.use(compression());

// Logging de requests
if (NODE_ENV === 'production') {
    app.use(morgan('combined', {
        stream: {
            write: (message) => logger.info(message.trim())
        }
    }));
} else {
    app.use(morgan('dev'));
}

// Parsing de JSON y URL encoded
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir archivos estáticos
app.use('/static', express.static(join(__dirname, 'public')));

// ===== RUTAS =====

// Ruta de health check
app.get('/health', (req, res) => {
    const healthCheck = {
        uptime: process.uptime(),
        message: 'API funcionando correctamente',
        timestamp: new Date().toISOString(),
        environment: NODE_ENV,
        version: process.env.npm_package_version || '1.0.0',
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024 * 100) / 100,
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024 * 100) / 100
        }
    };
    
    res.status(200).json({
        success: true,
        data: healthCheck
    });
});

// Ruta de información de la API
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: '🤖 API REST creada con asistencia de IA',
        version: '1.0.0',
        documentation: '/api/docs',
        endpoints: {
            auth: '/api/auth',
            users: '/api/users',
            products: '/api/products'
        },
        demo: {
            purpose: 'Demostrar desarrollo backend con IA',
            features: [
                'Autenticación JWT',
                'CRUD completo',
                'Validación de datos',
                'Manejo de errores',
                'Rate limiting',
                'Logging',
                'Seguridad'
            ]
        }
    });
});

// Documentación simple de la API
app.get('/api/docs', (req, res) => {
    res.json({
        success: true,
        documentation: {
            title: 'API REST Demo - Webinar IA',
            version: '1.0.0',
            description: 'API de demostración creada con asistencia de IA para mostrar mejores prácticas',
            baseURL: `${req.protocol}://${req.get('host')}/api`,
            authentication: 'Bearer Token (JWT)',
            endpoints: {
                'POST /api/auth/register': 'Registrar nuevo usuario',
                'POST /api/auth/login': 'Iniciar sesión',
                'GET /api/users': 'Listar usuarios (requiere auth)',
                'GET /api/users/:id': 'Obtener usuario específico',
                'PUT /api/users/:id': 'Actualizar usuario',
                'DELETE /api/users/:id': 'Eliminar usuario',
                'GET /api/products': 'Listar productos',
                'POST /api/products': 'Crear producto (requiere auth)',
                'GET /api/products/:id': 'Obtener producto específico',
                'PUT /api/products/:id': 'Actualizar producto',
                'DELETE /api/products/:id': 'Eliminar producto'
            },
            examples: {
                register: {
                    url: 'POST /api/auth/register',
                    body: {
                        name: 'Juan Pérez',
                        email: 'juan@example.com',
                        password: 'password123'
                    }
                },
                login: {
                    url: 'POST /api/auth/login',
                    body: {
                        email: 'juan@example.com',
                        password: 'password123'
                    }
                }
            }
        }
    });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// ===== MIDDLEWARE DE ERRORES =====

// 404 - Ruta no encontrada
app.use(notFound);

// Manejador global de errores
app.use(errorHandler);

// ===== INICIO DEL SERVIDOR =====

// Manejo graceful de shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM recibido, cerrando servidor...');
    server.close(() => {
        logger.info('Servidor cerrado correctamente');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    logger.info('SIGINT recibido, cerrando servidor...');
    server.close(() => {
        logger.info('Servidor cerrado correctamente');
        process.exit(0);
    });
});

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Iniciar servidor
const server = app.listen(PORT, () => {
    logger.info(`🚀 Servidor iniciado en puerto ${PORT}`);
    logger.info(`🌍 Entorno: ${NODE_ENV}`);
    logger.info(`📚 Documentación: http://localhost:${PORT}/api/docs`);
    logger.info(`💡 Esta API fue creada con asistencia de IA`);
    
    if (NODE_ENV === 'development') {
        console.log(`
🎯 DEMO ENDPOINTS DISPONIBLES:
`);
        console.log(`📋 Health Check: http://localhost:${PORT}/health`);
        console.log(`📖 API Info: http://localhost:${PORT}/api`);
        console.log(`📚 Documentación: http://localhost:${PORT}/api/docs`);
        console.log(`🔐 Auth: http://localhost:${PORT}/api/auth`);
        console.log(`👥 Users: http://localhost:${PORT}/api/users`);
        console.log(`📦 Products: http://localhost:${PORT}/api/products`);
        console.log(`\n💡 Tip: Usa Postman o curl para probar los endpoints\n`);
    }
});

export default app;