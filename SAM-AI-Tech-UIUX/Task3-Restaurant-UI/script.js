document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Category Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex';
                    // Trigger reflow for fade in transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Cart Drawer Toggle
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');

    function openCart() {
        cartDrawer.classList.add('open');
        cartBackdrop.classList.add('show');
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartBackdrop.classList.remove('show');
    }

    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    // Cart & Order State Management
    let cart = [];

    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCountBadge = document.querySelector('.cart-count');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartDiscountEl = document.getElementById('cart-discount');
    const discountRow = document.getElementById('discount-row');
    const cartTaxEl = document.getElementById('cart-tax');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Menu Item Database for Combo additions
    const itemDb = {
        'p1': { name: 'Margherita Supreme', price: 22.00 },
        'b1': { name: 'Truffle Mushroom Burger', price: 26.00 },
        'pa1': { name: 'Pesto Cavatappi', price: 24.00 },
        'd1': { name: 'Hibiscus Spritz', price: 12.00 },
        'p2': { name: 'Prosciutto & Fig Pizza', price: 25.00 },
        'b2': { name: 'Aged Wagyu Burger', price: 28.00 },
        'pa2': { name: 'Lobster Carbonara', price: 34.00 },
        'd2': { name: 'Rosemary Old Fashioned', price: 14.00 }
    };

    // Add normal menu item
    function addToCart(id, name, price) {
        const parsedPrice = parseFloat(price);
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: parsedPrice,
                qty: 1
            });
        }
        updateCartUi();
        openCart();
    }

    // Add Combo offers
    function addComboToCart(comboType) {
        if (comboType === 'duo') {
            // Duo Classique: Truffle Burger (b1) + Hibiscus Spritz (d1)
            addToCartSilent('b1');
            addToCartSilent('d1');
        } else if (comboType === 'napoli') {
            // Napoli Fest: Margherita (p1) + Lobster Carbonara (pa2) + Rosemary Old Fashioned (d2)
            addToCartSilent('p1');
            addToCartSilent('pa2');
            addToCartSilent('d2');
        }
        updateCartUi();
        openCart();
    }

    // Helper to add item silently
    function addToCartSilent(id) {
        const itemInfo = itemDb[id];
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({
                id: id,
                name: itemInfo.name,
                price: itemInfo.price,
                qty: 1
            });
        }
    }

    // Attach click events to "Add to Order" buttons
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            addToCart(id, name, price);
        });
    });

    // Attach click events to "Claim Offer" buttons
    const comboBtns = document.querySelectorAll('.add-combo-btn');
    comboBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const comboType = btn.getAttribute('data-combo');
            addComboToCart(comboType);
        });
    });

    // Handle Item Quantity changes inside drawer
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.closest('.qty-minus')) {
            const id = e.target.closest('.qty-minus').getAttribute('data-id');
            changeQty(id, -1);
        } else if (e.target.closest('.qty-plus')) {
            const id = e.target.closest('.qty-plus').getAttribute('data-id');
            changeQty(id, 1);
        } else if (e.target.closest('.remove-item-btn')) {
            const id = e.target.closest('.remove-item-btn').getAttribute('data-id');
            removeItem(id);
        }
    });

    function changeQty(id, delta) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                removeItem(id);
                return;
            }
        }
        updateCartUi();
    }

    function removeItem(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUi();
    }

    // Refresh Drawer DOM and Total Prices
    function updateCartUi() {
        // Update Bag count
        const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountBadge.textContent = totalItemsCount;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fa-solid fa-utensils"></i>
                    <p>Your dining bag is currently empty.</p>
                </div>
            `;
            checkoutBtn.disabled = true;
            cartSubtotalEl.textContent = '$0.00';
            discountRow.style.display = 'none';
            cartTaxEl.textContent = '$0.00';
            cartTotalEl.textContent = '$0.00';
            return;
        }

        checkoutBtn.disabled = false;
        
        // Populating drawer cards
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>$${(item.price * item.qty).toFixed(2)}</span>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn qty-minus" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                    <span class="item-qty">${item.qty}</span>
                    <button class="qty-btn qty-plus" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                    <button class="remove-item-btn" data-id="${item.id}"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        // Calculations
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        // Auto-calculate discount if combo qualifying items are in cart
        // Duo Classique: b1 ($26) + d1 ($12) = $38. Combo is $29 (Discount = $9)
        // Napoli Fest: p1 ($22) + pa2 ($34) + d2 ($14) = $72. Combo is $55 (Discount = $17)
        let discount = 0;
        
        // Duo calculations
        const qtyB1 = cart.find(item => item.id === 'b1')?.qty || 0;
        const qtyD1 = cart.find(item => item.id === 'd1')?.qty || 0;
        const duoCombosCount = Math.min(qtyB1, qtyD1);
        discount += duoCombosCount * 9.00;

        // Napoli calculations
        const qtyP1 = cart.find(item => item.id === 'p1')?.qty || 0;
        const qtyPa2 = cart.find(item => item.id === 'pa2')?.qty || 0;
        const qtyD2 = cart.find(item => item.id === 'd2')?.qty || 0;
        const napoliCombosCount = Math.min(qtyP1, Math.min(qtyPa2, qtyD2));
        discount += napoliCombosCount * 17.00;

        const tax = (subtotal - discount) * 0.08;
        const total = (subtotal - discount) + tax;

        // Render Values
        cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (discount > 0) {
            discountRow.style.display = 'flex';
            cartDiscountEl.textContent = `-$${discount.toFixed(2)}`;
        } else {
            discountRow.style.display = 'none';
        }
        cartTaxEl.textContent = `$${tax.toFixed(2)}`;
        cartTotalEl.textContent = `$${total.toFixed(2)}`;
    }

    // Checkout modal actions
    const successModal = document.getElementById('success-modal');
    const modalOrderTotal = document.getElementById('modal-order-total');
    const closeModalBtn = document.getElementById('close-modal-btn');

    checkoutBtn.addEventListener('click', () => {
        modalOrderTotal.textContent = cartTotalEl.textContent;
        closeCart();
        successModal.classList.add('show');
    });

    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
        // Clear Cart
        cart = [];
        updateCartUi();
    });
});
