// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all anchor links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add hover effects to recipe cards
    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Scroll to recipe section function
function scrollToRecipe() {
    const recipeSection = document.getElementById('recipe');
    if (recipeSection) {
        recipeSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Show cooking tips modal
function showCookingTip() {
    const modal = document.getElementById('cooking-tip');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Close modal function
function closeModal() {
    const modal = document.getElementById('cooking-tip');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const modal = document.getElementById('cooking-tip');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Add floating animation to emojis in features
function addFloatingAnimation() {
    const icons = document.querySelectorAll('.feature .icon');
    icons.forEach((icon, index) => {
        icon.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
    });
}

// Add floating keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

// Initialize floating animation
document.addEventListener('DOMContentLoaded', addFloatingAnimation);

// Add recipe card flip effect
function addCardFlipEffect() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    recipeCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'rotateY(180deg)';
            setTimeout(() => {
                this.style.transform = 'rotateY(0deg)';
            }, 600);
        });
    });
}

// Initialize card flip effect
document.addEventListener('DOMContentLoaded', addCardFlipEffect);

// Add ingredient highlighting
function highlightIngredients() {
    const ingredients = document.querySelectorAll('.ingredients li');
    
    ingredients.forEach(ingredient => {
        ingredient.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#fff3cd';
            this.style.padding = '5px 10px';
            this.style.borderRadius = '5px';
            this.style.transition = 'all 0.3s ease';
        });
        
        ingredient.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.padding = '0';
        });
    });
}

// Initialize ingredient highlighting
document.addEventListener('DOMContentLoaded', highlightIngredients);

// Add cooking timer functionality
function addCookingTimer() {
    const timerButton = document.createElement('button');
    timerButton.textContent = '⏰ Start Cooking Timer';
    timerButton.className = 'timer-button';
    timerButton.style.cssText = `
        background: linear-gradient(45deg, #ff6b6b, #ee5a24);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        margin: 20px auto;
        display: block;
        transition: all 0.3s ease;
    `;
    
    let timerInterval;
    let timeLeft = 900; // 15 minutes in seconds
    
    timerButton.addEventListener('click', function() {
        if (this.textContent.includes('Start')) {
            this.textContent = '⏰ Cooking... ' + Math.floor(timeLeft / 60) + ':' + (timeLeft % 60).toString().padStart(2, '0');
            this.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a24)';
            
            timerInterval = setInterval(() => {
                timeLeft--;
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                this.textContent = '⏰ Cooking... ' + minutes + ':' + seconds.toString().padStart(2, '0');
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    this.textContent = '🍝 Pasta Ready!';
                    this.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
                    alert('Your pasta is ready! 🍝');
                }
            }, 1000);
        } else {
            clearInterval(timerInterval);
            this.textContent = '⏰ Start Cooking Timer';
            this.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a24)';
            timeLeft = 900;
        }
    });
    
    // Add timer to recipe section
    const recipeSection = document.querySelector('.recipe-section .container');
    if (recipeSection) {
        recipeSection.appendChild(timerButton);
    }
}

// Initialize cooking timer
document.addEventListener('DOMContentLoaded', addCookingTimer);
