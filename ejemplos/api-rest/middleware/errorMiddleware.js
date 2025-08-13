// Middleware de manejo de errores - Creado con asistencia de IA
// Demuestra manejo profesional de errores y logging

import { logger } from '../utils/logger.js';
import { validationResult } from 'express-validator';

/**
 * Middleware para rutas no encontradas (404)
 * Se ejecuta cuando ninguna ruta coincide con la request
 */
export const notFound = (req, res, next) => {
    const error = new Error(`Ruta no encontrada - ${req.originalUrl}`);
    error.statusCode = 404;
    
    logger.warn(`404 - Ruta no encontrada: ${req.method} ${req.originalUrl} - IP: ${req.ip}`);
    
    next(error);
};

/**
 * Middleware global de manejo de errores
 * Captura todos los errores y los formatea consistentemente
 */
export const errorHandler = (err, req, res, next) => {
    // Si ya se envió una respuesta, delegar al manejador por defecto de Express
    if (res.headersSent) {
        return next(err);
    }

    // Determinar código de estado
    let statusCode = err.statusCode || err.status || 500;
    
    // Asegurar que el código de estado sea válido
    if (statusCode < 400) {
        statusCode = 500;
    }

    // Crear objeto de error base
    const errorResponse = {
        success: false,
        error: {
            message: err.message || 'Error interno del servidor',
            status: statusCode,
            timestamp: new Date().toISOString(),
            path: req.originalUrl,
            method: req.method
        }
    };

    // Manejo específico por tipo de error
    switch (err.name) {
        case 'ValidationError':
            statusCode = 400;
            errorResponse.error.message = 'Error de validación';
            errorResponse.error.details = formatValidationErrors(err);
            break;
            
        case 'CastError':
            statusCode = 400;
            errorResponse.error.message = 'Formato de ID inválido';
            break;
            
        case 'JsonWebTokenError':
            statusCode = 401;
            errorResponse.error.message = 'Token inválido';
            break;
            
        case 'TokenExpiredError':
            statusCode = 401;
            errorResponse.error.message = 'Token expirado';
            break;
            
        case 'MongoError':
        case 'MongoServerError':
            if (err.code === 11000) {
                statusCode = 409;
                errorResponse.error.message = 'Recurso duplicado';
                errorResponse.error.details = formatDuplicateKeyError(err);
            }
            break;
            
        case 'MulterError':
            statusCode = 400;
            errorResponse.error.message = formatMulterError(err);
            break;
    }

    // Actualizar código de estado en la respuesta
    errorResponse.error.status = statusCode;

    // Logging del error
    const logData = {
        error: err.message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        statusCode,
        timestamp: new Date().toISOString()
    };

    // Log según severidad
    if (statusCode >= 500) {
        logger.error('Error del servidor:', logData);
    } else if (statusCode >= 400) {
        logger.warn('Error del cliente:', logData);
    }

    // En desarrollo, incluir stack trace
    if (process.env.NODE_ENV === 'development') {
        errorResponse.error.stack = err.stack;
        errorResponse.error.details = errorResponse.error.details || err.details;
    }

    // En producción, no exponer detalles internos para errores 500
    if (process.env.NODE_ENV === 'production' && statusCode >= 500) {
        errorResponse.error.message = 'Error interno del servidor';
        delete errorResponse.error.stack;
    }

    // Enviar respuesta de error
    res.status(statusCode).json(errorResponse);
};

/**
 * Formatea errores de validación de express-validator
 */
function formatValidationErrors(err) {
    if (err.errors) {
        return Object.values(err.errors).map(error => ({
            field: error.path,
            message: error.message,
            value: error.value
        }));
    }
    
    if (err.array && typeof err.array === 'function') {
        return err.array().map(error => ({
            field: error.param || error.path,
            message: error.msg || error.message,
            value: error.value
        }));
    }
    
    return [{ message: err.message }];
}

/**
 * Formatea errores de clave duplicada de MongoDB
 */
function formatDuplicateKeyError(err) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    
    return {
        field,
        message: `El valor '${value}' ya existe para el campo '${field}'`,
        value
    };
}

/**
 * Formatea errores de Multer (upload de archivos)
 */
function formatMulterError(err) {
    switch (err.code) {
        case 'LIMIT_FILE_SIZE':
            return 'El archivo es demasiado grande';
        case 'LIMIT_FILE_COUNT':
            return 'Demasiados archivos';
        case 'LIMIT_UNEXPECTED_FILE':
            return 'Campo de archivo inesperado';
        default:
            return 'Error en la subida del archivo';
    }
}

/**
 * Middleware para capturar errores asíncronos
 * Envuelve funciones async para capturar errores automáticamente
 */
export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

/**
 * Crea un error personalizado con código de estado
 */
export const createError = (message, statusCode = 500, details = null) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    if (details) {
        error.details = details;
    }
    return error;
};

/**
 * Middleware de validación que lanza errores formateados
 */
export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map(error => ({
            field: error.param,
            message: error.msg,
            value: error.value,
            location: error.location
        }));
        
        const validationError = createError('Errores de validación', 400, formattedErrors);
        validationError.name = 'ValidationError';
        validationError.errors = formattedErrors;
        
        return next(validationError);
    }
    
    next();
};

// Función auxiliar para crear middleware de validación
export const createValidationMiddleware = (validations) => {
    return async (req, res, next) => {
        // Ejecutar todas las validaciones
        await Promise.all(validations.map(validation => validation.run(req)));
        
        // Llamar al middleware de validación
        validateRequest(req, res, next);
    };
};

/**
 * Middleware para manejar timeouts de requests
 */
export const timeoutHandler = (timeout = 30000) => {
    return (req, res, next) => {
        // Configurar timeout
        req.setTimeout(timeout, () => {
            const error = createError('Request timeout', 408);
            next(error);
        });
        
        res.setTimeout(timeout, () => {
            const error = createError('Response timeout', 408);
            next(error);
        });
        
        next();
    };
};

/**
 * Middleware para rate limiting personalizado por usuario
 */
export const createUserRateLimit = (maxRequests = 100, windowMs = 15 * 60 * 1000) => {
    const userRequests = new Map();
    
    return (req, res, next) => {
        const userId = req.user?.id || req.ip;
        const now = Date.now();
        const windowStart = now - windowMs;
        
        // Limpiar requests antiguos
        if (userRequests.has(userId)) {
            const requests = userRequests.get(userId).filter(time => time > windowStart);
            userRequests.set(userId, requests);
        }
        
        // Obtener requests actuales
        const currentRequests = userRequests.get(userId) || [];
        
        // Verificar límite
        if (currentRequests.length >= maxRequests) {
            const error = createError(
                `Límite de ${maxRequests} requests por ${windowMs / 1000 / 60} minutos excedido`,
                429
            );
            return next(error);
        }
        
        // Agregar request actual
        currentRequests.push(now);
        userRequests.set(userId, currentRequests);
        
        next();
    };
};

export default {
    notFound,
    errorHandler,
    asyncHandler,
    createError,
    validateRequest,
    createValidationMiddleware,
    timeoutHandler,
    createUserRateLimit
};