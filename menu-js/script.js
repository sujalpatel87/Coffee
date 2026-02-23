// ===== DARK/LIGHT MODE TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Animate the toggle button
        themeToggle.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0)';
        }, 300);
    });
}

// ===== MENU ITEMS DATA =====
const menuItems = [
    // Signature Dishes
    {
        id: 1,
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with cheddar, lettuce, tomato, and our special sauce',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 2,
        name: 'Margherita Pizza',
        description: 'Fresh basil, mozzarella, and tomato sauce on our signature thin crust',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 4,
        name: 'Greek Garden Salad',
        description: 'Fresh mixed greens, feta cheese, olives, and house vinaigrette',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 5,
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 8,
        name: 'Vegetable Stir Fry',
        description: 'Fresh vegetables wok-tossed in a savory ginger garlic sauce',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 9,
        name: 'Fish & Chips',
        description: 'Beer-battered cod served with crispy fries and tartar sauce',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 10,
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce, parmesan cheese, croutons with Caesar dressing',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 11,
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon with lemon butter sauce and vegetables',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    {
        id: 12,
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'signature',
        badge: 'Signature'
    },
    // Light Bites
    {
        id: 13,
        name: 'Veg Sandwich',
        description: 'Fresh vegetables, lettuce, tomato, and our special sauce on toasted bread',
        price: 120.00,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'light-bites',
        badge: 'Light Bites'
    },
    {
        id: 14,
        name: 'Grilled Cheese Sandwich',
        description: 'Golden crispy bread with melted cheese filling',
        price: 150.00,
        image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'light-bites',
        badge: 'Light Bites'
    },
    {
        id: 15,
        name: 'Paneer Sandwich',
        description: 'Grilled sandwich filled with spiced paneer and vegetables',
        price: 170.00,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'light-bites',
        badge: 'Light Bites'
    },
    {
        id: 16,
        name: 'Veg Toast',
        description: 'Crispy toast topped with mixed vegetables and cheese',
        price: 100.00,
        image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'light-bites',
        badge: 'Light Bites'
    },
    // Fried Snacks
    {
        id: 17,
        name: 'French Fries (Classic)',
        description: 'Crispy golden fries seasoned with salt',
        price: 130.00,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'fried-snacks',
        badge: 'Fried Snacks'
    },
    {
        id: 18,
        name: 'Peri Peri Fries',
        description: 'Crispy fries tossed in spicy peri peri seasoning',
        price: 150.00,
        image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'fried-snacks',
        badge: 'Fried Snacks'
    },
    {
        id: 19,
        name: 'Cheese Fries',
        description: 'Crispy fries loaded with melted cheese and toppings',
        price: 170.00,
        image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'fried-snacks',
        badge: 'Fried Snacks'
    },
    {
        id: 20,
        name: 'Potato Wedges',
        description: 'Chunky potato wedges with crispy exterior and soft interior',
        price: 160.00,
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'fried-snacks',
        badge: 'Fried Snacks'
    },
    // Bakery
    {
        id: 21,
        name: 'Butter Croissant',
        description: 'Flaky, buttery French pastry',
        price: 140.00,
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'bakery',
        badge: 'Bakery'
    },
    {
        id: 22,
        name: 'Chocolate Croissant',
        description: 'Flaky croissant filled with rich chocolate',
        price: 160.00,
        image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'bakery',
        badge: 'Bakery'
    },
    {
        id: 23,
        name: 'Garlic Bread',
        description: 'Toasted bread with garlic butter and herbs',
        price: 130.00,
        image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'bakery',
        badge: 'Bakery'
    },
    {
        id: 24,
        name: 'Cheese Garlic Bread',
        description: 'Garlic bread topped with melted cheese',
        price: 150.00,
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'bakery',
        badge: 'Bakery'
    },
    // Café Specials
    {
        id: 25,
        name: 'Veg Pizza Slice',
        description: 'Freshly baked pizza slice with vegetables and cheese',
        price: 180.00,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'cafe-specials',
        badge: 'Café Specials'
    },
    {
        id: 26,
        name: 'Paneer Puff',
        description: 'Flaky puff pastry filled with spiced paneer',
        price: 120.00,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'cafe-specials',
        badge: 'Café Specials'
    },
    {
        id: 27,
        name: 'Cheese Puff',
        description: 'Light puff pastry filled with melted cheese',
        price: 130.00,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'cafe-specials',
        badge: 'Café Specials'
    },
    {
        id: 28,
        name: 'Mini Veg Burger',
        description: 'Compact burger with vegetable patty and fresh toppings',
        price: 160.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'cafe-specials',
        badge: 'Café Specials'
    },
    // Sweet Snacks
    {
        id: 29,
        name: 'Chocolate Cookie',
        description: 'Freshly baked cookie with chocolate chips',
        price: 90.00,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'sweet-snacks',
        badge: 'Sweet Snacks'
    },
    {
        id: 30,
        name: 'Brownie',
        description: 'Rich chocolate brownie with fudge topping',
        price: 150.00,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'sweet-snacks',
        badge: 'Sweet Snacks'
    },
    {
        id: 31,
        name: 'Muffin (Chocolate / Vanilla)',
        description: 'Soft and fluffy muffin in chocolate or vanilla flavor',
        price: 130.00,
        image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        category: 'sweet-snacks',
        badge: 'Sweet Snacks'
    }
];

