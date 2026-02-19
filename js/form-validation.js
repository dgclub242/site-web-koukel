// Validation des formulaires
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initNewsletterForm();
});

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            submitForm(this);
        }
    });
}

function validateContactForm() {
    let isValid = true;
    
    // Validation du nom
    const name = document.getElementById('name');
    if (!name.value.trim()) {
        showError(name, 'Le nom est requis');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError(name, 'Le nom doit contenir au moins 2 caractères');
        isValid = false;
    } else {
        removeError(name);
    }
    
    // Validation de l'email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError(email, 'L\'email est requis');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'Veuillez entrer un email valide');
        isValid = false;
    } else {
        removeError(email);
    }
    
    // Validation du téléphone (optionnel)
    const phone = document.getElementById('phone');
    if (phone.value.trim()) {
        const phoneRegex = /^[0-9+\-\s]{10,}$/;
        if (!phoneRegex.test(phone.value)) {
            showError(phone, 'Veuillez entrer un numéro valide');
            isValid = false;
        } else {
            removeError(phone);
        }
    }
    
    // Validation du sujet
    const subject = document.getElementById('subject');
    if (!subject.value) {
        showError(subject, 'Veuillez sélectionner un sujet');
        isValid = false;
    } else {
        removeError(subject);
    }
    
    // Validation du message
    const message = document.getElementById('message');
    if (!message.value.trim()) {
        showError(message, 'Le message est requis');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'Le message doit contenir au moins 10 caractères');
        isValid = false;
    } else {
        removeError(message);
    }
    
    // Validation du consentement
    const consent = document.getElementById('consent');
    if (consent && !consent.checked) {
        showError(consent, 'Vous devez accepter la politique de confidentialité');
        isValid = false;
    } else if (consent) {
        removeError(consent);
    }
    
    return isValid;
}

function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email.value.trim()) {
            showNotification('Veuillez entrer votre email', 'error');
        } else if (!emailRegex.test(email.value)) {
            showNotification('Email invalide', 'error');
        } else {
            showNotification('Merci de votre inscription !', 'success');
            this.reset();
        }
    });
}

function showError(field, message) {
    const formGroup = field.closest('.form-group');
    let errorElement = formGroup.querySelector('.error-message');
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    field.classList.add('error');
    
    // Animation
    field.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        field.style.animation = '';
    }, 500);
}

function removeError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.remove();
    }
    field.classList.remove('error');
}

function submitForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Désactiver le bouton
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';
    
    // Simuler l'envoi (remplacer par un vrai appel AJAX)
    setTimeout(() => {
        showNotification('Message envoyé avec succès !', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Ajout des animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #e74c3c !important;
    }
    
    .error-message {
        color: #e74c3c;
        font-size: 0.85rem;
        margin-top: 5px;
        animation: fadeIn 0.3s ease;
    }
    
    .notification {
        font-size: 1rem;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }
`;
document.head.appendChild(style);