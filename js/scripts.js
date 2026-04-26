const products = [
    {
        id: 1,
        name: "Classic Cotton T-Shirt",
        description: "Premium organic cotton t-shirt with a comfortable fit. Perfect for everyday wear.",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Slim Fit Jeans",
        description: "Modern slim fit jeans with stretch comfort. Durable denim that looks great wash after wash.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Casual Button-Down Shirt",
        description: "Versatile button-down shirt perfect for both casual and smart casual occasions.",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3d0f?w=400&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Wool Blend Sweater",
        description: "Warm and stylish wool blend sweater. Great for layering in colder months.",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop"
    },
    {
        id: 5,
        name: " chino Pants",
        description: "Classic chino pants with a modern twist. Comfortable and stylish for any occasion.",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Leather Belt",
        description: "Genuine leather belt with classic brass buckle. A timeless accessory.",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop"
    },
    {
        id: 7,
        name: "Performance Polo",
        description: "Moisture-wicking polo shirt perfect for active days. Quick dry technology.",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d80?w=400&h=500&fit=crop"
    },
    {
        id: 8,
        name: "Denim Jacket",
        description: "Classic denim jacket with modern styling. Perfect for layering.",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop"
    },
    {
        id: 9,
        name: "Linen Blazer",
        description: "Lightweight linen blazer perfect for summer events. Breathable and elegant.",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1507679799987-c73779598cc2?w=400&h=500&fit=crop"
    },
    {
        id: 10,
        name: "Athletic Shorts",
        description: "Comfortable athletic shorts with built-in liner. Perfect for workout or lounging.",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1591195853828-11db59aafe6f?w=400&h=500&fit=crop"
    }
];

let cartItems = [];

function loadProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://picsum.photos/400/500?grayscale'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cartItems.push(product);
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = cartItems.length;
    }
}

function toggleCart() {
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'payments.html';
}

function getCartTotal() {
    return cartItems.reduce((total, item) => total + item.price, 0);
}

function getSelectedShipping() {
    const selected = document.querySelector('input[name="shipping"]:checked');
    return selected ? parseFloat(selected.value) : 0;
}

function loadOrderSummary() {
    const summary = document.getElementById('order-summary');
    if (!summary) return;
    
    const shipping = getSelectedShipping();
    const total = getCartTotal() + shipping;
    
    let itemsHtml = cartItems.map(item => `
        <div class="summary-row">
            <span>${item.name}</span>
            <span>$${item.price.toFixed(2)}</span>
        </div>
    `).join('');
    
    summary.innerHTML = `
        <h3>Order Summary</h3>
        ${itemsHtml}
        <div class="summary-row">
            <span>Subtotal</span>
            <span>$${getCartTotal().toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping</span>
            <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
}

function selectPaymentOption(element) {
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    element.closest('.payment-option').classList.add('selected');
}

function selectShippingOption(element) {
    document.querySelectorAll('.shipping-option').forEach(opt => opt.classList.remove('selected'));
    element.closest('.shipping-option').classList.add('selected');
    loadOrderSummary();
}

function processPayment(event) {
    event.preventDefault();
    
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'index.html';
        return;
    }
    
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
        alert('Please select a payment method!');
        return;
    }
    
    const selectedShipping = document.querySelector('input[name="shipping"]:checked');
    if (!selectedShipping) {
        alert('Please select a shipping method!');
        return;
    }
    
    alert('Order placed successfully! Thank you for shopping with XYZ Store.');
    cartItems = [];
    updateCartCount();
    window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    
    if (document.getElementById('order-summary')) {
        loadOrderSummary();
    }
});