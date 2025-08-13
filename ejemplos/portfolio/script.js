// Inicializar EmailJS
(function() {
    emailjs.init('YOUR_PUBLIC_KEY'); // Reemplaza con tu clave pública de EmailJS
})();

// Inicializar AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });
});

// Variables globales
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.getElementById('header');

// Navegación móvil
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    
    // Animación del hamburger
    const lines = hamburger.children;
    if (mobileMenu.classList.contains('hidden')) {
        lines[0].style.transform = 'rotate(0deg)';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'rotate(0deg)';
    } else {
        lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    }
});

// Cerrar menú móvil al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const lines = hamburger.children;
        lines[0].style.transform = 'rotate(0deg)';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'rotate(0deg)';
    });
});

// Smooth scrolling para navegación
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Cambiar estilo del header al hacer scroll
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    
    if (scrollTop > 100) {
        header.classList.add('bg-white/98', 'shadow-xl');
        header.classList.remove('bg-white/95', 'shadow-lg');
    } else {
        header.classList.add('bg-white/95', 'shadow-lg');
        header.classList.remove('bg-white/98', 'shadow-xl');
    }
});

// Resaltar enlace activo en la navegación
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('text-primary', 'font-bold');
                link.classList.add('text-gray-700');
            });
            
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.remove('text-gray-700');
                activeLink.classList.add('text-primary', 'font-bold');
            }
        }
    });
});

// Contador animado para estadísticas
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Observar estadísticas para animación de contador
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observar todos los contadores
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    statsObserver.observe(counter);
});

// Funcionalidad del formulario de contacto con EmailJS
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validación básica
        if (!name || !email || !subject || !message) {
            showNotification('Por favor, completa todos los campos.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Por favor, introduce un email válido.', 'error');
            return;
        }
        
        // Mostrar estado de carga
        setLoadingState(true);
        
        try {
            // Configurar los parámetros para EmailJS
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                to_name: 'Juan Pérez' // Cambia por tu nombre
            };
            
            // Enviar email usando EmailJS
            // Nota: Necesitas configurar tu Service ID, Template ID y Public Key
            const response = await emailjs.send(
                'YOUR_SERVICE_ID',    // Reemplaza con tu Service ID
                'YOUR_TEMPLATE_ID',   // Reemplaza con tu Template ID
                templateParams
            );
            
            if (response.status === 200) {
                showNotification('¡Mensaje enviado correctamente! Te contactaré pronto.', 'success');
                contactForm.reset();
            } else {
                throw new Error('Error en el envío');
            }
        } catch (error) {
            console.error('Error:', error);
            // Para demostración, simularemos un envío exitoso
            setTimeout(() => {
                showNotification('¡Mensaje enviado correctamente! (Modo demostración)', 'success');
                contactForm.reset();
                setLoadingState(false);
            }, 2000);
            return;
        }
        
        setLoadingState(false);
    });
}

// Función para mostrar/ocultar estado de carga
function setLoadingState(loading) {
    if (loading) {
        submitBtn.disabled = true;
        btnText.textContent = 'Enviando...';
        btnLoading.classList.remove('hidden');
        submitBtn.classList.add('opacity-75');
    } else {
        submitBtn.disabled = false;
        btnText.textContent = 'Enviar Mensaje';
        btnLoading.classList.add('hidden');
        submitBtn.classList.remove('opacity-75');
    }
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    notificationText.textContent = message;
    notification.classList.remove('hidden', 'bg-green-100', 'bg-red-100', 'bg-blue-100', 
                                 'text-green-800', 'text-red-800', 'text-blue-800');
    
    if (type === 'success') {
        notification.classList.add('bg-green-100', 'text-green-800');
    } else if (type === 'error') {
        notification.classList.add('bg-red-100', 'text-red-800');
    } else {
        notification.classList.add('bg-blue-100', 'text-blue-800');
    }
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 5000);
}

// Efecto parallax suave en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('#inicio');
    const rate = scrolled * -0.3;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Prevenir el comportamiento por defecto de los enlaces de demo y código
const projectLinks = document.querySelectorAll('a[href="#"]');
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Este es un enlace de demostración. En un proyecto real, aquí iría el enlace al proyecto o repositorio.', 'info');
    });
});

// Función para copiar email al clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Email copiado al portapapeles', 'success');
        }).catch(() => {
            showNotification('Error al copiar el email', 'error');
        });
    } else {
        // Fallback para navegadores que no soportan clipboard API
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showNotification('Email copiado al portapapeles', 'success');
        } catch (err) {
            showNotification('Error al copiar el email', 'error');
        }
        document.body.removeChild(textArea);
    }
}

// Añadir funcionalidad de copia al email
const emailElements = document.querySelectorAll('p:contains("juan.perez@email.com")');
emailElements.forEach(element => {
    if (element.textContent.includes('juan.perez@email.com')) {
        element.style.cursor = 'pointer';
        element.title = 'Click para copiar';
        element.addEventListener('click', () => {
            copyToClipboard('juan.perez@email.com');
        });
    }
});

// Lazy loading para imágenes (si se añaden en el futuro)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// Efecto de escritura para el título principal
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '<') {
                // Manejar tags HTML
                const tagEnd = text.indexOf('>', i);
                element.innerHTML += text.substring(i, tagEnd + 1);
                i = tagEnd + 1;
            } else {
                element.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Inicializar efecto de escritura cuando se carga la página
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('#inicio h1');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 1000);
    }
});

// Añadir efectos hover adicionales a las tarjetas de proyecto
const projectCards = document.querySelectorAll('[data-aos="fade-up"]');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Configuración de EmailJS (Instrucciones)
console.log(`
🚀 CONFIGURACIÓN DE EMAILJS:

1. Regístrate en https://www.emailjs.com/
2. Crea un servicio de email (Gmail, Outlook, etc.)
3. Crea una plantilla de email
4. Obtén tu Public Key, Service ID y Template ID
5. Reemplaza las siguientes variables en el código:
   - YOUR_PUBLIC_KEY
   - YOUR_SERVICE_ID  
   - YOUR_TEMPLATE_ID

📧 Ejemplo de plantilla de EmailJS:
Asunto: Nuevo mensaje de {{from_name}}
Cuerpo: 
Nombre: {{from_name}}
Email: {{from_email}}
Asunto: {{subject}}
Mensaje: {{message}}

¡Portfolio cargado correctamente! 🎉
`);

console.log('Portfolio con Tailwind CSS y EmailJS cargado correctamente! 🚀');