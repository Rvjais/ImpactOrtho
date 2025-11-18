// ImpactOrtho Location Page - Interactive Features

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Current time and office status
function updateOfficeStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour * 60 + minute; // Convert to minutes

    let isOpen = false;

    // Check if office is open (Mon-Thu: 8am-5pm, Fri: 8am-3pm, Sat-Sun: Closed)
    if (day >= 1 && day <= 4) { // Monday to Thursday
        isOpen = currentTime >= 480 && currentTime < 1020; // 8:00 AM to 5:00 PM
    } else if (day === 5) { // Friday
        isOpen = currentTime >= 480 && currentTime < 900; // 8:00 AM to 3:00 PM
    }

    // Add status indicator to hours card
    const hoursCard = document.querySelector('#hours');
    if (hoursCard && !document.querySelector('.office-status')) {
        const statusDiv = document.createElement('div');
        statusDiv.className = 'office-status';
        statusDiv.style.cssText = `
            margin-top: 1rem;
            padding: 0.75rem;
            border-radius: 8px;
            font-weight: 600;
            text-align: center;
        `;

        if (isOpen) {
            statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> We\'re Open Now!';
            statusDiv.style.backgroundColor = '#d4edda';
            statusDiv.style.color = '#155724';
        } else {
            statusDiv.innerHTML = '<i class="fas fa-times-circle"></i> Currently Closed';
            statusDiv.style.backgroundColor = '#f8d7da';
            statusDiv.style.color = '#721c24';
        }

        hoursCard.querySelector('.hours-list').after(statusDiv);
    }
}

// Highlight current day in hours list
function highlightCurrentDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];

    document.querySelectorAll('.hours-row').forEach(row => {
        const dayText = row.querySelector('span:first-child').textContent;
        if (dayText === today) {
            row.style.backgroundColor = '#e3f2fd';
            row.style.fontWeight = '700';
            row.style.borderRadius = '4px';
            row.style.padding = '0.75rem 0.5rem';
        }
    });
}

// Add animation on scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe cards
    document.querySelectorAll('.info-card, .direction-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Emergency phone click tracking (for analytics)
function trackPhoneClicks() {
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone number clicked:', this.href);
            // You can add analytics tracking here
        });
    });
}

// Email click tracking
function trackEmailClicks() {
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Email link clicked:', this.href);
            // You can add analytics tracking here
        });
    });
}

// Get directions click tracking
function trackDirectionClicks() {
    document.querySelectorAll('a[href*="maps.google.com"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Directions requested');
            // You can add analytics tracking here
        });
    });
}

// Mobile menu toggle (if needed in future)
function initMobileMenu() {
    const nav = document.querySelector('.nav');

    // Add mobile menu button if screen is small
    if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-toggle';
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        menuButton.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--primary-color);
            cursor: pointer;
        `;

        // Only show on mobile
        if (window.innerWidth <= 768) {
            menuButton.style.display = 'block';
        }

        document.querySelector('.header .container').appendChild(menuButton);

        menuButton.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
        });
    }
}

// Initialize map interaction
function initMap() {
    const mapIframe = document.querySelector('.map-container iframe');

    if (mapIframe) {
        // Prevent scroll zoom on mobile
        mapIframe.addEventListener('touchstart', function() {
            this.style.pointerEvents = 'auto';
        });

        mapIframe.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.pointerEvents = 'none';
            }, 2000);
        });
    }
}

// Add loading state for CTA buttons
function initCTAButtons() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Print page function
function initPrintButton() {
    // You can add a print button if needed
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> Print Location Info';
    printBtn.className = 'btn btn-secondary';
    printBtn.style.position = 'fixed';
    printBtn.style.bottom = '20px';
    printBtn.style.right = '20px';
    printBtn.style.display = 'none'; // Hidden by default

    printBtn.addEventListener('click', () => {
        window.print();
    });

    // Uncomment to add print button
    // document.body.appendChild(printBtn);
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 999;
    `;

    document.body.appendChild(backToTopBtn);

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    backToTopBtn.addEventListener('mouseenter', () => {
        backToTopBtn.style.transform = 'translateY(-5px)';
    });

    backToTopBtn.addEventListener('mouseleave', () => {
        backToTopBtn.style.transform = 'translateY(0)';
    });
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateOfficeStatus();
    highlightCurrentDay();
    animateOnScroll();
    trackPhoneClicks();
    trackEmailClicks();
    trackDirectionClicks();
    initMap();
    initCTAButtons();
    initBackToTop();

    console.log('ImpactOrtho Location Page loaded successfully!');
});

// Update office status every minute
setInterval(updateOfficeStatus, 60000);

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        initMobileMenu();
    }, 250);
});
