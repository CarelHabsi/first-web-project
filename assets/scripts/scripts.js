// ===================================
// KAFKA WIKI - JAVASCRIPT FUNCTIONALITY
// ===================================

// DOM Element Selectors
const body = document.body;

// ===================================
// 1. DARK MODE TOGGLE
// ===================================

// Initialize theme on page load
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        updateThemeIcon(true);
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        updateThemeIcon(false);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
            updateThemeIcon(true);
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            updateThemeIcon(false);
        }
    }
}

// Toggle dark mode
function toggleTheme() {
    const isDarkMode = body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        // Switch to light mode
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        updateThemeIcon(false);
        localStorage.setItem('theme', 'light');
    } else {
        // Switch to dark mode
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        updateThemeIcon(true);
        localStorage.setItem('theme', 'dark');
    }
}

// Update theme icon and button visual
function updateThemeIcon(isDarkMode) {
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        const lightIcon = themeToggleBtn.querySelector('.light-icon');
        const darkIcon = themeToggleBtn.querySelector('.dark-icon');
        
        if (lightIcon && darkIcon) {
            if (isDarkMode) {
                lightIcon.style.display = 'none';
                darkIcon.style.display = 'block';
            } else {
                lightIcon.style.display = 'block';
                darkIcon.style.display = 'none';
            }
        }
    }
}

// Theme toggle event listener
function setupThemeToggle() {
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
            updateThemeIcon(true);
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            updateThemeIcon(false);
        }
    }
});

// ===================================
// 1.5 BURGER MENU (MOBILE NAVIGATION)
// ===================================

function setupBurgerMenu() {
    const burgerBtn = document.getElementById('burgerMenu');
    const navList = document.querySelector('.nav-list');
    
    if (burgerBtn && navList) {
        // Toggle burger menu
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navList.classList.toggle('active');
        });
        
        // Close menu when nav link is clicked
        const navLinks = navList.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navList.classList.remove('active');
            });
        });
    }
}

// ===================================
// 2. DYNAMIC YEAR IN FOOTER
// ===================================

function setCurrentYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = currentYear;
    }
}

// ===================================
// 3. DYNAMIC COLLABORATION EVENT TEXT
// ===================================

function setCollaborationEventText() {
    const collabDateElement = document.getElementById('collab-date');
    if (collabDateElement) {
        const eventDate = new Date(2026, 1, 26); // February 26, 2026 (0-indexed month)
        const currentDate = new Date();
        
        // Set to start of day for accurate comparison
        currentDate.setHours(0, 0, 0, 0);
        eventDate.setHours(0, 0, 0, 0);
        
        let eventText;
        if (currentDate >= eventDate) {
            eventText = 'Event telah berlangsung pada 26 Februari 2026.';
        } else {
            eventText = 'Event akan berlangsung pada 26 Februari 2026.';
        }
        
        collabDateElement.textContent = eventText;
    }
}

// ===================================
// 4. SMOOTH SCROLL ENHANCEMENT
// ===================================

function enhanceSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Only prevent default for internal anchor links, not for external links
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ===================================
// 5. ACTIVE NAVIGATION LINK INDICATOR
// ===================================

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        navLinks.forEach(link => {
            const sectionId = link.getAttribute('href').substring(1);
            const section = document.getElementById(sectionId);
            
            if (section) {
                const sectionTop = section.offsetTop - 150;
                if (window.scrollY >= sectionTop) {
                    current = sectionId;
                }
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Optional: Add active link styling to nav-link in CSS
// You can customize this by adding to your CSS:
// .nav-link.active { background: rgba(0, 0, 0, 0.2); font-weight: bold; }

// ===================================
// 6. ACCESSIBILITY: SKIP TO MAIN
// ===================================

function addSkipLink() {
    // Check if skip link already exists
    if (!document.querySelector('.skip-to-main')) {
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.className = 'skip-to-main';
        skipLink.textContent = 'Skip to main content';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 0;
            background: #000;
            color: white;
            padding: 8px;
            z-index: 1000;
            text-decoration: none;
        `;
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '0';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
}

// ===================================
// 7. INITIALIZATION ON DOM READY
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functions
    initializeTheme();
    setupThemeToggle();
    setupBurgerMenu();
    setCurrentYear();
    setCollaborationEventText();
    enhanceSmoothScroll();
    updateActiveNavLink();
    addSkipLink();
    
    console.log('✨ Kafka Wiki initialized successfully!');
});

// Handle dynamic theme change notification
if ('serviceWorker' in navigator) {
    // Ready for future PWA enhancements
}
