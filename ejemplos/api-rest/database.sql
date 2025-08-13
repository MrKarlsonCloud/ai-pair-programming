-- =====================================================
-- Script de Base de Datos MySQL para TaskMaster Pro
-- Creado basándose en la estructura de users.js
-- =====================================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS taskmaster_pro;
USE taskmaster_pro;

-- =====================================================
-- TABLA DE USUARIOS
-- =====================================================

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255), -- Para futuras implementaciones de autenticación
    role ENUM('admin', 'user', 'developer', 'moderator') NOT NULL DEFAULT 'user',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    deleted_at TIMESTAMP NULL,
    deleted_by VARCHAR(50) NULL,
    
    -- Índices para optimizar consultas
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_active (is_active),
    INDEX idx_created_at (created_at),
    
    -- Clave foránea para deleted_by
    FOREIGN KEY (deleted_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- TABLA DE PERFILES DE USUARIO
-- =====================================================

CREATE TABLE IF NOT EXISTS user_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Clave foránea
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Índice
    UNIQUE KEY unique_user_profile (user_id)
);

-- =====================================================
-- TABLA DE SESIONES (Para tracking de login)
-- =====================================================

CREATE TABLE IF NOT EXISTS user_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    session_token VARCHAR(255),
    ip_address VARCHAR(45),
    user_agent TEXT,
    login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    logout_time TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Clave foránea
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Índices
    INDEX idx_user_sessions (user_id),
    INDEX idx_session_token (session_token),
    INDEX idx_login_time (login_time)
);

-- =====================================================
-- TABLA DE LOGS DE ACTIVIDAD
-- =====================================================

CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50),
    action VARCHAR(100) NOT NULL,
    resource VARCHAR(100),
    resource_id VARCHAR(50),
    ip_address VARCHAR(45),
    user_agent TEXT,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Clave foránea
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    
    -- Índices
    INDEX idx_user_activity (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- INSERTAR DATOS DE USUARIOS DE EJEMPLO
-- =====================================================

-- Insertar usuarios principales
INSERT INTO users (id, name, email, role, is_active, created_at, last_login) VALUES
('1', 'Admin User', 'admin@demo.com', 'admin', TRUE, '2024-01-01 00:00:00', NOW()),
('2', 'Regular User', 'user@demo.com', 'user', TRUE, '2024-01-15 00:00:00', DATE_SUB(NOW(), INTERVAL 1 DAY)),
('3', 'Test Developer', 'dev@demo.com', 'developer', TRUE, '2024-02-01 00:00:00', DATE_SUB(NOW(), INTERVAL 1 HOUR))
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    email = VALUES(email),
    role = VALUES(role),
    is_active = VALUES(is_active),
    last_login = VALUES(last_login);

-- Insertar perfiles de usuario
INSERT INTO user_profiles (user_id, avatar_url, bio, location) VALUES
('1', 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff', 'Administrador del sistema', 'Madrid, España'),
('2', 'https://ui-avatars.com/api/?name=Regular+User&background=28A745&color=fff', 'Usuario regular del sistema', 'Barcelona, España'),
('3', 'https://ui-avatars.com/api/?name=Test+Developer&background=6F42C1&color=fff', 'Desarrollador full-stack especializado en Node.js y React', 'Valencia, España')
ON DUPLICATE KEY UPDATE
    avatar_url = VALUES(avatar_url),
    bio = VALUES(bio),
    location = VALUES(location);

-- =====================================================
-- INSERTAR DATOS DE SESIONES DE EJEMPLO
-- =====================================================

INSERT INTO user_sessions (user_id, session_token, ip_address, user_agent, login_time, is_active) VALUES
('1', 'demo-token-admin', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', NOW(), TRUE),
('2', 'demo-token-user', '192.168.1.101', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', DATE_SUB(NOW(), INTERVAL 1 DAY), FALSE),
('3', 'demo-token-dev', '192.168.1.102', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36', DATE_SUB(NOW(), INTERVAL 1 HOUR), TRUE);

-- =====================================================
-- INSERTAR LOGS DE ACTIVIDAD DE EJEMPLO
-- =====================================================

INSERT INTO activity_logs (user_id, action, resource, resource_id, ip_address, details) VALUES
('1', 'LOGIN', 'auth', NULL, '192.168.1.100', JSON_OBJECT('method', 'password', 'success', true)),
('1', 'VIEW_USERS', 'users', NULL, '192.168.1.100', JSON_OBJECT('filters', JSON_OBJECT('role', 'all', 'status', 'active'))),
('2', 'LOGIN', 'auth', NULL, '192.168.1.101', JSON_OBJECT('method', 'password', 'success', true)),
('2', 'UPDATE_PROFILE', 'users', '2', '192.168.1.101', JSON_OBJECT('fields', JSON_ARRAY('bio', 'location'))),
('3', 'LOGIN', 'auth', NULL, '192.168.1.102', JSON_OBJECT('method', 'password', 'success', true)),
('3', 'VIEW_STATS', 'users', NULL, '192.168.1.102', JSON_OBJECT('type', 'summary'));

-- =====================================================
-- VISTAS ÚTILES
-- =====================================================

-- Vista de usuarios con perfiles
CREATE OR REPLACE VIEW users_with_profiles AS
SELECT 
    u.id,
    u.name,
    u.email,
    u.role,
    u.is_active,
    u.created_at,
    u.last_login,
    p.avatar_url,
    p.bio,
    p.location,
    CASE 
        WHEN u.last_login >= DATE_SUB(NOW(), INTERVAL 5 MINUTE) THEN 'online'
        WHEN u.last_login >= DATE_SUB(NOW(), INTERVAL 1 DAY) THEN 'recently_active'
        ELSE 'offline'
    END as status
FROM users u
LEFT JOIN user_profiles p ON u.id = p.user_id
WHERE u.deleted_at IS NULL;

-- Vista de estadísticas de usuarios
CREATE OR REPLACE VIEW user_stats AS
SELECT 
    COUNT(*) as total_users,
    SUM(CASE WHEN is_active = TRUE THEN 1 ELSE 0 END) as active_users,
    SUM(CASE WHEN is_active = FALSE THEN 1 ELSE 0 END) as inactive_users,
    SUM(CASE WHEN created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN 1 ELSE 0 END) as recent_users,
    SUM(CASE WHEN role = 'admin' THEN 1 ELSE 0 END) as admin_count,
    SUM(CASE WHEN role = 'user' THEN 1 ELSE 0 END) as user_count,
    SUM(CASE WHEN role = 'developer' THEN 1 ELSE 0 END) as developer_count,
    SUM(CASE WHEN role = 'moderator' THEN 1 ELSE 0 END) as moderator_count
FROM users
WHERE deleted_at IS NULL;

-- =====================================================
-- PROCEDIMIENTOS ALMACENADOS ÚTILES
-- =====================================================

DELIMITER //

-- Procedimiento para soft delete de usuarios
CREATE PROCEDURE SoftDeleteUser(
    IN p_user_id VARCHAR(50),
    IN p_deleted_by VARCHAR(50)
)
BEGIN
    UPDATE users 
    SET 
        is_active = FALSE,
        deleted_at = NOW(),
        deleted_by = p_deleted_by
    WHERE id = p_user_id;
    
    -- Registrar en logs
    INSERT INTO activity_logs (user_id, action, resource, resource_id, details)
    VALUES (p_deleted_by, 'DELETE_USER', 'users', p_user_id, JSON_OBJECT('soft_delete', true));
END //

-- Procedimiento para registrar login
CREATE PROCEDURE RegisterLogin(
    IN p_user_id VARCHAR(50),
    IN p_session_token VARCHAR(255),
    IN p_ip_address VARCHAR(45),
    IN p_user_agent TEXT
)
BEGIN
    -- Actualizar último login
    UPDATE users SET last_login = NOW() WHERE id = p_user_id;
    
    -- Insertar sesión
    INSERT INTO user_sessions (user_id, session_token, ip_address, user_agent)
    VALUES (p_user_id, p_session_token, p_ip_address, p_user_agent);
    
    -- Registrar en logs
    INSERT INTO activity_logs (user_id, action, resource, ip_address, user_agent, details)
    VALUES (p_user_id, 'LOGIN', 'auth', p_ip_address, p_user_agent, JSON_OBJECT('session_token', p_session_token));
END //

DELIMITER ;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger para actualizar updated_at en users
DELIMITER //
CREATE TRIGGER update_user_timestamp 
    BEFORE UPDATE ON users
    FOR EACH ROW
BEGIN
    SET NEW.updated_at = NOW();
END //
DELIMITER ;

-- =====================================================
-- CONSULTAS DE VERIFICACIÓN
-- =====================================================

-- Verificar que los datos se insertaron correctamente
SELECT 'Usuarios creados:' as info, COUNT(*) as count FROM users;
SELECT 'Perfiles creados:' as info, COUNT(*) as count FROM user_profiles;
SELECT 'Sesiones creadas:' as info, COUNT(*) as count FROM user_sessions;
SELECT 'Logs creados:' as info, COUNT(*) as count FROM activity_logs;

-- Mostrar usuarios con perfiles
SELECT * FROM users_with_profiles;

-- Mostrar estadísticas
SELECT * FROM user_stats;

-- =====================================================
-- COMENTARIOS FINALES
-- =====================================================

/*
Este script SQL crea una base de datos completa para el sistema TaskMaster Pro
basándose en la estructura de datos encontrada en users.js.

Características incluidas:
- Tabla de usuarios con todos los campos necesarios
- Tabla de perfiles separada para información adicional
- Tabla de sesiones para tracking de logins
- Tabla de logs de actividad para auditoría
- Vistas útiles para consultas comunes
- Procedimientos almacenados para operaciones frecuentes
- Triggers para mantener timestamps actualizados
- Datos de ejemplo basados en el código original

Para ejecutar:
1. Conectarse a MySQL
2. Ejecutar este script completo
3. Verificar que los datos se crearon correctamente
*/