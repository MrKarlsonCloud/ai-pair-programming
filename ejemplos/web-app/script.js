// TaskMaster Pro - JavaScript creado con asistencia de IA
// Demuestra arquitectura limpia y mejores prácticas

class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.currentFilter = 'all';
        this.taskIdCounter = this.getNextId();
        
        this.initializeElements();
        this.bindEvents();
        this.render();
        
        console.log('🤖 TaskManager inicializado - Ejemplo de arquitectura dirigida por IA');
    }

    initializeElements() {
        // Elementos del DOM
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.tasksList = document.getElementById('tasksList');
        this.emptyState = document.getElementById('emptyState');
        
        // Elementos de estadísticas
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
        
        // Botones de filtro
        this.filterBtns = document.querySelectorAll('.filter-btn');
    }

    bindEvents() {
        // Evento para agregar tarea
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        
        // Evento para Enter en el input
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        
        // Eventos de filtros
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
        
        // Auto-save cuando la ventana se cierra
        window.addEventListener('beforeunload', () => {
            this.saveToStorage();
        });
    }

    addTask() {
        const text = this.taskInput.value.trim();
        const priority = this.prioritySelect.value;
        
        if (!text) {
            this.showNotification('Por favor, escribe una tarea', 'warning');
            this.taskInput.focus();
            return;
        }
        
        if (text.length > 100) {
            this.showNotification('La tarea es muy larga (máximo 100 caracteres)', 'error');
            return;
        }
        
        const task = {
            id: this.taskIdCounter++,
            text: text,
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };
        
        this.tasks.unshift(task); // Agregar al inicio
        this.taskInput.value = '';
        this.taskInput.focus();
        
        this.saveToStorage();
        this.render();
        
        this.showNotification('✅ Tarea agregada exitosamente', 'success');
        
        console.log('📝 Nueva tarea creada:', task);
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
        
        this.saveToStorage();
        this.render();
        
        const message = task.completed ? '🎉 ¡Tarea completada!' : '🔄 Tarea marcada como pendiente';
        this.showNotification(message, 'success');
        
        console.log('✅ Tarea actualizada:', task);
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex === -1) return;
        
        const task = this.tasks[taskIndex];
        
        // Confirmación para tareas importantes
        if (task.priority === 'high' && !task.completed) {
            if (!confirm('Esta es una tarea de alta prioridad. ¿Estás seguro de eliminarla?')) {
                return;
            }
        }
        
        this.tasks.splice(taskIndex, 1);
        
        this.saveToStorage();
        this.render();
        
        this.showNotification('🗑️ Tarea eliminada', 'info');
        
        console.log('🗑️ Tarea eliminada:', task);
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Actualizar botones de filtro
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
        
        console.log('🔍 Filtro aplicado:', filter);
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            case 'high':
                return this.tasks.filter(task => task.priority === 'high');
            default:
                return this.tasks;
        }
    }

    render() {
        this.updateStats();
        this.renderTasks();
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;
        
        // Animación de contadores
        this.animateCounter(this.totalTasksEl, total);
        this.animateCounter(this.completedTasksEl, completed);
        this.animateCounter(this.pendingTasksEl, pending);
    }

    animateCounter(element, targetValue) {
        const currentValue = parseInt(element.textContent) || 0;
        const increment = targetValue > currentValue ? 1 : -1;
        const duration = 300;
        const steps = Math.abs(targetValue - currentValue);
        const stepDuration = steps > 0 ? duration / steps : 0;
        
        if (steps === 0) return;
        
        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current;
            
            if (current === targetValue) {
                clearInterval(timer);
            }
        }, stepDuration);
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.tasksList.style.display = 'none';
            this.emptyState.style.display = 'block';
            return;
        }
        
        this.tasksList.style.display = 'block';
        this.emptyState.style.display = 'none';
        
        this.tasksList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
        
        // Bind eventos para las tareas renderizadas
        this.bindTaskEvents();
    }

    createTaskHTML(task) {
        const priorityClass = `priority-${task.priority}`;
        const priorityEmoji = {
            high: '🔴',
            medium: '🟡',
            low: '🟢'
        }[task.priority];
        
        const priorityText = {
            high: 'Alta',
            medium: 'Media',
            low: 'Baja'
        }[task.priority];
        
        const createdDate = new Date(task.createdAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const completedDate = task.completedAt ? 
            new Date(task.completedAt).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            }) : null;
        
        return `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div class="task-header">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-priority ${priorityClass}">
                        ${priorityEmoji} ${priorityText}
                    </div>
                </div>
                
                <div class="task-actions">
                    <button class="task-btn btn-complete" data-action="toggle" title="${task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}">
                        <i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i>
                    </button>
                    <button class="task-btn btn-delete" data-action="delete" title="Eliminar tarea">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                
                <div class="task-meta">
                    <span>📅 Creada: ${createdDate}</span>
                    ${completedDate ? `<span>✅ Completada: ${completedDate}</span>` : ''}
                </div>
            </div>
        `;
    }

    bindTaskEvents() {
        const taskItems = this.tasksList.querySelectorAll('.task-item');
        
        taskItems.forEach(item => {
            const taskId = parseInt(item.dataset.taskId);
            
            // Botón de completar/descompletar
            const toggleBtn = item.querySelector('[data-action="toggle"]');
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleTask(taskId);
            });
            
            // Botón de eliminar
            const deleteBtn = item.querySelector('[data-action="delete"]');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteTask(taskId);
            });
        });
    }

    showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos inline para la notificación
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease-out',
            maxWidth: '300px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
        });
        
        // Colores según el tipo
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getNextId() {
        return this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
    }

    saveToStorage() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
            console.log('💾 Datos guardados en localStorage');
        } catch (error) {
            console.error('❌ Error al guardar en localStorage:', error);
            this.showNotification('Error al guardar los datos', 'error');
        }
    }

    // Método para exportar datos (útil para demos)
    exportData() {
        const data = {
            tasks: this.tasks,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `taskmaster-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        
        this.showNotification('📁 Datos exportados exitosamente', 'success');
    }

    // Método para limpiar todas las tareas completadas
    clearCompleted() {
        const completedCount = this.tasks.filter(task => task.completed).length;
        
        if (completedCount === 0) {
            this.showNotification('No hay tareas completadas para limpiar', 'info');
            return;
        }
        
        if (confirm(`¿Eliminar ${completedCount} tarea(s) completada(s)?`)) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveToStorage();
            this.render();
            this.showNotification(`🧹 ${completedCount} tarea(s) eliminada(s)`, 'success');
        }
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando TaskMaster Pro...');
    console.log('💡 Esta aplicación demuestra cómo la IA puede ayudar a crear código limpio y funcional');
    console.log('🤖 Arquitectura: Clase principal + métodos especializados + manejo de eventos');
    
    window.taskManager = new TaskManager();
    
    // Agregar métodos globales para la demo
    window.demoFunctions = {
        addSampleTasks: () => {
            const sampleTasks = [
                { text: 'Preparar presentación del webinar', priority: 'high' },
                { text: 'Revisar ejemplos de código', priority: 'medium' },
                { text: 'Configurar entorno de desarrollo', priority: 'medium' },
                { text: 'Practicar prompts efectivos', priority: 'high' },
                { text: 'Preparar preguntas y respuestas', priority: 'low' }
            ];
            
            sampleTasks.forEach(task => {
                window.taskManager.taskInput.value = task.text;
                window.taskManager.prioritySelect.value = task.priority;
                window.taskManager.addTask();
            });
        },
        
        exportData: () => window.taskManager.exportData(),
        clearCompleted: () => window.taskManager.clearCompleted()
    };
    
    console.log('🎯 Demo functions available:', Object.keys(window.demoFunctions));
    console.log('📝 Usa demoFunctions.addSampleTasks() para agregar tareas de ejemplo');
});