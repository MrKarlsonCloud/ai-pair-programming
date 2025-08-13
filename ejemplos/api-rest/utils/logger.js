// Sistema de Logging - Creado con asistencia de IA
// Demuestra logging profesional con Winston

import winston from 'winston';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crear directorio de logs si no existe
const logsDir = join(__dirname, '../logs');
if (!existsSync(logsDir)) {
    mkdirSync(logsDir, { recursive: true });
}

// Configuración de niveles personalizados
const customLevels = {
    levels: {
        error: 0,
        warn: 1,
        info: 2,
        http: 3,
        debug: 4
    },
    colors: {
        error: 'red',
        warn: 'yellow',
        info: 'green',
        http: 'magenta',
        debug: 'blue'
    }
};

// Agregar colores a Winston
winston.addColors(customLevels.colors);

// Formato personalizado para logs
const logFormat = winston.format.combine(
    winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss'
    }),
    winston.format.errors({ stack: true }),
    winston.format.json(),
    winston.format.prettyPrint()
);

// Formato para consola (desarrollo)
const consoleFormat = winston.format.combine(
    winston.format.timestamp({
        format: 'HH:mm:ss'
    }),
    winston.format.colorize({ all: true }),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
        let log = `${timestamp} [${level}]: ${message}`;
        
        // Agregar metadata si existe
        if (Object.keys(meta).length > 0) {
            log += `\n${JSON.stringify(meta, null, 2)}`;
        }
        
        return log;
    })
);

// Configuración de transports
const transports = [];

// Transport para consola (siempre activo en desarrollo)
if (process.env.NODE_ENV !== 'production') {
    transports.push(
        new winston.transports.Console({
            level: 'debug',
            format: consoleFormat
        })
    );
}

// Transport para archivo de errores
transports.push(
    new winston.transports.File({
        filename: join(logsDir, 'error.log'),
        level: 'error',
        format: logFormat,
        maxsize: 5242880, // 5MB
        maxFiles: 5,
        tailable: true
    })
);

// Transport para archivo combinado
transports.push(
    new winston.transports.File({
        filename: join(logsDir, 'combined.log'),
        format: logFormat,
        maxsize: 5242880, // 5MB
        maxFiles: 5,
        tailable: true
    })
);

// Transport para archivo de acceso HTTP
transports.push(
    new winston.transports.File({
        filename: join(logsDir, 'access.log'),
        level: 'http',
        format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json()
        ),
        maxsize: 5242880, // 5MB
        maxFiles: 10,
        tailable: true
    })
);

// En producción, agregar transport para consola con nivel info
if (process.env.NODE_ENV === 'production') {
    transports.push(
        new winston.transports.Console({
            level: 'info',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.colorize(),
                winston.format.simple()
            )
        })
    );
}

// Crear logger principal
export const logger = winston.createLogger({
    levels: customLevels.levels,
    level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
    format: logFormat,
    defaultMeta: {
        service: 'webinar-api',
        environment: process.env.NODE_ENV || 'development',
        version: process.env.npm_package_version || '1.0.0'
    },
    transports,
    // Manejar excepciones no capturadas
    exceptionHandlers: [
        new winston.transports.File({
            filename: join(logsDir, 'exceptions.log'),
            format: logFormat
        })
    ],
    // Manejar rechazos de promesas no capturados
    rejectionHandlers: [
        new winston.transports.File({
            filename: join(logsDir, 'rejections.log'),
            format: logFormat
        })
    ],
    exitOnError: false
});

