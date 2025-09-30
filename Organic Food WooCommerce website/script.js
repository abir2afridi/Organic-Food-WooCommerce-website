// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                console.log('Searching for:', query);
                // Add search functionality here
                alert(`Searching for: ${query}`);
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
    
    // Category buttons functionality
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const categoryCard = this.closest('.category-card');
            const categoryTitle = categoryCard.querySelector('h3').textContent;
            console.log('Category clicked:', categoryTitle);
            // Add category navigation here
            alert(`Browsing ${categoryTitle} category`);
        });
    });
    
    // CTA button functionality
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            console.log('Shop Now clicked');
            // Add shop navigation here
            alert('Redirecting to shop...');
        });
    }
    
    // Product item clicks
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        item.addEventListener('click', function() {
            const productName = this.querySelector('h4').textContent;
            console.log('Product clicked:', productName);
            // Add product detail navigation here
            alert(`Viewing ${productName} details`);
        });
    });
    
    // Wishlist functionality
    const wishlistBtn = document.querySelector('.action-item .fa-heart').parentElement;
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            console.log('Wishlist clicked');
            // Add wishlist functionality here
            alert('Opening wishlist...');
        });
    }
    
    // Cart functionality
    const cartBtn = document.querySelector('.action-item .fa-shopping-cart').parentElement;
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            console.log('Cart clicked');
            // Add cart functionality here
            alert('Opening shopping cart...');
        });
    }
    
    // User account functionality
    const userBtn = document.querySelector('.action-item .fa-user').parentElement;
    if (userBtn) {
        userBtn.addEventListener('click', function() {
            console.log('User account clicked');
            // Add user account functionality here
            alert('Opening user account...');
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Add to cart functionality for products
    function addToCart(productName, price) {
        console.log(`Adding ${productName} to cart - Price: ${price}`);
        
        // Update cart badge
        const cartBadge = document.querySelector('.fa-shopping-cart + .badge');
        if (cartBadge) {
            let currentCount = parseInt(cartBadge.textContent) || 0;
            cartBadge.textContent = currentCount + 1;
        }
        
        // Show confirmation
        alert(`${productName} added to cart!`);
    }
    
    // Add hover effects and animations
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Header scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Image loading animation
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
        
        // Set initial styles for animation
        img.style.opacity = '0';
        img.style.transform = 'scale(0.9)';
        img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Initialize animations
    function initAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        });
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.category-card, .product-item, .hero-text, .section-header');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    initAnimations();
});

// Utility functions
function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

function generateStarRating(rating, maxRating = 5) {
    let stars = '';
    for (let i = 1; i <= maxRating; i++) {
        stars += i <= rating ? '★' : '☆';
    }
    return stars;
}

// Cart management
class ShoppingCart {
    constructor() {
        this.items = [];
        this.total = 0;
    }
    
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.updateTotal();
        this.updateCartDisplay();
    }
    
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updateTotal();
        this.updateCartDisplay();
    }
    
    updateTotal() {
        this.total = this.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
    }
    
    updateCartDisplay() {
        const cartBadge = document.querySelector('.fa-shopping-cart + .badge');
        if (cartBadge) {
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.textContent = totalItems;
        }
    }
    
    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }
}

// Initialize global cart
const cart = new ShoppingCart();

// Product data (in a real application, this would come from a backend)
const products = [
    {
        id: 1,
        name: "Variable product",
        price: 195.00,
        image: "product1.jpg",
        rating: 4,
        reviews: 117
    },
    {
        id: 2,
        name: "Delicious meat",
        price: 100.00,
        image: "product2.jpg",
        rating: 5,
        reviews: 100
    },
    {
        id: 3,
        name: "Banana",
        price: 102.00,
        image: "product3.jpg",
        rating: 4,
        reviews: 441
    },
    {
        id: 4,
        name: "Fresh Meat",
        price: 158.00,
        image: "product4.jpg",
        rating: 4,
        reviews: 451
    },
    {
        id: 5,
        name: "Carrot",
        price: 168.00,
        image: "product5.jpg",
        rating: 4,
        reviews: 451
    },
    {
        id: 6,
        name: "Grape juice",
        price: 179.00,
        image: "product6.jpg",
        rating: 4,
        reviews: 12
    }
];

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cart, products, ShoppingCart };
}