// Admin Panel Functionality

const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Admin Login
function setupAdminLogin() {
    const loginForm = document.getElementById('admin-login-form');
    if (!loginForm) return;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('admin-username').value;
        const password = document.getElementById('admin-password').value;

        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
            window.location.href = 'admin.html';
        } else {
            alert('Invalid username or password!');
        }
    });
}

// Check admin authentication
function checkAdminAuth() {
    const isAuthenticated = localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
    if (!isAuthenticated && window.location.pathname.includes('admin.html')) {
        window.location.href = 'admin-login.html';
    }
}

// Admin Logout
function setupAdminLogout() {
    const logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
            window.location.href = 'admin-login.html';
        });
    }
}

// Admin Navigation
function setupAdminNavigation() {
    const menuItems = document.querySelectorAll('.admin-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            showAdminSection(section);
            
            // Update active state
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function showAdminSection(sectionId) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(`${sectionId}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Load section-specific data
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'categories':
            loadCategoriesAdmin();
            break;
        case 'products':
            loadProductsAdmin();
            break;
        case 'orders':
            loadOrdersAdmin();
            break;
    }
}

// Dashboard
function loadDashboard() {
    const products = getProducts();
    const categories = getCategories();
    const orders = getOrders();

    const totalRevenue = orders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + o.total, 0);

    document.getElementById('total-products').textContent = products.length;
    document.getElementById('total-categories').textContent = categories.length;
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('total-revenue').textContent = `₹${totalRevenue.toFixed(2)}`;
}

// Categories Management
function loadCategoriesAdmin() {
    const categories = getCategories();
    const list = document.getElementById('categories-list');
    if (!list) return;

    list.innerHTML = categories.map(category => `
        <div class="admin-item">
            <div class="admin-item-info">
                <img src="${category.icon}" alt="${category.name}" class="admin-item-image" onerror="this.src='https://via.placeholder.com/60?text=${encodeURIComponent(category.name)}'">
                <div>
                    <h3>${category.name}</h3>
                    <p>${category.description || ''}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="editCategory('${category.id}')">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteCategory('${category.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function setupCategoryModal() {
    const modal = document.getElementById('category-modal');
    const addBtn = document.getElementById('add-category-btn');
    const form = document.getElementById('category-form');
    const closeBtn = modal.querySelector('.close');

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            document.getElementById('category-modal-title').textContent = 'Add Category';
            form.reset();
            document.getElementById('category-id').value = '';
            modal.style.display = 'block';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };

    // Image file upload
    const iconFile = document.getElementById('category-icon-file');
    if (iconFile) {
        iconFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    document.getElementById('category-icon').value = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveCategory();
        });
    }
}

function saveCategory() {
    const id = document.getElementById('category-id').value;
    const name = document.getElementById('category-name').value;
    const description = document.getElementById('category-description').value;
    const icon = document.getElementById('category-icon').value;

    const categories = getCategories();

    if (id) {
        // Update existing
        const index = categories.findIndex(c => c.id === id);
        if (index !== -1) {
            categories[index] = { ...categories[index], name, description, icon };
        }
    } else {
        // Add new
        const newCategory = {
            id: 'cat-' + Date.now(),
            name,
            description,
            icon: icon || 'https://via.placeholder.com/150?text=' + encodeURIComponent(name)
        };
        categories.push(newCategory);
    }

    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    document.getElementById('category-modal').style.display = 'none';
    loadCategoriesAdmin();
    loadDashboard();
}

window.editCategory = function(categoryId) {
    const category = getCategoryById(categoryId);
    if (!category) return;

    document.getElementById('category-modal-title').textContent = 'Edit Category';
    document.getElementById('category-id').value = category.id;
    document.getElementById('category-name').value = category.name;
    document.getElementById('category-description').value = category.description || '';
    document.getElementById('category-icon').value = category.icon;
    document.getElementById('category-modal').style.display = 'block';
};

window.deleteCategory = function(categoryId) {
    if (!confirm('Are you sure you want to delete this category?')) return;

    const categories = getCategories();
    const filtered = categories.filter(c => c.id !== categoryId);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(filtered));
    loadCategoriesAdmin();
    loadDashboard();
};

