// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== CART SYSTEM ==========
let cartItems = [];
let cartCount = 0;

const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalSpan = document.getElementById('cartTotal');
const cartCountSpan = document.querySelector('.cart-count');

// Open Cart
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close Cart
function closeSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

closeCart.addEventListener('click', closeSidebar);
cartOverlay.addEventListener('click', closeSidebar);

// Add to Cart
document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price'));

        // Check if already in cart
        const existing = cartItems.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cartItems.push({ name, price, qty: 1 });
        }

        cartCount++;
        cartCountSpan.textContent = cartCount;

        // Button feedback
        btn.textContent = 'Added!';
        btn.style.background = '#4caf50';
        setTimeout(() => {
            btn.textContent = 'Add to Cart';
            btn.style.background = '#9b7653';
        }, 1500);

        renderCart();

        // Open cart sidebar
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Render Cart Items
function renderCart() {
    if (cartItems.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotalSpan.textContent = 'Rs. 0';
        return;
    }

    let total = 0;
    cartItemsDiv.innerHTML = '';

    cartItems.forEach((item, index) => {
        total += item.price * item.qty;

        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <div>
                <p class="cart-item-name">${item.name}</p>
                <p style="font-size:11px; color:#9e9e9e; margin-top:3px;">
                    Rs. ${item.price.toLocaleString()} x ${item.qty}
                </p>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
                <div style="display:flex; align-items:center; gap:8px;">
                    <button onclick="changeQty(${index}, -1)" style="width:24px; height:24px; border:1px solid rgba(26,26,26,0.15); background:transparent; cursor:pointer; border-radius:2px; font-size:14px; color:#1a1a1a; display:flex; align-items:center; justify-content:center;">−</button>
                    <span style="font-size:13px; font-weight:500;">${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)" style="width:24px; height:24px; border:1px solid rgba(26,26,26,0.15); background:transparent; cursor:pointer; border-radius:2px; font-size:14px; color:#1a1a1a; display:flex; align-items:center; justify-content:center;">+</button>
                </div>
                <p class="cart-item-price">Rs. ${(item.price * item.qty).toLocaleString()}</p>
                <span class="cart-item-remove" onclick="removeItem(${index})">✕</span>
            </div>
        `;
        cartItemsDiv.appendChild(div);
    });

    cartTotalSpan.textContent = `Rs. ${total.toLocaleString()}`;
}

// Change Quantity
function changeQty(index, change) {
    cartItems[index].qty += change;
    cartCount += change;
    cartCountSpan.textContent = cartCount;

    if (cartItems[index].qty <= 0) {
        removeItem(index);
        return;
    }
    renderCart();
}

// Remove Item
function removeItem(index) {
    cartCount -= cartItems[index].qty;
    if (cartCount < 0) cartCount = 0;
    cartCountSpan.textContent = cartCount;
    cartItems.splice(index, 1);
    renderCart();
}

// Checkout Button
document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    cartItemsDiv.innerHTML = `
        <div style="text-align:center; margin-top:60px;">
            <p style="font-size:28px; margin-bottom:12px;">🎉</p>
            <p style="color:#9b7653; font-size:15px; font-weight:500;">Order Placed!</p>
            <p style="color:#9e9e9e; font-size:12px; margin-top:8px;">Thank you for shopping with us</p>
        </div>
    `;
    cartItems = [];
    cartCount = 0;
    cartCountSpan.textContent = 0;
    cartTotalSpan.textContent = 'Rs. 0';
});

// ========== FILTER SYSTEM ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        productCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeUp 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========== NEWSLETTER ==========
function subscribe() {
    const email = document.getElementById('emailInput').value.trim();
    const msg = document.getElementById('successMsg');

    if (!email) {
        msg.textContent = 'Please enter your email!';
        msg.style.color = '#e05555';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.isValid) {
        if (!emailRegex.test(email)) {
            msg.textContent = 'Please enter a valid email!';
            msg.style.color = '#e05555';
            return;
        }
    }

    msg.textContent = '✓ Thank you for subscribing!';
    msg.style.color = '#9b7653';
    document.getElementById('emailInput').value = '';

    setTimeout(() => {
        msg.textContent = '';
    }, 4000);
}

// Enter key for newsletter
document.getElementById('emailInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') subscribe();
});

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = '#ffffff';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid rgba(155,118,83,0.15)';
        navLinks.style.gap = '20px';
        navLinks.style.zIndex = '999';
    }
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu if open
            navLinks.style.display = 'none';
        }
    });
});

// ========== SCROLL REVEAL ANIMATION ==========
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeUp 0.6s ease forwards';
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .collections h2, .newsletter h2').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});