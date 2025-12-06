// Main JavaScript file for GroceryShopping

// Data storage keys
const STORAGE_KEYS = {
    CATEGORIES: 'grocery_categories',
    PRODUCTS: 'grocery_products',
    ORDERS: 'grocery_orders',
    CART: 'grocery_cart',
    USER: 'grocery_user',
    ADMIN_AUTH: 'grocery_admin_auth'
};

// Embedded data as fallback (to avoid CORS issues with file:// protocol)
const EMBEDDED_CATEGORIES = [
  {
    "id": "rice-grains",
    "name": "Rice & Grains",
    "icon": "images/categories/rice-grains.jpg",
    "description": "Raw rice, basmati rice, wheat flour and more"
  },
  {
    "id": "salt-sugar",
    "name": "Salt & Sugar",
    "icon": "images/categories/salt-sugar.jpg",
    "description": "Iodized salt, rock salt, sugar"
  },
  {
    "id": "spices-powders",
    "name": "Spices & Powders",
    "icon": "images/categories/spices-powders.jpg",
    "description": "Pepper, turmeric, chilli powder"
  },
  {
    "id": "masalas",
    "name": "Masalas",
    "icon": "images/categories/masalas.jpg",
    "description": "Garam masala, sambar powder"
  },
  {
    "id": "pulses-dal",
    "name": "Pulses & Dal",
    "icon": "images/categories/pulses-dal.jpg",
    "description": "Toor dal, urad dal"
  },
  {
    "id": "oils-ghee",
    "name": "Oils & Ghee",
    "icon": "images/categories/oils-ghee.jpg",
    "description": "Sunflower oil, coconut oil"
  },
  {
    "id": "essentials-addons",
    "name": "Essentials & Add-ons",
    "icon": "images/categories/essentials-addons.jpg",
    "description": "Baking soda, vinegar"
  },
  {
    "id": "instant-cooking",
    "name": "Instant Cooking Items",
    "icon": "images/categories/instant-cooking.jpg",
    "description": "Noodles masala"
  },
  {
    "id": "pickles-pastes",
    "name": "Pickles & Pastes",
    "icon": "images/categories/pickles-pastes.jpg",
    "description": "Ginger-garlic paste"
  },
  {
    "id": "dry-fruits-nuts",
    "name": "Dry Fruits & Nuts",
    "icon": "images/categories/dry-fruits-nuts.jpg",
    "description": "Cashews, almonds"
  }
];

