// SmartCampus - Main JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initDashboard();
    initAnimations();
    initForms();
    
    console.log('SmartCampus initialized successfully! 🚀');
});

// Navigation Functions
function initNavigation() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Active navigation highlight
    updateActiveNavigation();
    window.addEventListener('scroll', updateActiveNavigation);
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Scroll Effects
function initScrollEffects() {
    // Scroll to top button
    createScrollToTopButton();
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Fade in animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card, .feature-icon').forEach(el => {
        observer.observe(el);
    });
}

function createScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-top';
    scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollButton.setAttribute('aria-label', 'Retour en haut');
    
    document.body.appendChild(scrollButton);
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    });
}

// Dashboard Functions
function initDashboard() {
    // Simulate real-time data updates
    updateDashboardData();
    
    // Update every 30 seconds
    setInterval(updateDashboardData, 30000);
    
    // Initialize notification system
    initNotifications();
}

function updateDashboardData() {
    // Simulate dynamic data updates
    const budgetElement = document.querySelector('.col-md-6:nth-child(3) small');
    if (budgetElement) {
        const spent = Math.floor(Math.random() * 100) + 400;
        budgetElement.textContent = `${spent}€ / 600€`;
    }
    
    // Update active groups
    const groupsElement = document.querySelector('.col-md-6:nth-child(4) small');
    if (groupsElement) {
        const activeGroups = Math.floor(Math.random() * 5) + 1;
        groupsElement.textContent = `${activeGroups} groupes actifs`;
    }
}

function initNotifications() {
    // Add notification click handlers
    document.querySelectorAll('.notification-item').forEach(item => {
        item.addEventListener('click', function() {
            this.style.opacity = '0.6';
            showToast('Notification marquée comme lue', 'success');
        });
    });
}

// Animation Functions
function initAnimations() {
    // Add CSS classes for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            opacity: 0;
            transform: translateY(20px);
            animation: fadeInUp 0.6s ease forwards;
        }
        
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .card:hover .feature-icon i {
            animation: bounce 0.6s ease;
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);
}

// Form Functions
function initForms() {
    // Add form validation and submission
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                submitForm(this);
            }
        });
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Ce champ est requis');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    return isValid;
}

function submitForm(form) {
    showLoading();
    
    // Simulate form submission
    setTimeout(() => {
        hideLoading();
        showToast('Formulaire envoyé avec succès!', 'success');
        form.reset();
    }, 2000);
}