// Métodos de utilidad para logging estructurado
export const loggers = {
    // Log de autenticación
    auth: {
        login: (userId, ip, userAgent) => {
            logger.info('User login', {
                event: 'auth.login',
                userId,
                ip,
                userAgent,
                timestamp: new Date().toISOString()
            });
        },
        
        logout: (userId, ip) => {
            logger.info('User logout', {
                event: 'auth.logout',
                userId,
                ip,
                timestamp: new Date().toISOString()
            });
        },
        
        failed: (email, ip, reason) => {
            logger.warn('Login failed', {
                event: 'auth.failed',
                email,
                ip,
                reason,
                timestamp: new Date().toISOString()
            });
        }
    },
    
    // Log de API requests
    api: {
        request: (req, res, responseTime) => {
            logger.http('API Request', {
                event: 'api.request',
                method: req.method,
                url: req.originalUrl,
                statusCode: res.statusCode,
                responseTime: `${responseTime}ms`,
                ip: req.ip,
                userAgent: req.get('User-Agent'),
                userId: req.user?.id,
                timestamp: new Date().toISOString()
            });
        },
        
        error: (req, error, statusCode) => {
            logger.error('API Error', {
                event: 'api.error',
                method: req.method,
                url: req.originalUrl,
                statusCode,
                error: error.message,
                stack: error.stack,
                ip: req.ip,
                userId: req.user?.id,
                timestamp: new Date().toISOString()
            });
        }
    },
    
    // Log de base de datos
    database: {
        query: (operation, collection, duration) => {
            logger.debug('Database Query', {
                event: 'db.query',
                operation,
                collection,
                duration: `${duration}ms`,
                timestamp: new Date().toISOString()
            });
        },
        
        error: (operation, collection, error) => {
            logger.error('Database Error', {
                event: 'db.error',
                operation,
                collection,
                error: error.message,
                stack: error.stack,
                timestamp: new Date().toISOString()
            });
        }
    },
    
    // Log de seguridad
    security: {
        rateLimitExceeded: (ip, endpoint) => {
            logger.warn('Rate limit exceeded', {
                event: 'security.rate_limit',
                ip,
                endpoint,
                timestamp: new Date().toISOString()
            });
        },
        
        suspiciousActivity: (ip, activity, details) => {
            logger.warn('Suspicious activity detected', {
                event: 'security.suspicious',
                ip,
                activity,
                details,
                timestamp: new Date().toISOString()
            });
        },
        
        unauthorizedAccess: (ip, endpoint, token) => {
            logger.warn('Unauthorized access attempt', {
                event: 'security.unauthorized',
                ip,
                endpoint,
                token: token ? 'present' : 'missing',
                timestamp: new Date().toISOString()
            });
        }
    },
    
    // Log de performance
    performance: {
        slowQuery: (query, duration, threshold = 1000) => {
            if (duration > threshold) {
                logger.warn('Slow query detected', {
                    event: 'performance.slow_query',
                    query,
                    duration: `${duration}ms`,
                    threshold: `${threshold}ms`,
                    timestamp: new Date().toISOString()
                });
            }
        },
        
        memoryUsage: () => {
            const usage = process.memoryUsage();
            logger.info('Memory usage', {
                event: 'performance.memory',
                heapUsed: `${Math.round(usage.heapUsed / 1024 / 1024 * 100) / 100} MB`,
                heapTotal: `${Math.round(usage.heapTotal / 1024 / 1024 * 100) / 100} MB`,
                external: `${Math.round(usage.external / 1024 / 1024 * 100) / 100} MB`,
                timestamp: new Date().toISOString()
            });
        }
    }
};

// Middleware para logging automático de requests
export const requestLogger = (req, res, next) => {
    const start = Date.now();
    
    // Override del método end para capturar el tiempo de respuesta
    const originalEnd = res.end;
    res.end = function(...args) {
        const responseTime = Date.now() - start;
        loggers.api.request(req, res, responseTime);
        originalEnd.apply(this, args);
    };
    
    next();
};

// Función para log de inicio de aplicación
export const logStartup = () => {
    logger.info('🚀 Aplicación iniciada', {
        event: 'app.startup',
        environment: process.env.NODE_ENV,
        nodeVersion: process.version,
        platform: process.platform,
        pid: process.pid,
        timestamp: new Date().toISOString()
    });
};

// Función para log de cierre de aplicación
export const logShutdown = (signal) => {
    logger.info('🛑 Aplicación cerrándose', {
        event: 'app.shutdown',
        signal,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
};

// Función para crear logs de desarrollo con contexto
export const devLog = (message, data = {}) => {
    if (process.env.NODE_ENV === 'development') {
        logger.debug(`🔧 DEV: ${message}`, {
            event: 'dev.log',
            ...data,
            timestamp: new Date().toISOString()
        });
    }
};

// Función para logs de demo/webinar
export const demoLog = (action, details = {}) => {
    logger.info(`🎯 DEMO: ${action}`, {
        event: 'demo.action',
        action,
        ...details,
        timestamp: new Date().toISOString()
    });
};

export default logger;