// Products Management
function loadProductsAdmin() {
    const products = getProducts();
    const categories = getCategories();
    const list = document.getElementById('products-list');
    if (!list) return;

    list.innerHTML = products.map(product => {
        const category = getCategoryById(product.categoryId);
        return `
            <div class="admin-item">
                <div class="admin-item-info">
                    <img src="${product.image}" alt="${product.name}" class="admin-item-image" onerror="this.src='https://via.placeholder.com/60?text=${encodeURIComponent(product.name)}'">
                    <div>
                        <h3>${product.name}</h3>
                        <p>${category ? category.name : 'Uncategorized'} - ₹${product.price.toFixed(2)} - Stock: ${product.stock}</p>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editProduct('${product.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteProduct('${product.id}')">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function setupProductModal() {
    const modal = document.getElementById('product-modal');
    const addBtn = document.getElementById('add-product-btn');
    const form = document.getElementById('product-form');
    const closeBtn = modal.querySelector('.close');

    // Populate category dropdown
    const categorySelect = document.getElementById('product-category');
    if (categorySelect) {
        const categories = getCategories();
        categorySelect.innerHTML = '<option value="">Select Category</option>' +
            categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            document.getElementById('product-modal-title').textContent = 'Add Product';
            form.reset();
            document.getElementById('product-id').value = '';
            modal.style.display = 'block';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };

    // Image file upload
    const imageFile = document.getElementById('product-image-file');
    if (imageFile) {
        imageFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    document.getElementById('product-image').value = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
    }
}

function saveProduct() {
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const categoryId = document.getElementById('product-category').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const description = document.getElementById('product-description').value;
    const stock = parseInt(document.getElementById('product-stock').value);
    const image = document.getElementById('product-image').value;
    const featured = document.getElementById('product-featured').checked;

    const products = getProducts();

    if (id) {
        // Update existing
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name,
                categoryId,
                price,
                description,
                stock,
                image: image || products[index].image,
                featured,
                inStock: stock > 0
            };
        }
    } else {
        // Add new
        const newProduct = {
            id: 'p' + Date.now(),
            name,
            categoryId,
            price,
            description,
            stock,
            image: image || 'https://via.placeholder.com/300?text=' + encodeURIComponent(name),
            featured,
            inStock: stock > 0
        };
        products.push(newProduct);
    }

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    document.getElementById('product-modal').style.display = 'none';
    loadProductsAdmin();
    loadDashboard();
}

window.editProduct = function(productId) {
    const product = getProductById(productId);
    if (!product) return;

    document.getElementById('product-modal-title').textContent = 'Edit Product';
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-category').value = product.categoryId;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-description').value = product.description || '';
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-featured').checked = product.featured || false;
    document.getElementById('product-modal').style.display = 'block';
};

window.deleteProduct = function(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const products = getProducts();
    const filtered = products.filter(p => p.id !== productId);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    loadProductsAdmin();
    loadDashboard();
};

// Orders Management
function loadOrdersAdmin() {
    const orders = getOrders();
    const list = document.getElementById('orders-list');
    if (!list) return;

    if (orders.length === 0) {
        list.innerHTML = '<p>No orders yet.</p>';
        return;
    }

    list.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <div>
                    <h3>Order ${order.orderId}</h3>
                    <p>Date: ${new Date(order.timestamp).toLocaleString()}</p>
                </div>
                <div>
                    <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
                    <p><strong>Total: ₹${order.total.toFixed(2)}</strong></p>
                </div>
            </div>
            <div class="order-details-list">
                <h4>Items:</h4>
                ${order.items.map(item => `
                    <div class="order-detail-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
                ${order.address && order.address.line1 !== 'Not provided' ? `
                    <h4>Delivery Address:</h4>
                    <p>${order.address.line1}, ${order.address.line2 || ''}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}</p>
                ` : ''}
                ${order.paymentId ? `<p><strong>Payment ID:</strong> ${order.paymentId}</p>` : ''}
            </div>
        </div>
    `).reverse().join('');
}

// Initialize Admin Panel
if (document.getElementById('admin-login-form')) {
    document.addEventListener('DOMContentLoaded', () => {
        setupAdminLogin();
    });
}

if (document.getElementById('dashboard-section')) {
    document.addEventListener('DOMContentLoaded', () => {
        checkAdminAuth();
        setupAdminLogout();
        setupAdminNavigation();
        setupCategoryModal();
        setupProductModal();
        loadDashboard();
    });
}

