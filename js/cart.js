// Cart functionality

function loadCart() {
    const cart = getCart();
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCart = document.getElementById('empty-cart');
    const proceedBtn = document.getElementById('proceed-checkout-btn');

    if (cart.length === 0) {
        if (cartItemsList) cartItemsList.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (proceedBtn) proceedBtn.disabled = true;
        updateCartSummary(0, 0, 0);
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemsList) {
        cartItemsList.style.display = 'block';
        cartItemsList.innerHTML = cart.map(item => {
            const product = getProductById(item.productId);
            if (!product) return '';

            return `
                <div class="cart-item" data-product-id="${item.productId}">
                    <img src="${product.image}" alt="${product.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/300?text=${encodeURIComponent(product.name)}'">
                    <div class="cart-item-info">
                        <h3 class="cart-item-name">${product.name}</h3>
                        <p class="cart-item-price">₹${product.price.toFixed(2)}</p>
                        <div class="cart-item-actions">
                            <button onclick="updateCartQuantity('${item.productId}', -1)">-</button>
                            <span>Qty: ${item.quantity}</span>
                            <button onclick="updateCartQuantity('${item.productId}', 1)">+</button>
                            <button class="remove-item" onclick="removeFromCart('${item.productId}')">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    if (proceedBtn) proceedBtn.disabled = false;
    updateCartSummary();
}

function updateCartQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(i => i.productId === productId);
    
    if (!item) return;

    const product = getProductById(productId);
    if (!product) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    if (item.quantity > product.stock) {
        alert(`Only ${product.stock} items available in stock!`);
        item.quantity = product.stock;
    }

    saveCart(cart);
    loadCart();
}

function removeFromCart(productId) {
    const cart = getCart();
    const filtered = cart.filter(item => item.productId !== productId);
    saveCart(filtered);
    loadCart();
}

function updateCartSummary() {
    const cart = getCart();
    let subtotal = 0;

    cart.forEach(item => {
        const product = getProductById(item.productId);
        if (product) {
            subtotal += product.price * item.quantity;
        }
    });

    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `₹${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;

    // Update checkout summary if on checkout page
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutTotal = document.getElementById('checkout-total');

    if (checkoutSubtotal) checkoutSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `₹${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `₹${total.toFixed(2)}`;

    return { subtotal, tax, total };
}

function loadCheckoutItems() {
    const cart = getCart();
    const checkoutItems = document.getElementById('checkout-items');

    if (!checkoutItems) return;

    checkoutItems.innerHTML = cart.map(item => {
        const product = getProductById(item.productId);
        if (!product) return '';

        return `
            <div class="checkout-item">
                <span>${product.name} x ${item.quantity}</span>
                <span>₹${(product.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    updateCartSummary();
}

// Make functions global for onclick handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// Payment method and change calculator functionality
function setupPaymentMethod() {
    const paymentOptions = document.querySelectorAll('input[name="payment-method"]');
    const changeCalculator = document.getElementById('change-calculator');
    const amountPaidInput = document.getElementById('amount-paid');
    const changeAmountEl = document.getElementById('change-amount');

    paymentOptions.forEach(option => {
        option.addEventListener('change', (e) => {
            if (e.target.value === 'cod') {
                if (changeCalculator) changeCalculator.classList.add('active');
            } else {
                if (changeCalculator) changeCalculator.classList.remove('active');
                if (amountPaidInput) amountPaidInput.value = '';
                if (changeAmountEl) changeAmountEl.textContent = '₹0.00';
            }
        });
    });

    // Change calculator
    if (amountPaidInput) {
        amountPaidInput.addEventListener('input', calculateChange);
    }

    // Show calculator if COD is selected by default
    const codOption = document.querySelector('input[value="cod"]');
    if (codOption && codOption.checked && changeCalculator) {
        changeCalculator.classList.add('active');
    }
}

function calculateChange() {
    const amountPaidInput = document.getElementById('amount-paid');
    const changeAmountEl = document.getElementById('change-amount');
    const summary = updateCartSummary();

    if (!amountPaidInput || !changeAmountEl) return;

    const amountPaid = parseFloat(amountPaidInput.value) || 0;
    const total = summary.total;
    const change = amountPaid - total;

    if (change < 0) {
        changeAmountEl.textContent = `₹${Math.abs(change).toFixed(2)} (Short)`;
        changeAmountEl.style.color = 'var(--error-color)';
    } else if (change === 0) {
        changeAmountEl.textContent = '₹0.00 (Exact)';
        changeAmountEl.style.color = 'var(--success-color)';
    } else {
        changeAmountEl.textContent = `₹${change.toFixed(2)}`;
        changeAmountEl.style.color = 'var(--accent-color)';
    }
}

// PDF Export functionality
function exportBillAsPDF() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const summary = updateCartSummary();
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Bill Header
    doc.setFontSize(20);
    doc.setTextColor(44, 85, 48); // Primary color
    doc.text('GroceryShopping', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('From spices to staples – everything you need to cook!', 105, 28, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 40);
    doc.text(`Bill No: BILL${Date.now()}`, 20, 47);

    // Line separator
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 52, 190, 52);

    // Items table header
    let yPos = 60;
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('Items', 20, yPos);
    doc.text('Qty', 100, yPos);
    doc.text('Price', 130, yPos);
    doc.text('Total', 160, yPos);

    yPos += 8;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);
    yPos += 5;

    // Items list
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    cart.forEach(item => {
        const product = getProductById(item.productId);
        if (!product) return;

        const itemTotal = product.price * item.quantity;
        
        // Check if we need a new page
        if (yPos > 270) {
            doc.addPage();
            yPos = 20;
        }

        doc.text(product.name.substring(0, 35), 20, yPos);
        doc.text(item.quantity.toString(), 100, yPos);
        doc.text(`₹${product.price.toFixed(2)}`, 130, yPos);
        doc.text(`₹${itemTotal.toFixed(2)}`, 160, yPos);
        yPos += 7;
    });

    // Summary section
    yPos += 5;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);
    yPos += 10;

    doc.setFontSize(10);
    doc.text(`Subtotal:`, 130, yPos);
    doc.text(`₹${summary.subtotal.toFixed(2)}`, 160, yPos);
    yPos += 7;

    doc.text(`Tax (5%):`, 130, yPos);
    doc.text(`₹${summary.tax.toFixed(2)}`, 160, yPos);
    yPos += 7;

    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(44, 85, 48);
    doc.text(`Total Amount:`, 130, yPos);
    doc.text(`₹${summary.total.toFixed(2)}`, 160, yPos);

    // Payment method
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    if (paymentMethod) {
        yPos += 10;
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.setTextColor(0, 0, 0);
        doc.text(`Payment Method: ${paymentMethod.value === 'cod' ? 'Cash on Delivery' : 'Online Payment'}`, 20, yPos);
        
        if (paymentMethod.value === 'cod') {
            const amountPaid = parseFloat(document.getElementById('amount-paid')?.value) || 0;
            if (amountPaid > 0) {
                yPos += 7;
                doc.text(`Amount Paid: ₹${amountPaid.toFixed(2)}`, 20, yPos);
                const change = amountPaid - summary.total;
                if (change > 0) {
                    yPos += 7;
                    doc.text(`Change: ₹${change.toFixed(2)}`, 20, yPos);
                }
            }
        }
    }

    // Footer
    yPos = 280;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);
    yPos += 8;
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for shopping with GroceryShopping!', 105, yPos, { align: 'center' });

    // Save PDF
    doc.save(`GroceryBill_${Date.now()}.pdf`);
}

// Place order function
function placeOrder() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    const summary = updateCartSummary();

    if (paymentMethod && paymentMethod.value === 'online') {
        // Redirect to checkout for online payment
        window.location.href = 'checkout.html';
        return;
    }

    // Cash on Delivery - Create order directly
    const order = {
        orderId: 'ORD' + Date.now(),
        userId: 'guest_' + Date.now(),
        items: cart.map(item => {
            const product = getProductById(item.productId);
            return {
                productId: item.productId,
                name: product.name,
                quantity: item.quantity,
                price: product.price
            };
        }),
        subtotal: summary.subtotal,
        tax: summary.tax,
        total: summary.total,
        paymentMethod: 'Cash on Delivery',
        amountPaid: parseFloat(document.getElementById('amount-paid')?.value) || summary.total,
        change: (parseFloat(document.getElementById('amount-paid')?.value) || summary.total) - summary.total,
        address: {
            line1: 'Not provided',
            line2: '',
            city: 'Not provided',
            state: 'Not provided',
            pincode: 'Not provided'
        },
        status: 'pending',
        timestamp: Date.now(),
        date: new Date().toISOString().split('T')[0]
    };

    // Save order
    const orders = getOrders();
    orders.push(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));

    // Update product stock
    const products = getProducts();
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
            product.stock -= item.quantity;
            if (product.stock <= 0) {
                product.inStock = false;
            }
        }
    });
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));

    // Clear cart
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));

    // Redirect to order confirmation
    window.location.href = `order-confirmation.html?orderId=${order.orderId}`;
}

// Initialize cart page
if (document.getElementById('cart-items-list')) {
    document.addEventListener('DOMContentLoaded', () => {
        loadCart();
        setupPaymentMethod();
        
        const proceedBtn = document.getElementById('proceed-checkout-btn');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', placeOrder);
        }

        const exportBtn = document.getElementById('export-bill-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', exportBillAsPDF);
        }
    });
}

// Initialize checkout page
if (document.getElementById('checkout-items')) {
    document.addEventListener('DOMContentLoaded', () => {
        loadCheckoutItems();
    });
}