// ===== STATE =====
let currentCategory = 'all';
let currentSearch = '';
let maxPrice = 200;
let currentSort = 'default';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ===== DOM ELEMENTS =====
const menuGrid = document.getElementById('menuGrid');
const categoryList = document.getElementById('categoryList');
const searchInput = document.getElementById('searchInput');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const sortSelect = document.getElementById('sortSelect');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');

// ===== INITIALIZE =====
function init() {
    updateCategoryCounts();
    renderMenu();
    setupEventListeners();
    updateCartDisplay();
    document.getElementById('currentYear').textContent = new Date().getFullYear();
}

// ===== UPDATE CATEGORY COUNTS =====
function updateCategoryCounts() {
    const categories = ['signature', 'light-bites', 'fried-snacks', 'bakery', 'cafe-specials', 'sweet-snacks'];
    
    // Total count
    document.getElementById('count-all').textContent = menuItems.length;
    
    // Category counts
    categories.forEach(cat => {
        const count = menuItems.filter(item => item.category === cat).length;
        document.getElementById(`count-${cat}`).textContent = count;
    });
}

// ===== FILTER & SORT =====
function getFilteredItems() {
    let filtered = [...menuItems];
    
    // Category filter
    if (currentCategory !== 'all') {
        filtered = filtered.filter(item => item.category === currentCategory);
    }
    
    // Search filter
    if (currentSearch) {
        const search = currentSearch.toLowerCase();
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(search) || 
            item.description.toLowerCase().includes(search)
        );
    }
    
    // Price filter
    filtered = filtered.filter(item => item.price <= maxPrice);
    
    // Sort
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    return filtered;
}

// ===== RENDER MENU =====
function renderMenu() {
    const filteredItems = getFilteredItems();
    
    resultsCount.textContent = `Showing ${filteredItems.length} items`;
    
    if (filteredItems.length === 0) {
        menuGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    menuGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" data-id="${item.id}">
            <div class="card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="card-badge">${item.badge}</span>
            </div>
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="card-footer">
                    <span class="price">₹${item.price.toFixed(2)}</span>
                </div>
                <button class="add-to-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Category click
    categoryList.addEventListener('click', (e) => {
        const item = e.target.closest('.category-item');
        if (item) {
            document.querySelectorAll('.category-item').forEach(c => c.classList.remove('active'));
            item.classList.add('active');
            currentCategory = item.dataset.category;
            renderMenu();
        }
    });
    
    // Search
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderMenu();
    });
    
    // Price range
    priceRange.addEventListener('input', (e) => {
        maxPrice = parseFloat(e.target.value);
        priceValue.textContent = maxPrice;
        renderMenu();
    });
    
    // Sort
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderMenu();
    });
    
    // Add to cart
    menuGrid.addEventListener('click', (e) => {
        const button = e.target.closest('.add-to-cart');
        if (button) {
            const id = parseInt(button.dataset.id);
            const name = button.dataset.name;
            const price = parseFloat(button.dataset.price);
            const image = button.dataset.image;
            addToCart(id, name, price, image);
        }
    });
    
    // Cart modal
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateCartDisplay();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Mobile menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
Listener('click', () => {
        hamburger.classList.toggle    
        hamburger.addEvent('active');
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

// ===== CART FUNCTIONS =====
function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show notification
    showNotification(`${name} added to cart!`);
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Your cart is empty</p>';
        cartTotal.textContent = '₹0.00';
    } else {
        let html = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            html += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        <i class="fas fa-trash remove-item" onclick="removeItem(${index})"></i>
                    </div>
                </div>
            `;
        });
        
        cartItems.innerHTML = html;
        cartTotal.textContent = `₹${total.toFixed(2)}`;
    }
}

window.updateQuantity = function(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        updateCartDisplay();
        localStorage.setItem('cart', JSON.stringify(cart));
    }
};

window.removeItem = function(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    localStorage.setItem('cart', JSON.stringify(cart));
};

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
