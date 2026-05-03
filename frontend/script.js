// script.js
const API_BASE_URL = '';

// Global Cart Management
let cart = JSON.parse(localStorage.getItem('aurelia_cart')) || [];

function saveCart() {
    localStorage.setItem('aurelia_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    openCartDrawer();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalEl = document.getElementById('cart-total-amount');
    
    if (cartItemsContainer && cartTotalEl) {
        cartItemsContainer.innerHTML = '';
        let totalAmount = 0;
        
        cart.forEach(item => {
            totalAmount += item.price * item.quantity;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.image_url}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:#999;font-size:0.8rem;cursor:pointer;margin-top:0.5rem">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });
        
        cartTotalEl.textContent = `$${totalAmount.toFixed(2)}`;
    }
}

// Cart Drawer Logic
function openCartDrawer() {
    document.querySelector('.cart-drawer').classList.add('open');
    document.querySelector('.overlay').classList.add('visible');
}

function closeCartDrawer() {
    document.querySelector('.cart-drawer').classList.remove('open');
    document.querySelector('.overlay').classList.remove('visible');
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Fade-in Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function initFadeInElements() {
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Chat UI Logic
function toggleChat() {
    document.getElementById('chat-window').classList.toggle('open');
}

async function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const msgText = input.value.trim();
    if (!msgText) return;

    appendChatMessage(msgText, 'user');
    input.value = '';

    try {
        const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: msgText })
        });
        const data = await response.json();
        appendChatMessage(data.response, 'bot');
    } catch (error) {
        appendChatMessage("Pardon me, the concierge service is currently unavailable.", 'bot');
    }
}

function appendChatMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const msgEl = document.createElement('div');
    msgEl.className = `msg ${sender}`;
    msgEl.textContent = text;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Contact Form Submission
async function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    try {
        const response = await fetch(`${API_BASE_URL}/contact-submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        const data = await response.json();
        alert(data.message);
        e.target.reset();
    } catch (error) {
        alert("An error occurred. Please try again later.");
    }
}

// Initialization on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Setup Cart Events
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) cartIcon.addEventListener('click', openCartDrawer);
    
    const closeCartBtn = document.querySelector('.close-cart');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    
    const overlay = document.querySelector('.overlay');
    if (overlay) overlay.addEventListener('click', closeCartDrawer);

    // Initial cart render
    updateCartUI();

    // Init animations
    initFadeInElements();
});
