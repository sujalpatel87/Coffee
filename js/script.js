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

        // ===== MOTION ONE ANIMATIONS =====
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize Motion One animations
            if (typeof Motion !== 'undefined') {
                const { animate, createTimeline, stagger, scroll } = Motion;
                
                // Coffee Cup Path Animation
                const coffeeCup = document.getElementById('coffeeCup');
                
                if (coffeeCup) {
                    // Create a timeline for the coffee cup
                    const timeline = createTimeline({
                        defaultOptions: { duration: 2 }
                    });
                    
                    // Add the draw animation as specified
                    timeline.add(coffeeCup, {
                        draw: ['0 0', '0 1', '1 1'],
                        delay: stagger(40),
                        ease: 'inOut(3)',
                        autoplay: false
                    });
                    
                    // Play animation on scroll
                    scroll((progress) => {
                        timeline.pause();
                        timeline.seek(progress * timeline.duration);
                    }, { sync: true });
                    
                    // Add floating animation
                    animate(coffeeCup, {
                        y: [0, -15, 0],
                        rotate: [0, 5, -5, 0]
                    }, {
                        duration: 4,
                        repeat: Infinity,
                        easing: 'ease-in-out'
                    });
                    
                    // Add steam particles animation
                    const steamParticles = document.querySelectorAll('.steam-particle');
                    steamParticles.forEach((particle, index) => {
                        animate(particle, {
                            y: [-30, -60],
                            opacity: [0.8, 0],
                            scale: [1, 1.5]
                        }, {
                            duration: 2,
                            delay: index * 0.3,
                            repeat: Infinity,
                            easing: 'ease-out'
                        });
                    });
                }
                
                // Navbar animations
                const navbar = document.querySelector('.navbar');
                const navLinks = document.querySelectorAll('.nav-link');
                const logo = document.querySelector('.logo span');
                
                // Navbar scroll effect
                window.addEventListener('scroll', () => {
                    if (window.scrollY > 100) {
                        animate(navbar, {
                            y: [-80, 0],
                            opacity: [0, 1]
                        }, { duration: 0.3 });
                    }
                });
                
                // Nav link hover effects
                if (navLinks) {
                    navLinks.forEach(link => {
                        link.addEventListener('mouseenter', () => {
                            animate(link, {
                                scale: 1.1,
                                color: '#e67e22'
                            }, { duration: 0.2 });
                        });
                        
                        link.addEventListener('mouseleave', () => {
                            animate(link, {
                                scale: 1,
                                color: '#333'
                            }, { duration: 0.2 });
                        });
                    });
                }
                
                // Logo 3D rotation
                if (logo) {
                    animate(logo, {
                        rotateY: [0, 360]
                    }, {
                        duration: 5,
                        repeat: Infinity,
                        easing: 'linear'
                    });
                }
                
                // Menu cards staggered animation
                const menuCards = document.querySelectorAll('.menu-card');
                menuCards.forEach((card, index) => {
                    animate(card, {
                        opacity: [0, 1],
                        y: [50, 0]
                    }, {
                        duration: 0.6,
                        delay: index * 0.1,
                        easing: 'ease-out'
                    });
                });
            }
            
        // ===== MENU ITEMS DATA =====
            const menuItems = [
                {
                    id: 1,
                    name: 'Classic Cheeseburger',
                    description: 'Juicy beef patty with cheddar, lettuce, tomato, and our special sauce',
                    price: 12.99,
                    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 2,
                    name: 'Margherita Pizza',
                    description: 'Fresh basil, mozzarella, and tomato sauce on our signature thin crust',
                    price: 16.99,
                    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 4,
                    name: 'Greek Garden Salad',
                    description: 'Fresh mixed greens, feta cheese, olives, and house vinaigrette',
                    price: 9.99,
                    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 5,
                    name: 'Chocolate Lava Cake',
                    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
                    price: 7.99,
                    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 8,
                    name: 'Vegetable Stir Fry',
                    description: 'Fresh vegetables wok-tossed in a savory ginger garlic sauce',
                    price: 10.99,
                    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 9,
                    name: 'Fish & Chips',
                    description: 'Beer-battered cod served with crispy fries and tartar sauce',
                    price: 13.99,
                    image: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 10,
                    name: 'Caesar Salad',
                    description: 'Crisp romaine lettuce, parmesan cheese, croutons with Caesar dressing',
                    price: 8.99,
                    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 11,
                    name: 'Grilled Salmon',
                    description: 'Fresh Atlantic salmon with lemon butter sauce and vegetables',
                    price: 18.99,
                    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                {
                    id: 12,
                    name: 'Tiramisu',
                    description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
                    price: 6.99,
                    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Signature'
                },
                // Light Bites
                {
                    id: 13,
                    name: 'Veg Sandwich',
                    description: 'Fresh vegetables, lettuce, tomato, and our special sauce on toasted bread',
                    price: 1.45,
                    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Light Bites'
                },
                {
                    id: 14,
                    name: 'Grilled Cheese Sandwich',
                    description: 'Golden crispy bread with melted cheese filling',
                    price: 1.81,
                    image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Light Bites'
                },
                {
                    id: 15,
                    name: 'Paneer Sandwich',
                    description: 'Grilled sandwich filled with spiced paneer and vegetables',
                    price: 2.05,
                    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Light Bites'
                },
                {
                    id: 16,
                    name: 'Veg Toast',
                    description: 'Crispy toast topped with mixed vegetables and cheese',
                    price: 1.20,
                    image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Light Bites'
                },
                // Fried Snacks
                {
                    id: 17,
                    name: 'French Fries (Classic)',
                    description: 'Crispy golden fries seasoned with salt',
                    price: 1.57,
                    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Fried Snacks'
                },
                {
                    id: 18,
                    name: 'Peri Peri Fries',
                    description: 'Crispy fries tossed in spicy peri peri seasoning',
                    price: 1.81,
                    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Fried Snacks'
                },
                {
                    id: 19,
                    name: 'Cheese Fries',
                    description: 'Crispy fries loaded with melted cheese and toppings',
                    price: 2.05,
                    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Fried Snacks'
                },
                {
                    id: 20,
                    name: 'Potato Wedges',
                    description: 'Chunky potato wedges with crispy exterior and soft interior',
                    price: 1.93,
                    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Fried Snacks'
                },
                // Bakery Items
                {
                    id: 21,
                    name: 'Butter Croissant',
                    description: 'Flaky, buttery French pastry',
                    price: 1.69,
                    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Bakery'
                },
                {
                    id: 22,
                    name: 'Chocolate Croissant',
                    description: 'Flaky croissant filled with rich chocolate',
                    price: 1.93,
                    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Bakery'
                },
                {
                    id: 23,
                    name: 'Garlic Bread',
                    description: 'Toasted bread with garlic butter and herbs',
                    price: 1.57,
                    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Bakery'
                },
                {
                    id: 24,
                    name: 'Cheese Garlic Bread',
                    description: 'Garlic bread topped with melted cheese',
                    price: 1.81,
                    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Bakery'
                },
                // Café Specials
                {
                    id: 25,
                    name: 'Veg Pizza Slice',
                    description: 'Freshly baked pizza slice with vegetables and cheese',
                    price: 2.17,
                    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Café Specials'
                },
                {
                    id: 26,
                    name: 'Paneer Puff',
                    description: 'Flaky puff pastry filled with spiced paneer',
                    price: 1.45,
                    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Café Specials'
                },
                {
                    id: 27,
                    name: 'Cheese Puff',
                    description: 'Light puff pastry filled with melted cheese',
                    price: 1.57,
                    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Café Specials'
                },
                {
                    id: 28,
                    name: 'Mini Veg Burger',
                    description: 'Compact burger with vegetable patty and fresh toppings',
                    price: 1.93,
                    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Café Specials'
                },
                // Sweet Snacks
                {
                    id: 29,
                    name: 'Chocolate Cookie',
                    description: 'Freshly baked cookie with chocolate chips',
                    price: 1.08,
                    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Sweet Snacks'
                },
                {
                    id: 30,
                    name: 'Brownie',
                    description: 'Rich chocolate brownie with fudge topping',
                    price: 1.81,
                    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Sweet Snacks'
                },
                {
                    id: 31,
                    name: 'Muffin (Chocolate / Vanilla)',
                    description: 'Soft and fluffy muffin in chocolate or vanilla flavor',
                    price: 1.57,
                    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    badge: 'Sweet Snacks'
                }
            ];
            
            // Load menu items
            const menuGrid = document.getElementById('menu-grid');
            
            if (menuGrid) {
                menuItems.forEach(item => {
                    const menuCard = document.createElement('div');
                    menuCard.className = 'menu-card';
                    
                    menuCard.innerHTML = `
                        <div class="card-image">
                            <img src="${item.image}" alt="${item.name}" loading="lazy" style="opacity: 0; transition: opacity 0.3s ease;" onload="this.style.opacity='1'">
                        </div>
                        <div class="card-content">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                            <div class="card-footer">
                                <span class="price">₹${item.price.toFixed(2)}</span>
                                <span class="badge">${item.badge}</span>
                            </div>
                            <button class="add-to-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    `;
                    
                    menuGrid.appendChild(menuCard);
                });
            }
            
            // ===== PAYMENT METHODS SECTION JAVASCRIPT =====
            const paymentCards = document.querySelectorAll('.payment-card');
            const paymentMessage = document.getElementById('paymentMessage');
            const selectedMethodSpan = document.getElementById('selectedMethod');
            const placeOrderBtn = document.getElementById('placeOrderBtn');
            
            let selectedPaymentMethod = null;
            
            // Add click event to each payment card
            if (paymentCards) {
                paymentCards.forEach(card => {
                    card.addEventListener('click', function() {
                        // Remove selected class from all cards
                        paymentCards.forEach(c => c.classList.remove('selected'));
                        
                        // Add selected class to clicked card
                        this.classList.add('selected');
                        
                        // Get payment method name
                        const methodName = this.querySelector('h3').textContent;
                        const methodType = this.dataset.type;
                        
                        // Update selected method
                        selectedPaymentMethod = {
                            name: methodName,
                            type: methodType
                        };
                        
                        // Show payment message
                        if (selectedMethodSpan && paymentMessage) {
                            selectedMethodSpan.textContent = methodName;
                            paymentMessage.style.display = 'block';
                            
                            // Enable place order button
                            if (placeOrderBtn) {
                                placeOrderBtn.disabled = false;
                            }
                            
                            // Animate the message
                            paymentMessage.style.animation = 'none';
                            paymentMessage.offsetHeight; // Trigger reflow
                            paymentMessage.style.animation = 'slideUp 0.5s ease';
                            
                            console.log(`Selected payment method: ${methodName} (${methodType})`);
                        }
                    });
                });
            }
            
            // Place order button click
            if (placeOrderBtn) {
                placeOrderBtn.addEventListener('click', function() {
                    if (selectedPaymentMethod) {
                        // Check if cart has items
                        if (cart.length === 0) {
                            alert('Please add items to your cart first!');
                            return;
                        }
                        
                        // Show payment modal based on payment type
                        if (selectedPaymentMethod.type === 'online') {
                            // For online payments, show card details modal
                            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                            const paymentAmountEl = document.getElementById('paymentAmount');
                            if (paymentAmountEl) {
                                paymentAmountEl.textContent = `$${total.toFixed(2)}`;
                            }
                            const paymentModalEl = document.getElementById('paymentModal');
                            if (paymentModalEl) {
                                paymentModalEl.classList.add('active');
                            }
                        } else {
                            // For cash payment, show success message
                            alert(`Order placed successfully! You'll pay with ${selectedPaymentMethod.name} at delivery.`);
                            
                            // Clear cart
                            cart = [];
                            updateCartDisplay();
                        }
                    }
                });
            }
            
            // ===== CART FUNCTIONALITY =====
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            const cartIcon = document.getElementById('cartIcon');
            const cartModal = document.getElementById('cartModal');
            const closeCart = document.getElementById('closeCart');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            const cartCount = document.getElementById('cartCount');
            const checkoutBtn = document.getElementById('checkoutBtn');
            
            function updateCartCount() {
                if (cartCount) {
                    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                    cartCount.textContent = totalItems;
                }
            }
            
            function updateCartDisplay() {
                if (cartItems) {
                    if (cart.length === 0) {
                        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Your cart is empty</p>';
                        if (cartTotal) cartTotal.textContent = '$0.00';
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
                        if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
                    }
                }
                updateCartCount();
                localStorage.setItem('cart', JSON.stringify(cart));
            }
            
            window.addToCart = function(id, name, price, image) {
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
                
                // Show notification
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background-color: #27ae60;
                    color: white;
                    padding: 1rem;
                    border-radius: 8px;
                    z-index: 3000;
                    animation: slideIn 0.3s ease;
                `;
                notification.innerHTML = `<i class="fas fa-check-circle"></i> ${name} added to cart!`;
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.remove();
                }, 3000);
            };
            
            window.updateQuantity = function(index, change) {
                if (cart[index]) {
                    cart[index].quantity += change;
                    
                    if (cart[index].quantity <= 0) {
                        cart.splice(index, 1);
                    }
                    
                    updateCartDisplay();
                }
            };
            
            window.removeItem = function(index) {
                cart.splice(index, 1);
                updateCartDisplay();
            };
            
            // Add to cart event listener
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('add-to-cart') || e.target.parentElement.classList.contains('add-to-cart')) {
                    const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.parentElement;
                    const id = parseInt(button.dataset.id);
                    const name = button.dataset.name;
                    const price = parseFloat(button.dataset.price);
                    const image = button.dataset.image;
                    
                    addToCart(id, name, price, image);
                }
            });
            
            // Cart modal events
            if (cartIcon) {
                cartIcon.addEventListener('click', function() {
                    if (cartModal) {
                        cartModal.classList.add('active');
                        document.body.style.overflow = 'hidden';
                        updateCartDisplay();
                    }
                });
            }
            
            if (closeCart) {
                closeCart.addEventListener('click', function() {
                    if (cartModal) {
                        cartModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            if (cartModal) {
                cartModal.addEventListener('click', function(e) {
                    if (e.target === cartModal) {
                        cartModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            // Checkout button
            if (checkoutBtn) {
                checkoutBtn.addEventListener('click', function() {
                    if (cart.length === 0) {
                        alert('Your cart is empty!');
                        return;
                    }
                    
                    // Scroll to payment section
                    const paymentSection = document.getElementById('payment');
                    if (paymentSection) {
                        paymentSection.scrollIntoView({ behavior: 'smooth' });
                    }
                    if (cartModal) {
                        cartModal.classList.remove('active');
                    }
                    document.body.style.overflow = 'auto';
                });
            }
            
            // ===== PAYMENT MODAL FUNCTIONALITY =====
            const paymentModalEl = document.getElementById('paymentModal');
            const closePayment = document.getElementById('closePayment');
            const paymentForm = document.getElementById('paymentForm');
            const paymentSuccess = document.getElementById('paymentSuccess');
            const payNowBtn = document.getElementById('payNowBtn');
            const continueShopping = document.getElementById('continueShopping');
            
            // Payment method selection in modal
            const creditCard = document.getElementById('creditCard');
            const debitCard = document.getElementById('debitCard');
            
            if (creditCard && debitCard) {
                creditCard.addEventListener('click', function() {
                    creditCard.classList.add('active');
                    debitCard.classList.remove('active');
                });
                
                debitCard.addEventListener('click', function() {
                    debitCard.classList.add('active');
                    creditCard.classList.remove('active');
                });
            }
            
            // Close payment modal
            if (closePayment) {
                closePayment.addEventListener('click', function() {
                    if (paymentModalEl) {
                        paymentModalEl.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            if (paymentModalEl) {
                paymentModalEl.addEventListener('click', function(e) {
                    if (e.target === paymentModalEl) {
                        paymentModalEl.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            // Format card number
            const cardNumber = document.getElementById('cardNumber');
            if (cardNumber) {
                cardNumber.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
                    let formattedValue = '';
                    
                    for (let i = 0; i < value.length; i++) {
                        if (i > 0 && i % 4 === 0) {
                            formattedValue += ' ';
                        }
                        formattedValue += value[i];
                    }
                    
                    e.target.value = formattedValue;
                });
            }
            
            // Format expiry date
            const expiryDate = document.getElementById('expiryDate');
            if (expiryDate) {
                expiryDate.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\D/g, '');
                    
                    if (value.length >= 2) {
                        value = value.substring(0, 2) + '/' + value.substring(2, 4);
                    }
                    
                    e.target.value = value;
                });
            }
            
            // CVV only numbers
            const cvvEl = document.getElementById('cvv');
            if (cvvEl) {
                cvvEl.addEventListener('input', function(e) {
                    e.target.value = e.target.value.replace(/\D/g, '');
                });
            }
            
            // Pay now button
            if (payNowBtn) {
                payNowBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Simple validation
                    const cardNumInput = document.getElementById('cardNumber');
                    const cardNameInput = document.getElementById('cardName');
                    const expiryInput = document.getElementById('expiryDate');
                    const cvvInput = document.getElementById('cvv');
                    
                    if (!cardNumInput || !cardNameInput || !expiryInput || !cvvInput) {
                        return;
                    }
                    
                    const cardNum = cardNumInput.value.replace(/\s/g, '');
                    const cardName = cardNameInput.value;
                    const expiry = expiryInput.value;
                    const cvvVal = cvvInput.value;
                    
                    if (cardNum.length < 16) {
                        alert('Please enter a valid card number');
                        return;
                    }
                    
                    if (!cardName) {
                        alert('Please enter cardholder name');
                        return;
                    }
                    
                    if (expiry.length < 5) {
                        alert('Please enter valid expiry date');
                        return;
                    }
                    
                    if (cvvVal.length < 3) {
                        alert('Please enter valid CVV');
                        return;
                    }
                    
                    // Process payment
                    payNowBtn.disabled = true;
                    payNowBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    
                    setTimeout(() => {
                        // Generate order ID
                        const orderId = 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
                        const orderIdElement = document.getElementById('orderId');
                        if (orderIdElement) {
                            orderIdElement.textContent = orderId;
                        }
                        
                        // Show success
                        if (paymentForm) paymentForm.style.display = 'none';
                        if (paymentSuccess) paymentSuccess.style.display = 'block';
                        
                        // Clear cart
                        cart = [];
                        updateCartDisplay();
                        
                        payNowBtn.disabled = false;
                        payNowBtn.innerHTML = '<i class="fas fa-lock"></i> Pay <span id="paymentAmount">$0.00</span>';
                    }, 2000);
                });
            }
            
            // Continue shopping
            if (continueShopping) {
                continueShopping.addEventListener('click', function() {
                    if (paymentModalEl) paymentModalEl.classList.remove('active');
                    if (paymentForm) paymentForm.style.display = 'block';
                    if (paymentSuccess) paymentSuccess.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    
                    // Reset payment method selection
                    const cardNumInput = document.getElementById('cardNumber');
                    const cardNameInput = document.getElementById('cardName');
                    const expiryInput = document.getElementById('expiryDate');
                    const cvvInput = document.getElementById('cvv');
                    
                    if (cardNumInput) cardNumInput.value = '';
                    if (cardNameInput) cardNameInput.value = '';
                    if (expiryInput) expiryInput.value = '';
                    if (cvvInput) cvvInput.value = '';
                });
            }
            
            // ===== CONTACT FORM =====
            const contactForm = document.getElementById('contactForm');
            
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const message = document.getElementById('message').value;
                    
                    if (name && email && message) {
                        const submitBtn = document.getElementById('submitBtn');
                        const originalText = submitBtn.textContent;
                        
                        submitBtn.textContent = 'Sending...';
                        submitBtn.disabled = true;
                        
                        setTimeout(() => {
                            const successDiv = document.createElement('div');
                            successDiv.className = 'success-message';
                            successDiv.textContent = `Thank you ${name}! Your message has been sent. We'll reply to ${email} soon.`;
                            
                            contactForm.appendChild(successDiv);
                            contactForm.reset();
                            
                            submitBtn.textContent = originalText;
                            submitBtn.disabled = false;
                            
                            setTimeout(() => {
                                successDiv.remove();
                            }, 5000);
                        }, 1500);
                    }
                });
            }
            
            // ===== NEWSLETTER FORM =====
            const newsletterForm = document.getElementById('newsletterForm');
            
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const emailInput = this.querySelector('input[type="email"]');
                    const email = emailInput.value;
                    
                    if (email) {
                        alert(`Thanks for subscribing! We'll send updates to ${email}`);
                        emailInput.value = '';
                    }
                });
            }
            
            // ===== SMOOTH SCROLLING =====
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    const hamburger = document.getElementById('hamburger');
                    const navMenuEl = document.getElementById('nav-menu');
                    
                    if (targetElement) {
                        const navbarEl = document.querySelector('.navbar');
                        const navbarHeight = navbarEl ? navbarEl.offsetHeight : 80;
                        const targetPosition = targetElement.offsetTop - navbarHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        if (navMenuEl && navMenuEl.classList.contains('active')) {
                            if (hamburger) hamburger.classList.remove('active');
                            navMenuEl.classList.remove('active');
                            document.body.style.overflow = 'auto';
                        }
                    }
                });
            });
            
            // ===== CURRENT YEAR =====
            const yearSpan = document.getElementById('currentYear');
            if (yearSpan) {
                yearSpan.textContent = new Date().getFullYear();
            }
            
            // ===== IMAGE LOADING =====
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.addEventListener('load', function() {
                    this.style.opacity = '1';
                });
                
                if (img.complete) {
                    img.style.opacity = '1';
                } else {
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.3s ease';
                }
            });
            
            // ===== MOBILE MENU =====
            const hamburgerEl = document.getElementById('hamburger');
            const navMenuEl = document.getElementById('nav-menu');
            const navLinksEl = document.querySelectorAll('.nav-link');
            
            if (hamburgerEl) {
                hamburgerEl.addEventListener('click', function() {
                    hamburgerEl.classList.toggle('active');
                    if (navMenuEl) {
                        navMenuEl.classList.toggle('active');
                        
                        if (navMenuEl.classList.contains('active')) {
                            document.body.style.overflow = 'hidden';
                        } else {
                            document.body.style.overflow = 'auto';
                        }
                    }
                });
            }
            
            navLinksEl.forEach(link => {
                link.addEventListener('click', function() {
                    if (hamburgerEl) hamburgerEl.classList.remove('active');
                    if (navMenuEl) navMenuEl.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
            });
            
            // ===== ACTIVE NAVIGATION =====
            function setActiveLink() {
                const sections = document.querySelectorAll('section');
                const scrollPosition = window.scrollY + 100;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionBottom = sectionTop + section.offsetHeight;
                    const sectionId = section.getAttribute('id');
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                        navLinksEl.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${sectionId}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            }
            
            window.addEventListener('scroll', setActiveLink);
            
            // Initialize cart
            updateCartDisplay();
            
            console.log('Restaurant website loaded with Dark/Light mode and Mobile menu! 🍔☕');
        });
