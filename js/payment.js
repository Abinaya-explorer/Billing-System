// Razorpay Payment Integration

// Note: Replace with your actual Razorpay key from https://razorpay.com
// For testing without Razorpay, the code will fall back to creating test orders
const RAZORPAY_KEY_ID = 'YOUR_RAZORPAY_KEY_ID'; // Replace with your actual Razorpay key

function initializePayment() {
    const payNowBtn = document.getElementById('pay-now-btn');
    if (!payNowBtn) return;

    payNowBtn.addEventListener('click', async () => {
        // Get cart and calculate total
        const cart = getCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            window.location.href = 'cart.html';
            return;
        }

        const summary = updateCartSummary();

        // Create order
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

        // Initialize Razorpay payment
        const options = {
            key: RAZORPAY_KEY_ID,
            amount: Math.round(summary.total * 100), // Amount in paise
            currency: 'INR',
            name: 'GroceryShopping',
            description: `Order ${order.orderId}`,
            handler: function(response) {
                // Payment successful
                order.paymentId = response.razorpay_payment_id;
                order.status = 'completed';
                completeOrder(order);
            },
            prefill: {
                name: 'Customer',
                email: 'customer@example.com',
                contact: ''
            },
            theme: {
                color: '#2c5530'
            },
            modal: {
                ondismiss: function() {
                    // Payment cancelled
                    console.log('Payment cancelled');
                }
            }
        };

        try {
            if (typeof Razorpay === 'undefined') {
                throw new Error('Razorpay SDK not loaded');
            }
            const razorpay = new Razorpay(options);
            razorpay.on('payment.failed', function(response) {
                alert('Payment failed. Please try again.');
                console.error('Payment failed:', response.error);
            });
            razorpay.open();
        } catch (error) {
            console.error('Razorpay error:', error);
            // Fallback: Create order without payment (for testing)
            if (confirm('Payment gateway not available. Create order without payment? (For testing only)')) {
                order.status = 'pending';
                order.paymentId = 'TEST_' + Date.now();
                completeOrder(order);
            }
        }
    });
}

function completeOrder(order) {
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

    // Redirect to confirmation page
    window.location.href = `order-confirmation.html?orderId=${order.orderId}`;
}

// Initialize payment on checkout page
if (document.getElementById('pay-now-btn')) {
    document.addEventListener('DOMContentLoaded', () => {
        initializePayment();
    });
}