// Utility Functions
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)} me-2"></i>
            ${message}
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add toast styles
    if (!document.querySelector('#toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            .toast-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 15px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1050;
                display: flex;
                align-items: center;
                max-width: 400px;
                animation: slideIn 0.3s ease;
            }
            
            .toast-success { border-left: 4px solid #198754; }
            .toast-error { border-left: 4px solid #dc3545; }
            .toast-warning { border-left: 4px solid #ffc107; }
            .toast-info { border-left: 4px solid #0dcaf0; }
            
            .toast-content { flex: 1; }
            .toast-close { background: none; border: none; font-size: 12px; opacity: 0.5; }
            .toast-close:hover { opacity: 1; }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-danger small mt-1';
    errorDiv.textContent = message;
    
    input.classList.add('is-invalid');
    input.parentElement.appendChild(errorDiv);
}

function clearError(input) {
    input.classList.remove('is-invalid');
    const errorMsg = input.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'global-loader';
    loader.innerHTML = `
        <div class="loading-overlay">
            <div class="loading-spinner"></div>
            <p class="mt-3">Chargement en cours...</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('global-loader');
    if (loader) {
        loader.remove();
    }
}

// SmartCampus Specific Features
class SmartCampus {
    constructor() {
        this.currentUser = null;
        this.notifications = [];
        this.groups = [];
        this.events = [];
    }
    
    // User Management
    login(email, password) {
        return new Promise((resolve, reject) => {
            // Simulate API call
            setTimeout(() => {
                if (email && password) {
                    this.currentUser = {
                        id: 1,
                        name: 'Étudiant Test',
                        email: email,
                        university: 'Université de Test',
                        year: 'L3 Informatique'
                    };
                    showToast('Connexion réussie!', 'success');
                    resolve(this.currentUser);
                } else {
                    reject('Identifiants invalides');
                }
            }, 1000);
        });
    }
    
    logout() {
        this.currentUser = null;
        showToast('Déconnexion réussie', 'info');
    }
    
    // Notification Management
    addNotification(message, type = 'info') {
        const notification = {
            id: Date.now(),
            message: message,
            type: type,
            timestamp: new Date(),
            read: false
        };
        
        this.notifications.unshift(notification);
        this.updateNotificationDisplay();
        
        return notification;
    }
    
    updateNotificationDisplay() {
        const notificationContainer = document.querySelector('.notification-item').parentElement;
        
        if (notificationContainer && this.notifications.length > 0) {
            const latestNotification = this.notifications[0];
            const notificationElement = document.createElement('div');
            notificationElement.className = 'notification-item';
            notificationElement.innerHTML = `
                <div class="d-flex">
                    <i class="fas fa-${getToastIcon(latestNotification.type)} me-2"></i>
                    <div class="flex-grow-1">
                        <small>${latestNotification.message}</small>
                    </div>
                </div>
            `;
            
            notificationContainer.insertBefore(notificationElement, notificationContainer.firstChild);
        }
    }
    
    // Group Management
    createGroup(name, subject, maxMembers = 5) {
        const group = {
            id: Date.now(),
            name: name,
            subject: subject,
            maxMembers: maxMembers,
            members: [this.currentUser],
            createdAt: new Date()
        };
        
        this.groups.push(group);
        this.addNotification(`Groupe "${name}" créé avec succès`, 'success');
        
        return group;
    }
    
    // Event Management
    createEvent(title, description, date, location) {
        const event = {
            id: Date.now(),
            title: title,
            description: description,
            date: new Date(date),
            location: location,
            attendees: [],
            createdBy: this.currentUser
        };
        
        this.events.push(event);
        this.addNotification(`Événement "${title}" créé`, 'success');
        
        return event;
    }
}

// Initialize SmartCampus instance
const smartCampus = new SmartCampus();

// Make SmartCampus available globally
window.SmartCampus = SmartCampus;
window.smartCampus = smartCampus;

// Demo Functions for Testing
function demoLogin() {
    smartCampus.login('test@student.com', 'password123')
        .then(user => {
            console.log('Demo login successful:', user);
            
            // Add some demo notifications
            setTimeout(() => {
                smartCampus.addNotification('Nouveau devoir en mathématiques', 'warning');
            }, 2000);
            
            setTimeout(() => {
                smartCampus.addNotification('Invitation à un groupe d\'étude', 'info');
            }, 4000);
        })
        .catch(error => {
            console.error('Demo login failed:', error);
        });
}

function demoCreateGroup() {
    if (smartCampus.currentUser) {
        smartCampus.createGroup('Groupe Mathématiques', 'Mathématiques', 4);
    } else {
        showToast('Veuillez vous connecter d\'abord', 'warning');
    }
}

function demoCreateEvent() {
    if (smartCampus.currentUser) {
        smartCampus.createEvent(
            'Session de révision',
            'Révision collective pour l\'examen de physique',
            '2025-01-15T14:00:00',
            'Bibliothèque universitaire'
        );
    } else {
        showToast('Veuillez vous connecter d\'abord', 'warning');
    }
}

// Add demo buttons to the page (for testing)
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.search.includes('demo=true')) {
        const demoContainer = document.createElement('div');
        demoContainer.className = 'demo-controls position-fixed bottom-0 start-0 p-3';
        demoContainer.innerHTML = `
            <div class="btn-group-vertical">
                <button class="btn btn-sm btn-outline-primary" onclick="demoLogin()">Demo Login</button>
                <button class="btn btn-sm btn-outline-success" onclick="demoCreateGroup()">Demo Group</button>
                <button class="btn btn-sm btn-outline-warning" onclick="demoCreateEvent()">Demo Event</button>
            </div>
        `;
        document.body.appendChild(demoContainer);
    }
});