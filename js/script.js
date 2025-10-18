/*
=================================================================
Facts By Anufa - JavaScript Functionality
Interactive features: Carousel, Search/Filter, Smooth Scrolling, Card Flips
=================================================================
*/

// Global variables
let factsData = [];
let currentCarouselSlide = 0;
const totalCarouselSlides = 3;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize essential functionality only
    initializeWebsite();
    setupCarousel();
    setupSmoothScrolling();
    setupLoadingScreen();
    setupBasicSearch();
});

/*
=================================================================
Website Initialization
=================================================================
*/
function initializeWebsite() {
    console.log('Facts By Anufa website initializing...');
    
    // Add loading animation to header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', handleHeaderScroll);
    }
    
    // Initialize mobile menu
    setupMobileMenu();
    
    // Setup newsletter subscription
    setupNewsletterSubscription();
}

/*
=================================================================
Event Listeners Setup
=================================================================
*/
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Carousel controls
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    
    if (prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });
}

/*
=================================================================
Loading Screen Management
=================================================================
*/
function setupLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after content loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 1500); // Show loading for 1.5 seconds
    });
}

/*
=================================================================
Header Scroll Effect
=================================================================
*/
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(10, 22, 40, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 255, 255, 0.1)';
    } else {
        header.style.background = 'rgba(10, 22, 40, 0.95)';
        header.style.boxShadow = 'none';
    }
}

/*
=================================================================
Mobile Menu Setup
=================================================================
*/
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
        });
    }
}

/*
=================================================================
Facts Data Loading and Display
=================================================================
*/
async function loadFactsData() {
    try {
        const response = await fetch('data/facts.json');
        const data = await response.json();
        factsData = data.facts;
        displayFacts(factsData);
    } catch (error) {
        console.error('Error loading facts data:', error);
        // Fallback: Create some basic facts if JSON loading fails
        createFallbackFacts();
    }
}

function createFallbackFacts() {
    factsData = [
        {
            id: 1,
            category: 'space',
            title: 'Venus Day Length',
            description: 'A day on Venus is longer than its year!'
        },
        {
            id: 2,
            category: 'science',
            title: 'Brain Power',
            description: 'Your brain uses 20% of your body\'s energy.'
        },
        {
            id: 3,
            category: 'tech',
            title: 'Computer Bug Origin',
            description: 'The first computer bug was an actual moth.'
        }
    ];
    displayFacts(factsData);
}

function displayFacts(facts) {
    const factsGrid = document.getElementById('facts-grid');
    if (!factsGrid) return;
    
    factsGrid.innerHTML = '';
    
    facts.forEach(fact => {
        const factCard = createFactCard(fact);
        factsGrid.appendChild(factCard);
    });
    
    // Simple show animation without heavy stagger effects
    const cards = factsGrid.querySelectorAll('.fact-card');
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
}

function createFactCard(fact) {
    const card = document.createElement('div');
    card.className = 'fact-card';
    card.setAttribute('data-category', fact.category);
    
    card.innerHTML = `
        <div class="fact-card-inner">
            <div class="fact-card-content">
                <div class="fact-header">
                    <span class="fact-category">${capitalizeFirst(fact.category)}</span>
                    <h3 class="fact-title">${fact.title}</h3>
                </div>
                <p class="fact-description">${fact.description}</p>
            </div>
        </div>
    `;
    
    return card;
}

/*
=================================================================
Search Functionality
=================================================================
*/
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayFacts(factsData);
        return;
    }
    
    const filteredFacts = factsData.filter(fact => 
        fact.title.toLowerCase().includes(searchTerm) ||
        fact.description.toLowerCase().includes(searchTerm) ||
        fact.category.toLowerCase().includes(searchTerm)
    );
    
    displayFacts(filteredFacts);
    
    // Show no results message if needed
    if (filteredFacts.length === 0) {
        showNoResultsMessage();
    }
}

function showNoResultsMessage() {
    const factsGrid = document.getElementById('facts-grid');
    factsGrid.innerHTML = `
        <div class="no-results">
            <i class="fas fa-search" style="font-size: 3rem; color: #00ffff; margin-bottom: 1rem;"></i>
            <h3 style="color: #ffffff; margin-bottom: 0.5rem;">No Facts Found</h3>
            <p style="color: #c0c0c0;">Try adjusting your search terms or browse by category.</p>
        </div>
    `;
}

/*
=================================================================
Filter Functionality
=================================================================
*/
function handleFilter(event) {
    // Remove active class from all filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    const category = event.target.getAttribute('data-category');
    
    if (category === 'all') {
        displayFacts(factsData);
    } else {
        const filteredFacts = factsData.filter(fact => fact.category === category);
        displayFacts(filteredFacts);
    }
    
    // Clear search input when filtering
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }
}

