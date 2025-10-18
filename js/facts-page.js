/*
=================================================================
Facts Page JavaScript Functionality
Features: Smooth scrolling, back to top, animations, search
=================================================================
*/

document.addEventListener('DOMContentLoaded', function() {
    initializeFactsPage();
});

/*
=================================================================
Facts Page Initialization
=================================================================
*/
function initializeFactsPage() {
    setupSmoothScrolling();
    setupBackToTop();
    setupScrollAnimations();
    setupCategoryNavigation();
    setupSearchFunctionality();
    setupMobileMenu();
}

/*
=================================================================
Smooth Scrolling for Category Navigation
=================================================================
*/
function setupSmoothScrolling() {
    const categoryLinks = document.querySelectorAll('.category-card[href^="#"]');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Add highlight effect to target section
                highlightSection(targetSection);
            }
        });
    });
}

/*
=================================================================
Back to Top Button
=================================================================
*/
function setupBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (!backToTopButton) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top when clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/*
=================================================================
Scroll Animations
=================================================================
*/
function setupScrollAnimations() {
    // Simplified scroll animations - no heavy stagger effects
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Only observe essential elements
    const animatableElements = document.querySelectorAll('.category-header');
    animatableElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        observer.observe(el);
    });
}

/*
=================================================================
Category Navigation Enhancement
=================================================================
*/
function setupCategoryNavigation() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle animation effects
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px) scale(1)';
        });
    });
}

/*
=================================================================
Search Functionality for Facts
=================================================================
*/
function setupSearchFunctionality() {
    // Create search container if it doesn't exist
    const searchContainer = createSearchContainer();
    
    if (searchContainer) {
        const searchInput = searchContainer.querySelector('.facts-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', handleFactsSearch);
        }
    }
}

function createSearchContainer() {
    const factsContent = document.querySelector('.facts-content');
    if (!factsContent) return null;
    
    // Check if search already exists
    if (document.querySelector('.facts-search-container')) return;
    
    const searchHTML = `
        <div class="facts-search-container">
            <input type="text" class="facts-search-input" placeholder="Search through all facts..." />
            <i class="fas fa-search facts-search-icon"></i>
        </div>
    `;
    
    factsContent.insertAdjacentHTML('afterbegin', searchHTML);
    return document.querySelector('.facts-search-container');
}

function handleFactsSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    const factItems = document.querySelectorAll('.fact-item');
    const categoryHeaders = document.querySelectorAll('.category-header');
    let hasResults = false;
    
    // Clear previous highlights
    clearHighlights();
    
    if (searchTerm === '') {
        // Show all facts and categories
        factItems.forEach(item => {
            item.style.display = 'block';
        });
        categoryHeaders.forEach(header => {
            header.parentElement.style.display = 'block';
        });
        return;
    }
    
    // Search through facts
    categoryHeaders.forEach(header => {
        const categorySection = header.parentElement;
        const factsInCategory = categorySection.querySelectorAll('.fact-item');
        let categoryHasResults = false;
        
        factsInCategory.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                highlightSearchTerm(item, searchTerm);
                categoryHasResults = true;
                hasResults = true;
            } else {
                item.style.display = 'none';
            }
        });
        
        // Hide category if no results
        categorySection.style.display = categoryHasResults ? 'block' : 'none';
    });
    
    // Show no results message if needed
    if (!hasResults) {
        showNoResultsMessage(searchTerm);
    } else {
        removeNoResultsMessage();
    }
}

function highlightSearchTerm(element, searchTerm) {
    const title = element.querySelector('h3');
    const description = element.querySelector('p');
    
    title.innerHTML = highlightText(title.textContent, searchTerm);
    description.innerHTML = highlightText(description.textContent, searchTerm);
}