const EMBEDDED_PRODUCTS = [
  {
    "id": "p1",
    "name": "Basmati Rice",
    "categoryId": "rice-grains",
    "price": 145.00,
    "image": "images/products/basmati-rice.jpg",
    "description": "Premium quality basmati rice, long grain and aromatic - 1kg pack",
    "stock": 50,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p2",
    "name": "Raw Rice",
    "categoryId": "rice-grains",
    "price": 55.00,
    "image": "images/products/raw-rice.jpg",
    "description": "High quality raw rice for daily cooking - 1kg pack",
    "stock": 100,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p3",
    "name": "Aashirvaad Wheat Flour",
    "categoryId": "rice-grains",
    "price": 42.00,
    "image": "images/products/wheat-flour.jpg",
    "description": "Aashirvaad Whole Wheat Flour (atta) - 1kg pack",
    "stock": 75,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p4",
    "name": "Iodized Salt",
    "categoryId": "salt-sugar",
    "price": 18.00,
    "image": "images/products/salt.jpg",
    "description": "Pure iodized salt for healthy cooking - 1kg pack",
    "stock": 200,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p5",
    "name": "Rock Salt",
    "categoryId": "salt-sugar",
    "price": 35.00,
    "image": "images/products/rock-salt.jpg",
    "description": "Natural rock salt (sendha namak) - 500g pack",
    "stock": 50,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p6",
    "name": "Sugar",
    "categoryId": "salt-sugar",
    "price": 48.00,
    "image": "images/products/sugar.jpg",
    "description": "Pure white crystal sugar - 1kg pack",
    "stock": 150,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p7",
    "name": "Black Pepper",
    "categoryId": "spices-powders",
    "price": 320.00,
    "image": "images/products/black-pepper.jpg",
    "description": "Whole black pepper corns - 100g pack",
    "stock": 60,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p8",
    "name": "Turmeric Powder",
    "categoryId": "spices-powders",
    "price": 180.00,
    "image": "images/products/turmeric-powder.jpg",
    "description": "Pure turmeric powder (haldi) - 200g pack",
    "stock": 80,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p9",
    "name": "Chilli Powder",
    "categoryId": "spices-powders",
    "price": 150.00,
    "image": "images/products/chilli-powder.jpg",
    "description": "Spicy red chilli powder (lal mirch) - 200g pack",
    "stock": 70,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p10",
    "name": "Garam Masala",
    "categoryId": "masalas",
    "price": 95.00,
    "image": "images/products/garam-masala.jpg",
    "description": "Aromatic garam masala blend - 100g pack",
    "stock": 55,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p11",
    "name": "Sambar Powder",
    "categoryId": "masalas",
    "price": 85.00,
    "image": "images/products/sambar-powder.jpg",
    "description": "Traditional sambar masala - 200g pack",
    "stock": 65,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p12",
    "name": "Toor Dal",
    "categoryId": "pulses-dal",
    "price": 140.00,
    "image": "images/products/toor-dal.jpg",
    "description": "Premium toor dal (arhar dal) - 1kg pack",
    "stock": 90,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p13",
    "name": "Urad Dal",
    "categoryId": "pulses-dal",
    "price": 160.00,
    "image": "images/products/urad-dal.jpg",
    "description": "Whole urad dal (black gram) - 1kg pack",
    "stock": 75,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p14",
    "name": "Sunflower Oil",
    "categoryId": "oils-ghee",
    "price": 165.00,
    "image": "images/products/sunflower-oil.jpg",
    "description": "Pure sunflower cooking oil - 1 liter",
    "stock": 100,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p15",
    "name": "Coconut Oil",
    "categoryId": "oils-ghee",
    "price": 185.00,
    "image": "images/products/coconut-oil.jpg",
    "description": "Virgin coconut oil - 500ml",
    "stock": 60,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p16",
    "name": "Baking Soda",
    "categoryId": "essentials-addons",
    "price": 22.00,
    "image": "images/products/baking-soda.jpg",
    "description": "Pure baking soda - 200g pack",
    "stock": 120,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p17",
    "name": "Vinegar",
    "categoryId": "essentials-addons",
    "price": 35.00,
    "image": "images/products/vinegar.jpg",
    "description": "White vinegar - 500ml",
    "stock": 80,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p18",
    "name": "Noodles Masala",
    "categoryId": "instant-cooking",
    "price": 25.00,
    "image": "images/products/noodles-masala.jpg",
    "description": "Instant noodles masala mix - 50g pack",
    "stock": 150,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p19",
    "name": "Ginger-Garlic Paste",
    "categoryId": "pickles-pastes",
    "price": 55.00,
    "image": "images/products/ginger-garlic-paste.jpg",
    "description": "Fresh ginger-garlic paste - 200g jar",
    "stock": 70,
    "inStock": true,
    "featured": false
  },
  {
    "id": "p20",
    "name": "Cashews",
    "categoryId": "dry-fruits-nuts",
    "price": 850.00,
    "image": "images/products/cashews.jpg",
    "description": "Premium whole cashews (kaju) - 250g pack",
    "stock": 40,
    "inStock": true,
    "featured": true
  },
  {
    "id": "p21",
    "name": "Almonds",
    "categoryId": "dry-fruits-nuts",
    "price": 780.00,
    "image": "images/products/almonds.jpg",
    "description": "Premium whole almonds (badam) - 250g pack",
    "stock": 45,
    "inStock": true,
    "featured": true
  }
];

