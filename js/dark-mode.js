// Gestion du mode sombre
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
});

function initDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (!darkModeToggle) return;
    
    const body = document.body;
    const icon = darkModeToggle.querySelector('i');
    
    // Vérifier les préférences sauvegardées
    const darkMode = localStorage.getItem('darkMode');
    
    if (darkMode === 'enabled') {
        enableDarkMode(icon);
    }
    
    // Détection des préférences système
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (!localStorage.getItem('darkMode') && prefersDarkScheme.matches) {
        enableDarkMode(icon);
    }
    
    // Toggle au clic
    darkModeToggle.addEventListener('click', function() {
        if (body.classList.contains('dark-mode')) {
            disableDarkMode(icon);
        } else {
            enableDarkMode(icon);
        }
    });
    
    // Écouter les changements de préférences système
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('darkMode')) {
            if (e.matches) {
                enableDarkMode(icon);
            } else {
                disableDarkMode(icon);
            }
        }
    });
}

function enableDarkMode(icon) {
    document.body.classList.add('dark-mode');
    if (icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    localStorage.setItem('darkMode', 'enabled');
    
    // Animation
    document.body.style.transition = 'background-color 0.3s, color 0.3s';
}

function disableDarkMode(icon) {
    document.body.classList.remove('dark-mode');
    if (icon) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
    localStorage.setItem('darkMode', 'disabled');
    
    // Animation
    document.body.style.transition = 'background-color 0.3s, color 0.3s';
}

// Fonction pour vérifier si le mode sombre est actif
function isDarkMode() {
    return document.body.classList.contains('dark-mode');
}

// Fonction pour obtenir les couleurs selon le mode
function getThemeColors() {
    const styles = getComputedStyle(document.body);
    return {
        primary: styles.getPropertyValue('--primary-color').trim(),
        secondary: styles.getPropertyValue('--secondary-color').trim(),
        background: styles.getPropertyValue('--white').trim(),
        text: styles.getPropertyValue('--text-color').trim()
    };
}