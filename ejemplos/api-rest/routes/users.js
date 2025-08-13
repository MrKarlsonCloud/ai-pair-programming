import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { asyncHandler, createValidationMiddleware } from '../middleware/errorMiddleware.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Simulación de base de datos en memoria
let users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@demo.com',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date(),
    isActive: true,
    profile: {
      avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
      bio: 'Administrador del sistema',
      location: 'Madrid, España'
    }
  },
  {
    id: '2',
    name: 'Regular User',
    email: 'user@demo.com',
    role: 'user',
    createdAt: new Date('2024-01-15'),
    lastLogin: new Date(Date.now() - 86400000), // Ayer
    isActive: true,
    profile: {
      avatar: 'https://ui-avatars.com/api/?name=Regular+User&background=28A745&color=fff',
      bio: 'Usuario regular del sistema',
      location: 'Barcelona, España'
    }
  },
  {
    id: '3',
    name: 'Test Developer',
    email: 'dev@demo.com',
    role: 'developer',
    createdAt: new Date('2024-02-01'),
    lastLogin: new Date(Date.now() - 3600000), // Hace 1 hora
    isActive: true,
    profile: {
      avatar: 'https://ui-avatars.com/api/?name=Test+Developer&background=6F42C1&color=fff',
      bio: 'Desarrollador full-stack especializado en Node.js y React',
      location: 'Valencia, España'
    }
  }
];

// Middleware de autenticación simulado
const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    logger.warn('Intento de acceso sin token', {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      endpoint: req.originalUrl
    });
    return res.status(401).json({
      success: false,
      message: 'Token de acceso requerido',
      error: 'UNAUTHORIZED'
    });
  }

  const token = authHeader.substring(7);
  
  // Simulación de validación JWT
  if (token === 'demo-token' || token.startsWith('eyJ')) {
    req.user = { id: '1', email: 'admin@demo.com', role: 'admin' };
    next();
  } else {
    logger.warn('Token inválido usado', {
      token: token.substring(0, 10) + '...',
      ip: req.ip,
      endpoint: req.originalUrl
    });
    return res.status(401).json({
      success: false,
      message: 'Token inválido',
      error: 'INVALID_TOKEN'
    });
  }
};

// Validaciones
const validateUserId = createValidationMiddleware([
  param('id')
    .isLength({ min: 1 })
    .withMessage('ID de usuario requerido')
    .matches(/^[a-zA-Z0-9-_]+$/)
    .withMessage('ID de usuario inválido')
]);

const validateUserUpdate = createValidationMiddleware([
  body('name')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage('El nombre solo puede contener letras y espacios'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('role')
    .optional()
    .isIn(['admin', 'user', 'developer', 'moderator'])
    .withMessage('Rol inválido'),
  body('profile.bio')
    .optional()
    .isLength({ max: 200 })
    .withMessage('La biografía no puede exceder 200 caracteres'),
  body('profile.location')
    .optional()
    .isLength({ max: 100 })
    .withMessage('La ubicación no puede exceder 100 caracteres')
]);

// 📚 GET /api/users - Listar usuarios
router.get('/', requireAuth, asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = '',
    role = '',
    status = '',
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = req.query;

  logger.info('Listando usuarios', {
    userId: req.user.id,
    filters: { page, limit, search, role, status, sortBy, sortOrder }
  });

  // Filtrar usuarios
  let filteredUsers = users.filter(user => {
    const matchesSearch = !search || 
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    
    const matchesRole = !role || user.role === role;
    const matchesStatus = !status || 
      (status === 'active' && user.isActive) ||
      (status === 'inactive' && !user.isActive);
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Ordenar usuarios
  filteredUsers.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'createdAt' || sortBy === 'lastLogin') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortOrder === 'desc') {
      return bValue > aValue ? 1 : -1;
    }
    return aValue > bValue ? 1 : -1;
  });

  // Paginación
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Remover información sensible
  const safeUsers = paginatedUsers.map(user => {
    const { password, ...safeUser } = user;
    return {
      ...safeUser,
      lastLoginRelative: getRelativeTime(user.lastLogin),
      createdAtRelative: getRelativeTime(user.createdAt)
    };
  });

  const totalPages = Math.ceil(filteredUsers.length / parseInt(limit));
  const hasNextPage = parseInt(page) < totalPages;
  const hasPrevPage = parseInt(page) > 1;

  res.json({
    success: true,
    data: {
      users: safeUsers,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalUsers: filteredUsers.length,
        hasNextPage,
        hasPrevPage,
        limit: parseInt(limit)
      },
      filters: {
        search,
        role,
        status,
        sortBy,
        sortOrder
      }
    },
    message: `${safeUsers.length} usuarios encontrados`
  });
}));