function highlightText(text, searchTerm) {
    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function clearHighlights() {
    const highlights = document.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
        const parent = highlight.parentNode;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

function showNoResultsMessage(searchTerm) {
    removeNoResultsMessage();
    
    const noResultsHTML = `
        <div class="no-results" id="no-results-message">
            <i class="fas fa-search"></i>
            <h3>No Facts Found</h3>
            <p>No results found for "${searchTerm}". Try different keywords or browse by category above.</p>
        </div>
    `;
    
    const factsContent = document.querySelector('.facts-content .container');
    factsContent.insertAdjacentHTML('beforeend', noResultsHTML);
}

function removeNoResultsMessage() {
    const existingMessage = document.getElementById('no-results-message');
    if (existingMessage) {
        existingMessage.remove();
    }
}

/*
=================================================================
Mobile Menu Enhancement
=================================================================
*/
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', function() {
            nav.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking nav links
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

/*
=================================================================
Section Highlight Effect
=================================================================
*/
function highlightSection(section) {
    // Remove existing highlights
    const existingHighlight = document.querySelector('.section-highlighted');
    if (existingHighlight) {
        existingHighlight.classList.remove('section-highlighted');
    }
    
    // Add highlight to new section
    section.classList.add('section-highlighted');
    
    // Remove highlight after animation
    setTimeout(() => {
        section.classList.remove('section-highlighted');
    }, 2000);
}

/*
=================================================================
Utility Functions
=================================================================
*/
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

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\\]\\]/g, '\\\\$&');
}

/*
=================================================================
Scroll Progress Indicator
=================================================================
*/
function setupScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-fill"></div>';
    document.body.appendChild(progressBar);
    
    const progressFill = progressBar.querySelector('.scroll-progress-fill');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressFill.style.width = scrollPercent + '%';
    });
}

/*
=================================================================
Keyboard Navigation
=================================================================
*/
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Press 'S' to focus search
        if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.metaKey) {
            const searchInput = document.querySelector('.facts-search-input');
            if (searchInput && document.activeElement !== searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        }
        
        // Press 'Escape' to clear search
        if (e.key === 'Escape') {
            const searchInput = document.querySelector('.facts-search-input');
            if (searchInput && searchInput.value) {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.blur();
            }
        }
        
        // Press 'Home' to go to top
        if (e.key === 'Home' && e.ctrlKey) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

/*
=================================================================
Print Functionality
=================================================================
*/
function setupPrintFunctionality() {
    // Add print styles dynamically if needed
    const printButton = document.createElement('button');
    printButton.className = 'print-button';
    printButton.innerHTML = '<i class="fas fa-print"></i>';
    printButton.title = 'Print Facts';
    printButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 2rem;
        background: linear-gradient(135deg, #00ffff, #0066cc);
        color: #000000;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        box-shadow: 0 10px 30px rgba(0, 255, 255, 0.3);
        transition: all 0.3s ease;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);
}

/*
=================================================================
Reading Progress and Statistics
=================================================================
*/
function setupReadingStats() {
    const factItems = document.querySelectorAll('.fact-item');
    const readFacts = new Set();
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                const factId = Array.from(factItems).indexOf(entry.target);
                readFacts.add(factId);
                
                // Update reading progress
                updateReadingProgress(readFacts.size, factItems.length);
            }
        });
    }, { threshold: 0.5 });
    
    factItems.forEach(item => observer.observe(item));
}

function updateReadingProgress(read, total) {
    const percentage = Math.round((read / total) * 100);
    
    // You could display this in a progress indicator
    console.log(`Reading progress: ${read}/${total} facts (${percentage}%)`);
}

/*
=================================================================
Add CSS for Section Highlighting
=================================================================
*/
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .section-highlighted {
            animation: sectionHighlight 2s ease-out;
        }
        
        @keyframes sectionHighlight {
            0% {
                background: rgba(0, 255, 255, 0.1);
                transform: scale(1);
            }
            50% {
                background: rgba(0, 255, 255, 0.05);
                transform: scale(1.01);
            }
            100% {
                background: transparent;
                transform: scale(1);
            }
        }
        
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(0, 255, 255, 0.1);
            z-index: 1001;
        }
        
        .scroll-progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #00ffff, #0066cc);
            width: 0%;
            transition: width 0.1s ease;
        }
        
        @media (max-width: 768px) {
            .print-button {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    addDynamicStyles();
    setupScrollProgress();
    setupKeyboardNavigation();
    setupPrintFunctionality();
    setupReadingStats();
});

// Console message for users
console.log(`
╔══════════════════════════════════════╗
║         Facts Page Loaded!           ║
║                                      ║
║  🔍 Press 'S' to search facts        ║
║  ⚡ Press 'Esc' to clear search      ║
║  🏠 Press 'Ctrl+Home' for top        ║
║  🖨️ Print button in bottom left     ║
╚══════════════════════════════════════╝
`);

console.log('Facts page fully interactive! 🧠✨');