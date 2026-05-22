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

    // Tab Navigation Controller
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabPanes = document.querySelectorAll('.tab-pane');

    function navigateToTab(tabId) {
        tabLinks.forEach(link => {
            if (link.getAttribute('data-tab') === tabId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        tabPanes.forEach(pane => {
            if (pane.id === `tab-${tabId}`) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });
    }

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const tabId = link.getAttribute('data-tab');
            navigateToTab(tabId);
        });
    });

    // Home "Shop Now" / "Buy Now" CTA redirection
    const goShopBtns = document.querySelectorAll('.go-shop-btn');
    goShopBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navigateToTab('products');
        });
    });

    // Live Product Search Logic
    const searchInput = document.getElementById('search-input');
    const productCards = document.querySelectorAll('.product-card');

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();

        // Automatically switch to Products tab when user begins typing search queries
        if (query.length > 0 && !document.getElementById('tab-products').classList.contains('active')) {
            navigateToTab('products');
        }

        productCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('.prod-desc').textContent.toLowerCase();

            if (title.includes(query) || desc.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // Category Filter Pills
    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const filterValue = pill.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Cart State & Calculations
    let cart = [];
    const cartBadge = document.querySelector('.cart-badge');
    const cartItemsWrapper = document.getElementById('cart-items-wrapper');
    
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTax = document.getElementById('summary-tax');
    const summaryTotal = document.getElementById('summary-total');
    const goCheckoutBtn = document.getElementById('go-checkout-btn');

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
        animateCartBadge();
    }

    function animateCartBadge() {
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 300);
    }

    // Attach click events on catalog buttons
    const addCartBtns = document.querySelectorAll('.add-cart-btn');
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            addToCart(id, name, price);
        });
    });

    // Handle cart quantity alterations
    cartItemsWrapper.addEventListener('click', (e) => {
        if (e.target.closest('.qty-minus')) {
            const id = e.target.closest('.qty-minus').getAttribute('data-id');
            changeQty(id, -1);
        } else if (e.target.closest('.qty-plus')) {
            const id = e.target.closest('.qty-plus').getAttribute('data-id');
            changeQty(id, 1);
        } else if (e.target.closest('.remove-btn')) {
            const id = e.target.closest('.remove-btn').getAttribute('data-id');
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

    // Update Cart HTML and pricing totals
    function updateCartUi() {
        const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalItemsCount;

        if (cart.length === 0) {
            cartItemsWrapper.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fa-solid fa-cart-flatbed-suitcases"></i>
                    <p>Your shopping basket is empty. Browse products to add items.</p>
                </div>
            `;
            goCheckoutBtn.disabled = true;
            summarySubtotal.textContent = '$0.00';
            summaryShipping.textContent = '$0.00';
            summaryTax.textContent = '$0.00';
            summaryTotal.textContent = '$0.00';
            return;
        }

        goCheckoutBtn.disabled = false;
        
        // Render Cart Row items
        cartItemsWrapper.innerHTML = '';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            
            // Generate visual emoji icon based on name
            let emoji = '📦';
            if (item.name.includes('Headphones')) emoji = '🎧';
            else if (item.name.includes('Smartwatch')) emoji = '⌚';
            else if (item.name.includes('VR')) emoji = '🕶️';
            else if (item.name.includes('Earbuds')) emoji = '🎵';
            else if (item.name.includes('Powerbank')) emoji = '🔋';
            else if (item.name.includes('Keyboard')) emoji = '⌨️';

            itemElement.innerHTML = `
                <div class="cart-item-logo">${emoji}</div>
                <div class="cart-item-desc">
                    <h4>${item.name}</h4>
                    <span>$${item.price.toFixed(2)}</span>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn qty-minus" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                    <span class="item-qty">${item.qty}</span>
                    <button class="qty-btn qty-plus" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                </div>
                <button class="remove-btn" data-id="${item.id}"><i class="fa-solid fa-trash-can"></i></button>
            `;
            cartItemsWrapper.appendChild(itemElement);
        });

        // Sum computations
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const shipping = subtotal > 150 ? 0.00 : 15.00;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
        summaryShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
        summaryTax.textContent = `$${tax.toFixed(2)}`;
        summaryTotal.textContent = `$${total.toFixed(2)}`;
    }

    // Cart to Checkout transition
    goCheckoutBtn.addEventListener('click', () => {
        navigateToTab('checkout');
    });

    // ========================================================
    // 3D CARD VISUALIZER INPUT BINDINGS
    // ========================================================
    const creditCard = document.getElementById('credit-card');
    
    const cardNumInput = document.getElementById('card-number');
    const cardNameInput = document.getElementById('card-name');
    const cardExpInput = document.getElementById('card-expiry');
    const cardCvvInput = document.getElementById('card-cvv');

    const cardNumDisp = document.getElementById('card-num-disp');
    const cardNameDisp = document.getElementById('card-name-disp');
    const cardExpDisp = document.getElementById('card-exp-disp');
    const cardCvvDisp = document.getElementById('card-cvv-disp');

    // 1. Format Card number input (spaces every 4 digits)
    cardNumInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }
        
        e.target.value = formattedValue;
        
        // Update Card Face
        cardNumDisp.textContent = formattedValue === '' ? '•••• •••• •••• ••••' : formattedValue;
    });

    // 2. Cardholder Name Binding
    cardNameInput.addEventListener('input', (e) => {
        const val = e.target.value.toUpperCase();
        cardNameDisp.textContent = val === '' ? 'YOUR NAME' : val;
    });

    // 3. Expiry Date format (adding slash /)
    cardExpInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formattedValue = '';

        if (value.length > 2) {
            formattedValue = value.substring(0, 2) + '/' + value.substring(2, 4);
        } else {
            formattedValue = value;
        }

        e.target.value = formattedValue;
        cardExpDisp.textContent = formattedValue === '' ? 'MM/YY' : formattedValue;
    });

    // 4. CVV display update
    cardCvvInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        e.target.value = value;
        
        cardCvvDisp.textContent = value === '' ? '•••' : value;
    });

    // 5. Rotate credit card to show CVV signature strip on input focus
    cardCvvInput.addEventListener('focus', () => {
        creditCard.classList.add('flipped');
    });

    cardCvvInput.addEventListener('blur', () => {
        creditCard.classList.remove('flipped');
    });

    // ========================================================
    // ORDER CONFIRMATION MODAL & VALIDATORS
    // ========================================================
    const finalCheckoutBtn = document.getElementById('final-checkout-btn');
    const successModal = document.getElementById('success-modal');
    const modalOrderTotal = document.getElementById('modal-order-total');
    const closeModalBtn = document.getElementById('close-modal-btn');

    finalCheckoutBtn.addEventListener('click', (e) => {
        e.preventDefault();

        // Forms checks
        const formBilling = document.getElementById('form-billing');
        const formPayment = document.getElementById('form-payment');

        const inputs = [...formBilling.querySelectorAll('input'), ...formPayment.querySelectorAll('input')];
        let isValid = true;

        inputs.forEach(input => {
            if (!input.checkValidity() || input.value.trim() === '') {
                input.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                input.style.borderColor = 'var(--glass-border)';
            }
        });

        if (isValid) {
            // Success
            modalOrderTotal.textContent = summaryTotal.textContent;
            successModal.classList.add('show');
        } else {
            // Alert user
            alert('Please check and fill in all billing & credit card inputs.');
        }
    });

    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
        
        // Reset everything
        cart = [];
        updateCartUi();
        
        document.getElementById('form-billing').reset();
        document.getElementById('form-payment').reset();
        
        cardNumDisp.textContent = '•••• •••• •••• ••••';
        cardNameDisp.textContent = 'YOUR NAME';
        cardExpDisp.textContent = 'MM/YY';
        cardCvvDisp.textContent = '•••';

        navigateToTab('home');
    });
    
    // Logo Click returns to Home
    document.getElementById('logo-home').addEventListener('click', () => {
        navigateToTab('home');
    });
});