// Initialize data from JSON files (with fallback to embedded data)
async function initializeData() {
    try {
        let categories, products, orders = [];

        // Try to load categories from file, fallback to embedded data
        try {
            const categoriesResponse = await fetch('data/categories.json');
            if (categoriesResponse.ok) {
                categories = await categoriesResponse.json();
            } else {
                throw new Error('Failed to fetch categories.json');
            }
        } catch (error) {
            console.warn('Could not load categories.json, using embedded data:', error);
            categories = EMBEDDED_CATEGORIES;
        }

        // Try to load products from file, fallback to embedded data
        try {
            const productsResponse = await fetch('data/products.json');
            if (productsResponse.ok) {
                products = await productsResponse.json();
            } else {
                throw new Error('Failed to fetch products.json');
            }
        } catch (error) {
            console.warn('Could not load products.json, using embedded data:', error);
            products = EMBEDDED_PRODUCTS;
        }

        // Try to load orders from file
        try {
            const ordersResponse = await fetch('data/orders.json');
            if (ordersResponse.ok) {
                orders = await ordersResponse.json();
            }
        } catch (error) {
            console.warn('Could not load orders.json, using empty array:', error);
            orders = [];
        }

        // Store in localStorage if not already present
        if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
            localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
        }

        if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
        }

        if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
            localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        }

        // Initialize cart if not exists
        if (!localStorage.getItem(STORAGE_KEYS.CART)) {
            localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
        }
    } catch (error) {
        console.error('Error initializing data:', error);
        // Use embedded data as last resort
        if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
            localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(EMBEDDED_CATEGORIES));
        }
        if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(EMBEDDED_PRODUCTS));
        }
        if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
            localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
        }
        if (!localStorage.getItem(STORAGE_KEYS.CART)) {
            localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
        }
    }
}

// Get data from localStorage
function getCategories() {
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return data ? JSON.parse(data) : [];
}

function getProducts() {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
}

function getOrders() {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
}

function getCart() {
    const data = localStorage.getItem(STORAGE_KEYS.CART);
    return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = count;
    });
}

// Get product by ID
function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

// Get category by ID
function getCategoryById(id) {
    const categories = getCategories();
    return categories.find(c => c.id === id);
}

// Get products by category
function getProductsByCategory(categoryId) {
    const products = getProducts();
    return products.filter(p => p.categoryId === categoryId);
}

// Get featured products
function getFeaturedProducts() {
    const products = getProducts();
    return products.filter(p => p.featured);
}

// Search products
function searchProducts(query) {
    const products = getProducts();
    const lowerQuery = query.toLowerCase();
    return products.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
}

// Homepage functionality
function loadHomepage() {
    if (document.getElementById('categories-grid')) {
        loadCategories();
    }
    if (document.getElementById('featured-items')) {
        loadFeaturedProducts();
    }
    if (document.getElementById('search-input')) {
        setupSearch();
    }
}

function loadCategories() {
    const categories = getCategories();
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    grid.innerHTML = categories.map(category => `
        <a href="category.html?category=${category.id}" class="category-card">
            <img src="${category.icon}" alt="${category.name}" class="category-icon" onerror="this.src='https://via.placeholder.com/150?text=${encodeURIComponent(category.name)}'">
            <h3>${category.name}</h3>
        </a>
    `).join('');
}

function loadFeaturedProducts() {
    const products = getFeaturedProducts().slice(0, 6);
    const grid = document.getElementById('featured-items');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<p>No featured products available.</p>';
        return;
    }

    grid.innerHTML = products.map(product => `
        <a href="product-detail.html?id=${product.id}" class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300?text=${encodeURIComponent(product.name)}'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="price">₹${product.price.toFixed(2)}</p>
            </div>
        </a>
    `).join('');
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        const performSearch = () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `category.html?search=${encodeURIComponent(query)}`;
            }
        };

        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Category page functionality
function loadCategoryPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('category');
    const searchQuery = urlParams.get('search');

    let products = [];
    let pageTitle = 'All Products';

    if (searchQuery) {
        products = searchProducts(searchQuery);
        pageTitle = `Search Results: ${searchQuery}`;
    } else if (categoryId) {
        products = getProductsByCategory(categoryId);
        const category = getCategoryById(categoryId);
        if (category) {
            pageTitle = category.name;
        }
    } else {
        products = getProducts();
    }

    const titleElement = document.getElementById('category-title');
    if (titleElement) {
        titleElement.textContent = pageTitle;
    }

    const grid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');
    
    if (products.length === 0) {
        if (grid) grid.style.display = 'none';
        if (noProducts) noProducts.style.display = 'block';
        return;
    }

    if (noProducts) noProducts.style.display = 'none';
    if (grid) {
        grid.style.display = 'grid';
        renderProducts(products, grid);
    }

    // Setup sort
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const sorted = sortProducts(products, sortSelect.value);
            renderProducts(sorted, grid);
        });
    }

    // Setup filter
    const filterSearch = document.getElementById('filter-search');
    if (filterSearch) {
        filterSearch.addEventListener('input', () => {
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(filterSearch.value.toLowerCase())
            );
            if (filtered.length === 0) {
                if (grid) grid.style.display = 'none';
                if (noProducts) noProducts.style.display = 'block';
            } else {
                if (noProducts) noProducts.style.display = 'none';
                if (grid) {
                    grid.style.display = 'grid';
                    renderProducts(filtered, grid);
                }
            }
        });
    }
}

