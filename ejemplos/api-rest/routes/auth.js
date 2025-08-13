// Rutas de Autenticación - Creadas con asistencia de IA
// Demuestra autenticación JWT completa y segura

import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

import { asyncHandler, createValidationMiddleware, createError } from '../middleware/errorMiddleware.js';
import { logger, loggers } from '../utils/logger.js';

const router = express.Router();

// Simulación de base de datos en memoria (para demo)
// En producción, usar MongoDB, PostgreSQL, etc.
const users = new Map();
const refreshTokens = new Set();

// Configuración JWT
const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-key-change-in-production';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'demo-refresh-secret';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '15m';
const JWT_REFRESH_EXPIRE = process.env.JWT_REFRESH_EXPIRE || '7d';

// Validaciones
const registerValidation = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('El nombre debe tener entre 2 y 50 caracteres')
        .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
        .withMessage('El nombre solo puede contener letras y espacios'),
    
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Debe ser un email válido')
        .custom(async (email) => {
            // Verificar si el email ya existe
            for (const [id, user] of users) {
                if (user.email === email) {
                    throw new Error('El email ya está registrado');
                }
            }
            return true;
        }),
    
    body('password')
        .isLength({ min: 8 })
        .withMessage('La contraseña debe tener al menos 8 caracteres')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .withMessage('La contraseña debe contener al menos: 1 minúscula, 1 mayúscula, 1 número y 1 carácter especial'),
    
    body('role')
        .optional()
        .isIn(['user', 'admin'])
        .withMessage('El rol debe ser "user" o "admin"')
];

const loginValidation = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Debe ser un email válido'),
    
    body('password')
        .notEmpty()
        .withMessage('La contraseña es requerida')
];

const refreshTokenValidation = [
    body('refreshToken')
        .notEmpty()
        .withMessage('El refresh token es requerido')
];

// Utilidades JWT
const generateTokens = (user) => {
    const payload = {
        id: user.id,
        email: user.email,
        role: user.role
    };
    
    const accessToken = jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRE,
        issuer: 'webinar-api',
        audience: 'webinar-client'
    });
    
    const refreshToken = jwt.sign(
        { id: user.id, tokenId: uuidv4() },
        JWT_REFRESH_SECRET,
        {
            expiresIn: JWT_REFRESH_EXPIRE,
            issuer: 'webinar-api',
            audience: 'webinar-client'
        }
    );
    
    return { accessToken, refreshToken };
};

const hashPassword = async (password) => {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
};

const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
};

// ===== RUTAS =====

/**
 * @route   POST /api/auth/register
 * @desc    Registrar nuevo usuario
 * @access  Public
 */
router.post('/register', 
    createValidationMiddleware(registerValidation),
    asyncHandler(async (req, res) => {
        const { name, email, password, role = 'user' } = req.body;
        
        logger.info(`Intento de registro para email: ${email}`);
        
        // Hash de la contraseña
        const hashedPassword = await hashPassword(password);
        
        // Crear usuario
        const userId = uuidv4();
        const user = {
            id: userId,
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashedPassword,
            role,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true,
            lastLogin: null
        };
        
        // Guardar en "base de datos"
        users.set(userId, user);
        
        // Generar tokens
        const { accessToken, refreshToken } = generateTokens(user);
        
        // Guardar refresh token
        refreshTokens.add(refreshToken);
        
        // Log del evento
        loggers.auth.login(userId, req.ip, req.get('User-Agent'));
        
        // Respuesta (sin incluir password)
        const { password: _, ...userResponse } = user;
        
        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            data: {
                user: userResponse,
                tokens: {
                    accessToken,
                    refreshToken,
                    expiresIn: JWT_EXPIRE
                }
            }
        });
        
        logger.info(`Usuario registrado exitosamente: ${email}`);
    })
);

/**
 * @route   POST /api/auth/login
 * @desc    Iniciar sesión
 * @access  Public
 */
router.post('/login',
    createValidationMiddleware(loginValidation),
    asyncHandler(async (req, res) => {
        const { email, password } = req.body;
        
        logger.info(`Intento de login para email: ${email}`);
        
        // Buscar usuario
        let user = null;
        for (const [id, userData] of users) {
            if (userData.email === email.toLowerCase()) {
                user = userData;
                break;
            }
        }
        
        if (!user) {
            loggers.auth.failed(email, req.ip, 'Usuario no encontrado');
            throw createError('Credenciales inválidas', 401);
        }
        
        // Verificar si el usuario está activo
        if (!user.isActive) {
            loggers.auth.failed(email, req.ip, 'Usuario inactivo');
            throw createError('Cuenta desactivada', 401);
        }
        
        // Verificar contraseña
        const isPasswordValid = await comparePassword(password, user.password);
        
        if (!isPasswordValid) {
            loggers.auth.failed(email, req.ip, 'Contraseña incorrecta');
            throw createError('Credenciales inválidas', 401);
        }
        
        // Actualizar último login
        user.lastLogin = new Date().toISOString();
        users.set(user.id, user);
        
        // Generar tokens
        const { accessToken, refreshToken } = generateTokens(user);
        
        // Guardar refresh token
        refreshTokens.add(refreshToken);
        
        // Log del evento
        loggers.auth.login(user.id, req.ip, req.get('User-Agent'));
        
        // Respuesta (sin incluir password)
        const { password: _, ...userResponse } = user;
        
        res.json({
            success: true,
            message: 'Login exitoso',
            data: {
                user: userResponse,
                tokens: {
                    accessToken,
                    refreshToken,
                    expiresIn: JWT_EXPIRE
                }
            }
        });
        
        logger.info(`Login exitoso para usuario: ${email}`);
    })
);