/*
=================================================================
Carousel Functionality
=================================================================
*/
function setupCarousel() {
    // Auto-play carousel with reduced frequency
    setInterval(() => {
        changeSlide(1);
    }, 8000); // Change slide every 8 seconds for less CPU usage
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from current slide and indicator
    slides[currentCarouselSlide].classList.remove('active');
    indicators[currentCarouselSlide].classList.remove('active');
    
    // Calculate next slide index
    currentCarouselSlide += direction;
    
    if (currentCarouselSlide >= totalCarouselSlides) {
        currentCarouselSlide = 0;
    } else if (currentCarouselSlide < 0) {
        currentCarouselSlide = totalCarouselSlides - 1;
    }
    
    // Add active class to new slide and indicator
    slides[currentCarouselSlide].classList.add('active');
    indicators[currentCarouselSlide].classList.add('active');
}

function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active class from all slides and indicators
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Set current slide and add active class
    currentCarouselSlide = slideIndex;
    slides[currentCarouselSlide].classList.add('active');
    indicators[currentCarouselSlide].classList.add('active');
}

/*
=================================================================
Smooth Scrolling for Navigation
=================================================================
*/
function setupSmoothScrolling() {
    // Already handled by CSS scroll-behavior: smooth
    // This function can be extended for custom scrolling animations
}

function handleNavClick(event) {
    event.preventDefault();
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    event.target.classList.add('active');
    
    // Smooth scroll to target section
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/*
=================================================================
Newsletter Subscription
=================================================================
*/
function setupNewsletterSubscription() {
    const newsletterBtn = document.querySelector('.newsletter-btn');
    const newsletterInput = document.querySelector('.newsletter-input');
    
    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', handleNewsletterSubscription);
        newsletterInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                handleNewsletterSubscription();
            }
        });
    }
}

function handleNewsletterSubscription() {
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    if (!newsletterInput || !newsletterBtn) return;
    
    const email = newsletterInput.value.trim();
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    // Simulate subscription (in a real app, this would make an API call)
    newsletterBtn.textContent = 'Subscribing...';
    newsletterBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Successfully subscribed to our newsletter!', 'success');
        newsletterInput.value = '';
        newsletterBtn.textContent = 'Subscribe';
        newsletterBtn.disabled = false;
    }, 2000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/*
=================================================================
Notification System
=================================================================
*/
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00ffff, #0066cc)' : 'linear-gradient(135deg, #ff4444, #cc0000)'};
        color: ${type === 'success' ? '#000000' : '#ffffff'};
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Slide in animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        default:
            return 'fa-info-circle';
    }
}

/*
=================================================================
Utility Functions
=================================================================
*/
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/*
=================================================================
Intersection Observer for Animation Triggers
=================================================================
*/
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements that should animate on scroll
    const animatableElements = document.querySelectorAll(
        '.section-title, .fact-card, .featured-card, .stat'
    );
    
    animatableElements.forEach(el => {
        observer.observe(el);
    });
}

/*
=================================================================
Performance Optimization
=================================================================
*/
// Throttled resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        handleResize();
    }, 250);
});

function handleResize() {
    // Handle any resize-specific logic
    const factsGrid = document.getElementById('facts-grid');
    if (factsGrid && window.innerWidth <= 768) {
        // Mobile-specific adjustments
        factsGrid.style.gridTemplateColumns = '1fr';
    }
}

/*
=================================================================
Touch Support for Mobile
=================================================================
*/
function setupTouchSupport() {
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;
    
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });
    
    carousel.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        e.preventDefault();
    });
    
    carousel.addEventListener('touchend', () => {
        if (!isDragging) return;
        
        const difference = startX - currentX;
        const threshold = 50;
        
        if (Math.abs(difference) > threshold) {
            if (difference > 0) {
                changeSlide(1); // Swipe left - next slide
            } else {
                changeSlide(-1); // Swipe right - previous slide
            }
        }
        
        isDragging = false;
    });
}

// Initialize touch support after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setupTouchSupport();
    setupScrollAnimations();
});

/*
=================================================================
Easter Egg - Konami Code
=================================================================
*/
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification('🎉 Konami Code activated! You found the secret!', 'success');
    
    // Add special visual effect
    document.body.style.animation = 'rainbow 2s linear';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
    
    // Add rainbow animation to CSS if not already present
    if (!document.querySelector('#rainbow-style')) {
        const style = document.createElement('style');
        style.id = 'rainbow-style';
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                25% { filter: hue-rotate(90deg); }
                50% { filter: hue-rotate(180deg); }
                75% { filter: hue-rotate(270deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Console message for developers
console.log(`
╔══════════════════════════════════════╗
║        Facts By Anufa Website        ║
║     Built with ❤️ and curiosity     ║
║                                      ║
║   Try the Konami Code for a surprise!║
║   ↑↑↓↓←→←→BA                         ║
╚══════════════════════════════════════╝
`);

console.log('Website fully loaded and interactive! 🚀');

/*
=================================================================
Basic Search Functionality for Home Page
=================================================================
*/
function setupBasicSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const factCards = document.querySelectorAll('.fact-card');
            
            if (searchTerm === '') {
                // Show all cards
                factCards.forEach(card => {
                    card.style.display = 'block';
                });
                return;
            }
            
            // Filter cards based on search term
            factCards.forEach(card => {
                const title = card.querySelector('.fact-title').textContent.toLowerCase();
                const description = card.querySelector('.fact-description').textContent.toLowerCase();
                const category = card.querySelector('.fact-category').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm) || category.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}
