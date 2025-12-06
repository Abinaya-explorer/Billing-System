// Sales Reports Functionality

function setupReports() {
    const generateBtn = document.getElementById('generate-report-btn');
    const exportBtn = document.getElementById('export-report-btn');
    const monthSelect = document.getElementById('report-month');

    // Populate month dropdown
    if (monthSelect) {
        const currentDate = new Date();
        for (let i = 0; i < 12; i++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
            const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
            const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const option = document.createElement('option');
            option.value = value;
            option.textContent = monthYear;
            if (i === 0) option.selected = true;
            monthSelect.appendChild(option);
        }
    }

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const month = monthSelect.value;
            if (month) {
                generateMonthlyReport(month);
            } else {
                alert('Please select a month!');
            }
        });
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const month = monthSelect.value;
            if (month) {
                exportReport(month);
            } else {
                alert('Please select a month!');
            }
        });
    }

    // Generate report for current month on load
    if (monthSelect && monthSelect.value) {
        generateMonthlyReport(monthSelect.value);
    }
}

function generateMonthlyReport(monthYear) {
    const orders = getOrders();
    const [year, month] = monthYear.split('-');

    // Filter orders for the selected month
    const monthOrders = orders.filter(order => {
        const orderDate = new Date(order.timestamp);
        return orderDate.getFullYear() == year && 
               (orderDate.getMonth() + 1) == parseInt(month) &&
               order.status === 'completed';
    });

    // Calculate statistics
    const totalOrders = monthOrders.length;
    const totalRevenue = monthOrders.reduce((sum, order) => sum + order.total, 0);
    const totalItems = monthOrders.reduce((sum, order) => 
        sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
    );

    // Product-wise sales
    const productSales = {};
    monthOrders.forEach(order => {
        order.items.forEach(item => {
            if (!productSales[item.productId]) {
                productSales[item.productId] = {
                    name: item.name,
                    quantity: 0,
                    revenue: 0
                };
            }
            productSales[item.productId].quantity += item.quantity;
            productSales[item.productId].revenue += item.price * item.quantity;
        });
    });

    // Display report
    const reportContent = document.getElementById('report-content');
    if (!reportContent) return;

    const monthName = new Date(year, parseInt(month) - 1, 1).toLocaleString('default', { month: 'long', year: 'numeric' });

    reportContent.innerHTML = `
        <h3>Sales Report for ${monthName}</h3>
        <div class="stats-grid" style="margin: 1.5rem 0;">
            <div class="stat-card">
                <h3>${totalOrders}</h3>
                <p>Total Orders</p>
            </div>
            <div class="stat-card">
                <h3>₹${totalRevenue.toFixed(2)}</h3>
                <p>Total Revenue</p>
            </div>
            <div class="stat-card">
                <h3>${totalItems}</h3>
                <p>Total Items Sold</p>
            </div>
            <div class="stat-card">
                <h3>₹${totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : '0.00'}</h3>
                <p>Average Order Value</p>
            </div>
        </div>
        <h4>Product-wise Sales</h4>
        <table class="report-table">
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Quantity Sold</th>
                    <th>Revenue</th>
                </tr>
            </thead>
            <tbody>
                ${Object.values(productSales)
                    .sort((a, b) => b.revenue - a.revenue)
                    .map(product => `
                        <tr>
                            <td>${product.name}</td>
                            <td>${product.quantity}</td>
                            <td>₹${product.revenue.toFixed(2)}</td>
                        </tr>
                    `).join('')}
            </tbody>
        </table>
        ${Object.keys(productSales).length === 0 ? '<p>No sales data for this month.</p>' : ''}
    `;

    // Store current report data for export
    window.currentReportData = {
        month: monthName,
        totalOrders,
        totalRevenue,
        totalItems,
        productSales: Object.values(productSales)
    };
}

function exportReport(monthYear) {
    if (!window.currentReportData) {
        alert('Please generate a report first!');
        return;
    }

    const data = window.currentReportData;
    const csv = [
        ['Sales Report for ' + data.month],
        [],
        ['Total Orders', data.totalOrders],
        ['Total Revenue', '₹' + data.totalRevenue.toFixed(2)],
        ['Total Items Sold', data.totalItems],
        ['Average Order Value', '₹' + (data.totalOrders > 0 ? (data.totalRevenue / data.totalOrders).toFixed(2) : '0.00')],
        [],
        ['Product-wise Sales'],
        ['Product Name', 'Quantity Sold', 'Revenue'],
        ...data.productSales.map(p => [p.name, p.quantity, '₹' + p.revenue.toFixed(2)])
    ].map(row => row.join(',')).join('\n');

    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-${monthYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Initialize reports
if (document.getElementById('reports-section')) {
    document.addEventListener('DOMContentLoaded', () => {
        setupReports();
    });
}



