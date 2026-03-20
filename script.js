// ================================
// PRODUCT FILTERING FUNCTIONALITY
// ================================

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const productsGrid = document.getElementById('productsGrid');
    const floatingCta = document.getElementById('floatingCta');

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filter products
            let visibleCount = 0;
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    // Trigger reflow to restart animation
                    void card.offsetWidth;
                    card.style.animation = 'slideUp 0.5s ease forwards';
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            // Show message if no products found
            if (visibleCount === 0) {
                showNoProductsMessage();
            } else {
                removeNoProductsMessage();
            }

            // Scroll to products
            setTimeout(() => {
                productsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        });
    });

    // Smooth scroll for floating CTA
    if (floatingCta) {
        floatingCta.addEventListener('click', () => {
            productsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // ================================
    // BUTTON CLICK ANIMATIONS
    // ================================
    const buyButtons = document.querySelectorAll('.buy-button');
    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Add ripple effect
            addRippleEffect(e, button);
        });

        // Add hover tracking
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.02)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });

    // ================================
    // FLOATING CTA VISIBILITY
    // ================================
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const headerHeight = document.querySelector('.header').offsetHeight;

        if (scrollTop > headerHeight + 200) {
            floatingCta.style.opacity = '1';
            floatingCta.style.pointerEvents = 'auto';
        } else {
            floatingCta.style.opacity = '0.7';
            floatingCta.style.pointerEvents = 'auto';
        }
    });

    // ================================
    // LAZY LOAD PRODUCT IMAGES (Optional)
    // ================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Image already loaded, this is just for animation
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('.product-image img').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ================================
// PRODUCT CARD INTERACTION
// ================================
productCards.forEach(card => {
    // Hanya tombol "Beli Sekarang" yang bisa di-click untuk redirect
    // Gambar & card tidak akan auto-redirect

    // Cursor effect
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Optional: Add subtle light reflection on hover
        card.style.setProperty('--x', x + 'px');
        card.style.setProperty('--y', y + 'px');
    });
});
    // ================================
    // TRACK CLICKS FOR ANALYTICS (Optional)
    // ================================
    const trackProductClick = (productName, link) => {
        // This can be connected to your analytics service
        console.log(`Product clicked: ${productName}`);
        console.log(`Affiliate link: ${link}`);
        
        // Uncomment below to track with Google Analytics or similar
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', 'product_click', {
        //         'product_name': productName,
        //         'link': link
        //     });
        // }
    };

    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.closest('.product-card').querySelector('.product-name').textContent;
            const link = button.href;
            trackProductClick(productName, link);
        });
    });

    // ================================
    // MOBILE OPTIMIZATION
    // ================================
    const isMobile = () => {
        return window.innerWidth <= 768;
    };

    // Disable hover effects on mobile
    if (isMobile()) {
        document.body.classList.add('mobile');
    }

    window.addEventListener('resize', () => {
        if (isMobile()) {
            document.body.classList.add('mobile');
        } else {
            document.body.classList.remove('mobile');
        }
    });

    // ================================
    // PERFORMANCE OPTIMIZATION
    // ================================
    // Throttle scroll events
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Update scroll-dependent elements here if needed
                ticking = false;
            });
            ticking = true;
        }
    });
});

// ================================
// UTILITY FUNCTIONS
// ================================

// Ripple effect on button click
function addRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    // Remove ripple after animation
    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
}

// Show no products message
function showNoProductsMessage() {
    const productsGrid = document.getElementById('productsGrid');
    
    // Check if message already exists
    if (document.querySelector('.no-products')) {
        return;
    }

    const noProductsDiv = document.createElement('div');
    noProductsDiv.className = 'no-products';
    noProductsDiv.innerHTML = `
        <p>😢 Produk tidak ditemukan</p>
        <small>Coba filter kategori lain</small>
    `;
    productsGrid.appendChild(noProductsDiv);
}

// Remove no products message
function removeNoProductsMessage() {
    const noProductsDiv = document.querySelector('.no-products');
    if (noProductsDiv) {
        noProductsDiv.remove();
    }
}

// ================================
// ENHANCED USER INTERACTIONS
// ================================

// Add page visibility detection (pause animations when tab is not visible)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Reduce animations when tab is not visible (performance optimization)
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// ================================
// ACCESSIBILITY IMPROVEMENTS
// ================================

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals (if added in future)
        console.log('Escape pressed');
    }
});

// Focus visible for better accessibility
document.querySelectorAll('button, a').forEach(element => {
    element.addEventListener('focus', () => {
        element.classList.add('focus-visible');
    });

    element.addEventListener('blur', () => {
        element.classList.remove('focus-visible');
    });
});

// ================================
// DYNAMIC PRODUCT LOADING (Optional)
// ================================

// Uncomment below if you want to load products dynamically from an API
/*
async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = (index * 0.05) + 's';
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    const badge = product.badge ? `<div class="product-badge ${product.badgeClass}">${product.badge}</div>` : '';
    
    card.innerHTML = `
        ${badge}
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-meta">
                <div class="product-rating">${product.rating}</div>
                <div class="product-price">${product.price}</div>
            </div>
            <a href="${product.link}" target="_blank" class="buy-button">Beli Sekarang</a>
        </div>
    `;
    
    return card;
}

// Call this on page load if using API
// loadProducts();
*/

// ================================
// SOCIAL SHARING (Optional)
// ================================

function shareProduct(productName, productLink) {
    const shareText = `Lihat produk terbaru: ${productName}`;
    
    // WhatsApp share
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + productLink)}`;
    
    // Twitter share
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(productLink)}`;
    
    // Uncomment below to use
    // window.open(whatsappUrl, '_blank');
}

// ================================
// PERFORMANCE MONITORING
// ================================

// Check page load performance
window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const pageLoadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    }
});

// ================================
// LOCAL STORAGE FOR RECENTLY VIEWED
// ================================

function saveRecentlyViewed(productName) {
    let recently = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    recently = [productName, ...recently.filter(item => item !== productName)].slice(0, 5);
    localStorage.setItem('recentlyViewed', JSON.stringify(recently));
}

// Track product clicks
document.querySelectorAll('.buy-button').forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.closest('.product-card').querySelector('.product-name').textContent;
        saveRecentlyViewed(productName);
    });
});