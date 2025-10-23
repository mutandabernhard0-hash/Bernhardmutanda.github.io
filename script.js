// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Filtrage des publications
document.addEventListener('DOMContentLoaded', function() {
    // Filtrage des publications par catégorie
    const categoryButtons = document.querySelectorAll('.category-btn');
    const publicationCards = document.querySelectorAll('.publication-card');
    
    if (categoryButtons.length > 0) {
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // Filtrer les publications
                publicationCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // WhatsApp redirection avec message prédéfini
    const whatsappBtn = document.querySelector('a[href*="wa.me"]');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const message = encodeURIComponent("Bonjour Bernhard, je vous contacte depuis votre site web personnel.");
            const phone = "243854480263";
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        });
    }

    // Animation des éléments au scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.project-card, .citation-card, .publication-card, .hero-text, .hero-image');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    };
    
    // Initialiser l'animation
    const animatedElements = document.querySelectorAll('.project-card, .citation-card, .publication-card, .hero-text, .hero-image');
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });
    
    // Écouter l'événement de scroll
    window.addEventListener('scroll', animateOnScroll);
    // Déclencher une première fois
    animateOnScroll();
});