/**
 * @route   POST /api/auth/refresh
 * @desc    Renovar access token usando refresh token
 * @access  Public
 */
router.post('/refresh',
    createValidationMiddleware(refreshTokenValidation),
    asyncHandler(async (req, res) => {
        const { refreshToken } = req.body;
        
        // Verificar si el refresh token existe
        if (!refreshTokens.has(refreshToken)) {
            throw createError('Refresh token inválido', 401);
        }
        
        try {
            // Verificar y decodificar refresh token
            const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
            
            // Buscar usuario
            const user = users.get(decoded.id);
            if (!user || !user.isActive) {
                refreshTokens.delete(refreshToken);
                throw createError('Usuario no válido', 401);
            }
            
            // Generar nuevo access token
            const { accessToken } = generateTokens(user);
            
            res.json({
                success: true,
                message: 'Token renovado exitosamente',
                data: {
                    accessToken,
                    expiresIn: JWT_EXPIRE
                }
            });
            
            logger.info(`Token renovado para usuario: ${user.email}`);
            
        } catch (error) {
            // Remover refresh token inválido
            refreshTokens.delete(refreshToken);
            
            if (error.name === 'TokenExpiredError') {
                throw createError('Refresh token expirado', 401);
            }
            
            throw createError('Refresh token inválido', 401);
        }
    })
);

/**
 * @route   POST /api/auth/logout
 * @desc    Cerrar sesión (invalidar refresh token)
 * @access  Public
 */
router.post('/logout',
    body('refreshToken').optional(),
    asyncHandler(async (req, res) => {
        const { refreshToken } = req.body;
        
        if (refreshToken) {
            refreshTokens.delete(refreshToken);
            
            try {
                const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
                const user = users.get(decoded.id);
                
                if (user) {
                    loggers.auth.logout(user.id, req.ip);
                    logger.info(`Logout exitoso para usuario: ${user.email}`);
                }
            } catch (error) {
                // Token inválido, pero aún así procesamos el logout
                logger.warn('Logout con refresh token inválido');
            }
        }
        
        res.json({
            success: true,
            message: 'Logout exitoso'
        });
    })
);

/**
 * @route   GET /api/auth/me
 * @desc    Obtener información del usuario actual
 * @access  Private
 */
router.get('/me',
    asyncHandler(async (req, res) => {
        // Este endpoint requiere el middleware de autenticación
        // Por simplicidad en la demo, extraemos el token manualmente
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw createError('Token de acceso requerido', 401);
        }
        
        const token = authHeader.substring(7);
        
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            const user = users.get(decoded.id);
            
            if (!user || !user.isActive) {
                throw createError('Usuario no válido', 401);
            }
            
            // Respuesta sin password
            const { password: _, ...userResponse } = user;
            
            res.json({
                success: true,
                data: {
                    user: userResponse
                }
            });
            
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                throw createError('Token expirado', 401);
            }
            
            throw createError('Token inválido', 401);
        }
    })
);

/**
 * @route   GET /api/auth/stats
 * @desc    Estadísticas de autenticación (solo para demo)
 * @access  Public
 */
router.get('/stats', (req, res) => {
    const totalUsers = users.size;
    const activeUsers = Array.from(users.values()).filter(user => user.isActive).length;
    const adminUsers = Array.from(users.values()).filter(user => user.role === 'admin').length;
    const activeTokens = refreshTokens.size;
    
    res.json({
        success: true,
        message: '📊 Estadísticas de autenticación (Demo)',
        data: {
            totalUsers,
            activeUsers,
            adminUsers,
            activeTokens,
            demo: {
                note: 'Esta API usa almacenamiento en memoria para la demo',
                features: [
                    'Registro de usuarios',
                    'Login con JWT',
                    'Refresh tokens',
                    'Validación robusta',
                    'Logging de seguridad',
                    'Hash de contraseñas'
                ]
            }
        }
    });
});

// Función para crear usuarios de demo
export const createDemoUsers = () => {
    const demoUsers = [
        {
            name: 'Admin Demo',
            email: 'admin@demo.com',
            password: 'Admin123!',
            role: 'admin'
        },
        {
            name: 'Usuario Demo',
            email: 'user@demo.com',
            password: 'User123!',
            role: 'user'
        }
    ];
    
    demoUsers.forEach(async (userData) => {
        const userId = uuidv4();
        const hashedPassword = await hashPassword(userData.password);
        
        const user = {
            id: userId,
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            role: userData.role,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true,
            lastLogin: null
        };
        
        users.set(userId, user);
    });
    
    logger.info('👥 Usuarios de demo creados');
};

// Crear usuarios de demo al cargar el módulo
if (process.env.NODE_ENV === 'development') {
    createDemoUsers();
}

export default router;