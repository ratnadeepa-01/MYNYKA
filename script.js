const products = [
    {
        id: 1,
        name: "Hydrating Face Serum",
        price: 899,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
        description: "A lightweight, fast-absorbing serum that deeply hydrates and nourishes your skin for a radiant glow.",
        category: "Skincare"
    },
    {
        id: 2,
        name: "Matte Lipstick - Ruby Red",
        price: 599,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
        description: "Long-lasting matte lipstick with rich, vibrant color that stays put all day.",
        category: "Makeup"
    },
    {
        id: 3,
        name: "Volumizing Mascara",
        price: 749,
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&h=400&fit=crop",
        description: "Creates dramatic volume and length for stunning, eye-catching lashes.",
        category: "Makeup"
    },
    {
        id: 4,
        name: "Vitamin C Face Cream",
        price: 1299,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400&h=400&fit=crop",
        description: "Brightening face cream enriched with Vitamin C for a luminous, even-toned complexion.",
        category: "Skincare"
    },
    {
        id: 5,
        name: "Nude Eyeshadow Palette",
        price: 1499,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
        description: "12 versatile nude shades perfect for creating everyday to glamorous eye looks.",
        category: "Makeup"
    },
    {
        id: 6,
        name: "Cleansing Face Wash",
        price: 449,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop",
        description: "Gentle yet effective cleanser that removes impurities while maintaining skin's natural moisture.",
        category: "Skincare"
    },
    {
        id: 7,
        name: "Liquid Eyeliner - Black",
        price: 399,
        image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400&h=400&fit=crop",
        description: "Precision tip eyeliner for creating perfect wings and bold lines that last.",
        category: "Makeup"
    },
    {
        id: 8,
        name: "Nourishing Night Cream",
        price: 1599,
        image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=400&h=400&fit=crop",
        description: "Rich night cream that works while you sleep to repair and rejuvenate your skin.",
        category: "Skincare"
    }
];

// ============================================
// CART MANAGEMENT FUNCTIONS
// ============================================

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('nykaa-cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('nykaa-cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in navbar
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);
    showToast(`${product.name} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            renderCart();
        }
    }
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ============================================
// DISPLAY FUNCTIONS
// ============================================

// Render products on home page
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">₹${product.price}</span>
                    <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        🛒 Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredProducts);
}

// Go to product detail page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Render product detail page
function renderProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    const productDetail = document.getElementById('productDetail');
    if (!productDetail || !product) {
        if (productDetail) {
            productDetail.innerHTML = '<div style="text-align: center; padding: 100px 20px;"><h2>Product not found</h2><a href="index.html" class="btn-primary">Back to Home</a></div>';
        }
        return;
    }

    productDetail.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        </div>
        <div class="product-detail-info">
            <div class="product-detail-category">${product.category}</div>
            <h1 class="product-detail-title">${product.name}</h1>
            <div class="product-detail-price">₹${product.price}</div>
            <p class="product-detail-description">${product.description}</p>
            
            <button class="btn-primary" onclick="addToCart(${product.id})">
                🛒 Add to Cart
            </button>

            <div class="product-details-section">
                <h3>Product Details</h3>
                <ul>
                    <li>Premium quality ingredients</li>
                    <li>Dermatologically tested</li>
                    <li>Suitable for all skin types</li>
                    <li>Cruelty-free & vegan</li>
                </ul>
            </div>
            
            <div class="product-details-section">
                <h3>Shipping & Returns</h3>
                <p style="color: var(--text-gray);">Free shipping on orders above ₹499. Easy returns within 30 days.</p>
            </div>
        </div>
    `;
}

// Render cart page
function renderCart() {
    const cart = getCart();
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');

    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'grid';

    if (cartItems) {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-header">
                        <div>
                            <h3 class="cart-item-name">${item.name}</h3>
                            <p class="cart-item-category">${item.category}</p>
                        </div>
                        <button class="btn-remove" onclick="removeFromCart(${item.id})">🗑️</button>
                    </div>
                    <div class="cart-item-footer">
                        <div class="quantity-controls">
                            <button class="btn-quantity" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span style="font-weight: 600; min-width: 30px; text-align: center;">${item.quantity}</span>
                            <button class="btn-quantity" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">₹${item.price * item.quantity}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update totals
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${total}`;
    if (totalEl) totalEl.textContent = `₹${total}`;
}

// Scroll to products section
function scrollToProducts() {
    const productsSection = document.getElementById('productsSection');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count on all pages
    updateCartCount();

    // Check which page we're on and render accordingly
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'index.html' || currentPage === '') {
        renderProducts();
    } else if (currentPage === 'product.html') {
        renderProductDetail();
    } else if (currentPage === 'cart.html') {
        renderCart();
    }
});