function sortProducts(products, sortBy) {
    const sorted = [...products];
    switch(sortBy) {
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        default:
            return sorted;
    }
}

function renderProducts(products, container) {
    if (!container) return;
    container.innerHTML = products.map(product => `
        <a href="product-detail.html?id=${product.id}" class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300?text=${encodeURIComponent(product.name)}'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="price">₹${product.price.toFixed(2)}</p>
                ${!product.inStock ? '<p style="color: red;">Out of Stock</p>' : ''}
            </div>
        </a>
    `).join('');
}

// Product detail page functionality
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'index.html';
        return;
    }

    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'index.html';
        return;
    }

    // Populate product details
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-image').alt = product.name;
    document.getElementById('product-price').textContent = `₹${product.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description || 'No description available.';

    const category = getCategoryById(product.categoryId);
    if (category) {
        document.getElementById('product-category').textContent = category.name;
    }

    const stockStatus = document.getElementById('stock-status');
    if (product.inStock) {
        stockStatus.textContent = `In Stock (${product.stock} available)`;
        stockStatus.className = 'stock-status in-stock';
    } else {
        stockStatus.textContent = 'Out of Stock';
        stockStatus.className = 'stock-status out-of-stock';
    }

    // Quantity controls
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');

    decreaseBtn.addEventListener('click', () => {
        const qty = parseInt(quantityInput.value) || 1;
        if (qty > 1) {
            quantityInput.value = qty - 1;
        }
    });

    increaseBtn.addEventListener('click', () => {
        const qty = parseInt(quantityInput.value) || 1;
        const maxQty = product.inStock ? product.stock : 1;
        if (qty < maxQty) {
            quantityInput.value = qty + 1;
        }
    });

    // Add to cart
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    addToCartBtn.addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value) || 1;
        if (product.inStock && quantity > 0 && quantity <= product.stock) {
            addToCart(productId, quantity);
            alert('Product added to cart!');
        } else {
            alert('Invalid quantity or product out of stock!');
        }
    });

    // Load related products
    loadRelatedProducts(product.categoryId, productId);
}

function loadRelatedProducts(categoryId, excludeId) {
    const related = getProductsByCategory(categoryId)
        .filter(p => p.id !== excludeId)
        .slice(0, 4);
    
    const grid = document.getElementById('related-products');
    if (!grid) return;

    if (related.length === 0) {
        grid.innerHTML = '<p>No related products available.</p>';
        return;
    }

    renderProducts(related, grid);
}

function addToCart(productId, quantity) {
    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }

    saveCart(cart);
}

// Order confirmation page
function loadOrderConfirmation() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');

    if (!orderId) {
        window.location.href = 'index.html';
        return;
    }

    const orders = getOrders();
    const order = orders.find(o => o.orderId === orderId);

    if (!order) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('order-id').textContent = orderId;

    const orderDetails = document.getElementById('order-details');
    orderDetails.innerHTML = `
        <h3>Order Details</h3>
        <p><strong>Date:</strong> ${new Date(order.timestamp).toLocaleString()}</p>
        <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        ${order.paymentMethod ? `<p><strong>Payment Method:</strong> ${order.paymentMethod}</p>` : ''}
        ${order.amountPaid && order.paymentMethod === 'Cash on Delivery' ? `
            <p><strong>Amount Paid:</strong> ₹${order.amountPaid.toFixed(2)}</p>
            ${order.change > 0 ? `<p><strong>Change:</strong> ₹${order.change.toFixed(2)}</p>` : ''}
        ` : ''}
        <h4>Items:</h4>
        <ul>
            ${order.items.map(item => `
                <li>${item.name} - Qty: ${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}</li>
            `).join('')}
        </ul>
    `;

    // Print bill functionality
    const printBtn = document.getElementById('print-bill-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    await initializeData();
    updateCartCount();

    // Route to appropriate page handler
    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        loadHomepage();
    } else if (path.includes('category.html')) {
        loadCategoryPage();
    } else if (path.includes('product-detail.html')) {
        loadProductDetail();
    } else if (path.includes('order-confirmation.html')) {
        loadOrderConfirmation();
    }
});