// 👤 GET /api/users/:id - Obtener usuario específico
router.get('/:id', requireAuth, validateUserId, asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  logger.info('Obteniendo usuario específico', {
    userId: req.user.id,
    targetUserId: id
  });

  const user = users.find(u => u.id === id);
  
  if (!user) {
    logger.warn('Usuario no encontrado', {
      userId: req.user.id,
      targetUserId: id
    });
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado',
      error: 'USER_NOT_FOUND'
    });
  }

  // Remover información sensible
  const { password, ...safeUser } = user;
  
  res.json({
    success: true,
    data: {
      user: {
        ...safeUser,
        lastLoginRelative: getRelativeTime(user.lastLogin),
        createdAtRelative: getRelativeTime(user.createdAt),
        stats: {
          totalLogins: Math.floor(Math.random() * 100) + 10,
          averageSessionTime: '45 minutos',
          lastActivity: getRelativeTime(user.lastLogin)
        }
      }
    },
    message: 'Usuario obtenido exitosamente'
  });
}));

// ✏️ PUT /api/users/:id - Actualizar usuario
router.put('/:id', requireAuth, validateUserId, validateUserUpdate, asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  logger.info('Actualizando usuario', {
    userId: req.user.id,
    targetUserId: id,
    updates: Object.keys(updates)
  });

  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    logger.warn('Intento de actualizar usuario inexistente', {
      userId: req.user.id,
      targetUserId: id
    });
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado',
      error: 'USER_NOT_FOUND'
    });
  }

  // Verificar si el email ya existe (si se está actualizando)
  if (updates.email && updates.email !== users[userIndex].email) {
    const emailExists = users.some(u => u.email === updates.email && u.id !== id);
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está en uso',
        error: 'EMAIL_EXISTS'
      });
    }
  }

  // Actualizar usuario
  const updatedUser = {
    ...users[userIndex],
    ...updates,
    profile: {
      ...users[userIndex].profile,
      ...updates.profile
    },
    updatedAt: new Date()
  };
  
  users[userIndex] = updatedUser;
  
  // Remover información sensible
  const { password, ...safeUser } = updatedUser;
  
  logger.info('Usuario actualizado exitosamente', {
    userId: req.user.id,
    targetUserId: id,
    updatedFields: Object.keys(updates)
  });
  
  res.json({
    success: true,
    data: {
      user: safeUser
    },
    message: 'Usuario actualizado exitosamente'
  });
}));

// 🗑️ DELETE /api/users/:id - Eliminar usuario (soft delete)
router.delete('/:id', requireAuth, validateUserId, asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  logger.info('Eliminando usuario', {
    userId: req.user.id,
    targetUserId: id
  });

  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    logger.warn('Intento de eliminar usuario inexistente', {
      userId: req.user.id,
      targetUserId: id
    });
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado',
      error: 'USER_NOT_FOUND'
    });
  }

  // Prevenir auto-eliminación
  if (id === req.user.id) {
    return res.status(400).json({
      success: false,
      message: 'No puedes eliminar tu propia cuenta',
      error: 'SELF_DELETE_FORBIDDEN'
    });
  }

  // Soft delete
  users[userIndex] = {
    ...users[userIndex],
    isActive: false,
    deletedAt: new Date(),
    deletedBy: req.user.id
  };
  
  logger.warn('Usuario eliminado', {
    userId: req.user.id,
    targetUserId: id,
    deletedAt: new Date()
  });
  
  res.json({
    success: true,
    message: 'Usuario eliminado exitosamente'
  });
}));

// 📊 GET /api/users/stats/summary - Estadísticas de usuarios
router.get('/stats/summary', requireAuth, asyncHandler(async (req, res) => {
  logger.info('Obteniendo estadísticas de usuarios', {
    userId: req.user.id
  });

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;
  
  const roleStats = users.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {});

  const recentUsers = users
    .filter(u => new Date(u.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
    .length;

  res.json({
    success: true,
    data: {
      summary: {
        total: totalUsers,
        active: activeUsers,
        inactive: inactiveUsers,
        recentlyCreated: recentUsers
      },
      roleDistribution: roleStats,
      trends: {
        growthRate: '+12%',
        activeRate: `${Math.round((activeUsers / totalUsers) * 100)}%`,
        averageSessionTime: '42 minutos'
      }
    },
    message: 'Estadísticas obtenidas exitosamente'
  });
}));

// Función auxiliar para tiempo relativo
function getRelativeTime(date) {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000);
  
  if (diffInSeconds < 60) return 'Hace unos segundos';
  if (diffInSeconds < 3600) return `Hace ${Math.floor(diffInSeconds / 60)} minutos`;
  if (diffInSeconds < 86400) return `Hace ${Math.floor(diffInSeconds / 3600)} horas`;
  if (diffInSeconds < 2592000) return `Hace ${Math.floor(diffInSeconds / 86400)} días`;
  return `Hace ${Math.floor(diffInSeconds / 2592000)} meses`;
}

export default router;