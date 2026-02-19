// Carrousel d'images
class Carousel {
    constructor(container) {
        this.container = container;
        this.slides = container.querySelectorAll('.slide');
        this.dotsContainer = container.querySelector('.carousel-dots');
        this.prevBtn = container.querySelector('.prev');
        this.nextBtn = container.querySelector('.next');
        this.currentSlide = 0;
        this.interval = null;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        // Créer les dots
        if (this.dotsContainer) {
            this.slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                dot.addEventListener('click', () => this.goToSlide(index));
                this.dotsContainer.appendChild(dot);
            });
        }
        
        // Ajouter les événements
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Démarrer l'autoplay
        this.startAutoPlay();
        
        // Pause au survol
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Support tactile
        this.initTouchEvents();
        
        // Afficher la première slide
        this.showSlide(0);
    }
    
    showSlide(index) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        // Gestion des limites
        if (index >= this.slides.length) index = 0;
        if (index < 0) index = this.slides.length - 1;
        
        // Cacher toutes les slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Afficher la slide courante
        this.slides[index].classList.add('active');
        this.currentSlide = index;
        
        // Mettre à jour les dots
        this.updateDots();
        
        // Fin de la transition
        setTimeout(() => {
            this.isTransitioning = false;
        }, 500);
    }
    
    nextSlide() {
        if (!this.isTransitioning) {
            this.stopAutoPlay();
            this.showSlide(this.currentSlide + 1);
            this.startAutoPlay();
        }
    }
    
    prevSlide() {
        if (!this.isTransitioning) {
            this.stopAutoPlay();
            this.showSlide(this.currentSlide - 1);
            this.startAutoPlay();
        }
    }
    
    goToSlide(index) {
        if (!this.isTransitioning && index !== this.currentSlide) {
            this.stopAutoPlay();
            this.showSlide(index);
            this.startAutoPlay();
        }
    }
    
    updateDots() {
        if (!this.dotsContainer) return;
        
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            if (index === this.currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    startAutoPlay() {
        if (this.interval) return;
        
        this.interval = setInterval(() => {
            if (!this.isTransitioning && !this.container.matches(':hover')) {
                this.showSlide(this.currentSlide + 1);
            }
        }, 5000);
    }
    
    stopAutoPlay() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
    
    initTouchEvents() {
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    }
    
    handleSwipe(startX, endX) {
        const threshold = 50;
        if (endX < startX - threshold) {
            this.nextSlide();
        } else if (endX > startX + threshold) {
            this.prevSlide();
        }
    }
}

// Initialiser tous les carrousels
document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.carousel-container');
    carousels.forEach(container => {
        new Carousel(container);
    });
});