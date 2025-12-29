// ===================================
// THEME TOGGLE
// ===================================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light
const currentTheme = localStorage.getItem('theme') || 'light';
body.classList.add(currentTheme + '-theme');

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .slide-up, .zoom-in'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.2)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// CHARTS - Revenue Projections
// ===================================

// Conservative Scenario Chart
const revenueCtx = document.getElementById('revenueChart');
if (revenueCtx) {
    const revenueChart = new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Month 3', 'Month 4', 'Month 5', 'Month 6', 'Month 7', 'Month 8', 'Month 9', 'Month 10', 'Month 11', 'Month 12'],
            datasets: [{
                label: 'Monthly Revenue',
                data: [4491, 10479, 17964, 23952, 31437, 38922, 47904, 58383, 68862, 80838],
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }, {
                label: 'Cumulative Revenue',
                data: [4491, 14970, 32934, 56886, 88323, 127245, 175149, 233532, 302394, 383232],
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: 'rgba(16, 185, 129, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += '$' + context.parsed.y.toLocaleString();
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        },
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });

    // Update chart colors based on theme
    const updateChartTheme = () => {
        const isDark = body.classList.contains('dark-theme');
        const textColor = isDark ? '#cbd5e0' : '#4a5568';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

        revenueChart.options.scales.y.ticks.color = textColor;
        revenueChart.options.scales.x.ticks.color = textColor;
        revenueChart.options.scales.y.grid.color = gridColor;
        revenueChart.options.plugins.legend.labels.color = textColor;
        revenueChart.update();
    };

    // Listen for theme changes
    themeToggle.addEventListener('click', () => {
        setTimeout(updateChartTheme, 100);
    });

    // Initial theme update
    updateChartTheme();
}

// Aggressive Scenario Chart
const aggressiveCtx = document.getElementById('aggressiveChart');
if (aggressiveCtx) {
    const aggressiveChart = new Chart(aggressiveCtx, {
        type: 'bar',
        data: {
            labels: ['Month 3', 'Month 4', 'Month 5', 'Month 6', 'Month 7', 'Month 8', 'Month 9', 'Month 10', 'Month 11', 'Month 12'],
            datasets: [{
                label: 'Monthly Revenue',
                data: [7936, 18518, 31746, 42328, 55556, 68784, 84704, 103150, 121728, 142868],
                backgroundColor: function(context) {
                    const chart = context.chart;
                    const {ctx, chartArea} = chart;
                    if (!chartArea) return null;
                    
                    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
                    gradient.addColorStop(0, 'rgba(255, 107, 107, 0.7)');
                    gradient.addColorStop(1, 'rgba(255, 107, 107, 1)');
                    return gradient;
                },
                borderColor: 'rgba(255, 107, 107, 1)',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return 'Revenue: $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        },
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Update chart colors based on theme
    const updateAggressiveChartTheme = () => {
        const isDark = body.classList.contains('dark-theme');
        const textColor = isDark ? '#cbd5e0' : '#4a5568';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

        aggressiveChart.options.scales.y.ticks.color = textColor;
        aggressiveChart.options.scales.x.ticks.color = textColor;
        aggressiveChart.options.scales.y.grid.color = gridColor;
        aggressiveChart.options.plugins.legend.labels.color = textColor;
        aggressiveChart.update();
    };

    // Listen for theme changes
    themeToggle.addEventListener('click', () => {
        setTimeout(updateAggressiveChartTheme, 100);
    });

    // Initial theme update
    updateAggressiveChartTheme();
}

// ===================================
// COUNTER ANIMATION
// ===================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with commas
        if (element.textContent.includes('$')) {
            element.textContent = '$' + Math.floor(current).toLocaleString();
        } else if (element.textContent.includes('%')) {
            element.textContent = Math.floor(current) + '%';
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const text = entry.target.textContent;
            const number = parseInt(text.replace(/[^0-9]/g, ''));
            
            if (!isNaN(number)) {
                entry.target.dataset.animated = 'true';
                animateCounter(entry.target, number);
            }
        }
    });
}, { threshold: 0.5 });

// Observe all stat numbers
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number, .metric-value, .cta-stat-number');
    statNumbers.forEach(stat => counterObserver.observe(stat));
});

// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===================================
// DYNAMIC GRADIENT ANIMATION
// ===================================

let gradientAngle = 135;
setInterval(() => {
    gradientAngle = (gradientAngle + 1) % 360;
    
    const heroBackground = document.querySelector('.hero-background');
    const ctaSection = document.querySelector('.cta-section');
    
    if (body.classList.contains('light-theme')) {
        if (heroBackground) {
            heroBackground.style.background = `linear-gradient(${gradientAngle}deg, #667eea 0%, #764ba2 100%)`;
        }
        if (ctaSection) {
            ctaSection.style.background = `linear-gradient(${gradientAngle}deg, #667eea 0%, #764ba2 100%)`;
        }
    } else {
        if (heroBackground) {
            heroBackground.style.background = `linear-gradient(${gradientAngle}deg, #1a1a2e 0%, #16213e 100%)`;
        }
        if (ctaSection) {
            ctaSection.style.background = `linear-gradient(${gradientAngle}deg, #1a1a2e 0%, #16213e 100%)`;
        }
    }
}, 100);

// ===================================
// LOADING ANIMATION
// ===================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// MOBILE MENU TOGGLE (if needed in future)
// ===================================

const createMobileMenu = () => {
    const nav = document.querySelector('.navbar');
    const menu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768) {
        // Add mobile menu functionality here if needed
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// ===================================
// CONSOLE MESSAGE
// ===================================

console.log('%c🚀 NYC Agent Growth Lab', 'font-size: 24px; color: #667eea; font-weight: bold;');
console.log('%c💰 Ready to build your $383K empire?', 'font-size: 16px; color: #10b981;');
console.log('%cThe market is ready. The tools are available. Your move.', 'font-size: 14px; color: #4a5568;');