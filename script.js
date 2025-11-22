// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initAnimatedCounters();
    initDashboardSimulation();
    initScrollAnimations();
    initSmoothScrolling();
    initShipmentTracking();
});

// Fallback: Ensure elements are visible even if JavaScript fails
window.addEventListener('load', function() {
    // If elements are still hidden after page load, make them visible
    setTimeout(() => {
        const hiddenElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        hiddenElements.forEach(el => {
            if (el.style.opacity === '0' || getComputedStyle(el).opacity === '0') {
                el.style.opacity = '1';
                el.style.transform = 'none';
            }
        });
    }, 1000);
});

// Animated Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.metric-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number based on target value
            if (target >= 1000) {
                counter.textContent = (current / 1000).toFixed(1) + 'M';
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
    };
    
    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Dashboard Simulation
function initDashboardSimulation() {
    const activeShipmentsEl = document.getElementById('activeShipments');
    const onTimeRateEl = document.getElementById('onTimeRate');
    
    if (!activeShipmentsEl || !onTimeRateEl) return;
    
    // Simulate real-time updates
    setInterval(() => {
        // Update active shipments (random variation)
        const currentShipments = parseInt(activeShipmentsEl.textContent.replace(',', ''));
        const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newShipments = Math.max(1000, currentShipments + variation);
        activeShipmentsEl.textContent = newShipments.toLocaleString();
        
        // Update on-time rate (small variations)
        const currentRate = parseFloat(onTimeRateEl.textContent);
        const rateVariation = (Math.random() - 0.5) * 0.2; // -0.1 to +0.1
        const newRate = Math.max(90, Math.min(99, currentRate + rateVariation));
        onTimeRateEl.textContent = newRate.toFixed(1) + '%';
    }, 3000);
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    // First, add animate class to prepare for animation
    animatedElements.forEach(el => {
        el.classList.add('animate');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Smooth Scrolling for Navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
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
            }
        });
    });
}

// Shipment Tracking Simulation
function initShipmentTracking() {
    const shipmentDots = document.querySelectorAll('.shipment-dot');
    
    shipmentDots.forEach((dot, index) => {
        // Add click event for shipment details
        dot.addEventListener('click', function() {
            showShipmentDetails(this.getAttribute('data-shipment'));
        });
        
        // Add hover effects
        dot.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5)';
            this.style.zIndex = '10';
        });
        
        dot.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
        
        // Random movement simulation
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                const currentTop = parseInt(this.style.top);
                const currentLeft = parseInt(this.style.left);
                
                const newTop = Math.max(10, Math.min(90, currentTop + (Math.random() - 0.5) * 20));
                const newLeft = Math.max(10, Math.min(90, currentLeft + (Math.random() - 0.5) * 20));
                
                this.style.top = newTop + '%';
                this.style.left = newLeft + '%';
            }
        }, 5000 + (index * 1000)); // Staggered timing
    });
}

// Show Shipment Details Modal
function showShipmentDetails(shipmentId) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('shipmentModal');
    if (!modal) {
        modal = createShipmentModal();
        document.body.appendChild(modal);
    }
    
    // Update modal content with shipment data
    const shipmentData = getShipmentData(shipmentId);
    updateShipmentModal(modal, shipmentData);
    
    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// Create Shipment Details Modal
function createShipmentModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'shipmentModal';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Shipment Details</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="shipment-info">
                        <div class="row">
                            <div class="col-md-6">
                                <h6>Shipment ID</h6>
                                <p id="shipmentId">-</p>
                            </div>
                            <div class="col-md-6">
                                <h6>Status</h6>
                                <p id="shipmentStatus">-</p>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-6">
                                <h6>Origin</h6>
                                <p id="shipmentOrigin">-</p>
                            </div>
                            <div class="col-md-6">
                                <h6>Destination</h6>
                                <p id="shipmentDestination">-</p>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-6">
                                <h6>ETA</h6>
                                <p id="shipmentETA">-</p>
                            </div>
                            <div class="col-md-6">
                                <h6>Progress</h6>
                                <div class="progress">
                                    <div class="progress-bar" role="progressbar" style="width: 0%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary">Track Full Journey</button>
                </div>
            </div>
        </div>
    `;
    return modal;
}

// Get Shipment Data
function getShipmentData(shipmentId) {
    const shipments = {
        'SH-001': {
            id: 'SH-001',
            status: 'In Transit',
            origin: 'Shanghai, China',
            destination: 'Los Angeles, USA',
            eta: '2025-01-15 14:30',
            progress: 65
        },
        'SH-002': {
            id: 'SH-002',
            status: 'Customs Clearance',
            origin: 'Hamburg, Germany',
            destination: 'New York, USA',
            eta: '2025-01-12 09:15',
            progress: 85
        },
        'SH-003': {
            id: 'SH-003',
            status: 'At Port',
            origin: 'Singapore',
            destination: 'Miami, USA',
            eta: '2025-01-18 16:45',
            progress: 30
        },
        'SH-004': {
            id: 'SH-004',
            status: 'Delivered',
            origin: 'Tokyo, Japan',
            destination: 'Seattle, USA',
            eta: 'Delivered',
            progress: 100
        }
    };
    
    return shipments[shipmentId] || {
        id: shipmentId,
        status: 'Unknown',
        origin: 'Unknown',
        destination: 'Unknown',
        eta: 'Unknown',
        progress: 0
    };
}

// Update Shipment Modal
function updateShipmentModal(modal, data) {
    modal.querySelector('#shipmentId').textContent = data.id;
    modal.querySelector('#shipmentStatus').textContent = data.status;
    modal.querySelector('#shipmentOrigin').textContent = data.origin;
    modal.querySelector('#shipmentDestination').textContent = data.destination;
    modal.querySelector('#shipmentETA').textContent = data.eta;
    
    const progressBar = modal.querySelector('.progress-bar');
    progressBar.style.width = data.progress + '%';
    progressBar.textContent = data.progress + '%';
    
    // Update status color
    const statusEl = modal.querySelector('#shipmentStatus');
    statusEl.className = '';
    if (data.status === 'Delivered') {
        statusEl.classList.add('text-success', 'fw-bold');
    } else if (data.status === 'In Transit') {
        statusEl.classList.add('text-primary', 'fw-bold');
    } else if (data.status === 'Customs Clearance') {
        statusEl.classList.add('text-warning', 'fw-bold');
    } else {
        statusEl.classList.add('text-secondary', 'fw-bold');
    }
}

// Demo Modal Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const demoModal = document.getElementById('demoModal');
    if (demoModal) {
        const form = demoModal.querySelector('form');
        const submitBtn = demoModal.querySelector('.btn-primary');
        
        if (form && submitBtn) {
            submitBtn.addEventListener('click', function() {
                // Basic form validation
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        field.classList.add('is-invalid');
                        isValid = false;
                    } else {
                        field.classList.remove('is-invalid');
                    }
                });
                
                if (isValid) {
                    // Simulate form submission
                    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert('Thank you for your interest! We\'ll contact you within 24 hours to schedule your demo.');
                        bootstrap.Modal.getInstance(demoModal).hide();
                        form.reset();
                        submitBtn.innerHTML = 'Request Demo';
                        submitBtn.disabled = false;
                    }, 2000);
                }
            });
        }
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 25, 48, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--navy)';
        header.style.backdropFilter = 'none';
    }
});

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in class to capability cards
    const capabilityCards = document.querySelectorAll('.capability-card');
    capabilityCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = (index * 0.1) + 's';
    });
    
    // Add slide-in classes to hero content
    const heroLeft = document.querySelector('.hero .col-lg-6:first-child');
    const heroRight = document.querySelector('.hero .col-lg-6:last-child');
    
    if (heroLeft) heroLeft.classList.add('slide-in-left');
    if (heroRight) heroRight.classList.add('slide-in-right');
    
    // Add fade-in class to metric items
    const metricItems = document.querySelectorAll('.metric-item');
    metricItems.forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.animationDelay = (index * 0.2) + 's';
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // ~60fps
