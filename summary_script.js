// --- 1. Core Data Access and Processing ---

// Utility function to load and process data
function getSummaryData() {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    
    // Object to hold aggregated data { 'Food': 5000, 'Travel': 1200, ... }
    const categoryTotals = {};
    let totalSpent = 0;

    // 1a. Aggregate expenses by category and calculate total spent
    transactions.forEach(tx => {
        const category = tx.category;
        const amount = tx.amount;
        
        categoryTotals[category] = (categoryTotals[category] || 0) + amount;
        totalSpent += amount;
    });

    // 1b. Map colors for consistent display across list and chart
    const categoryColorMap = {
        'Food': { color: '#ef4444', hoverColor: '#f87171' },
        'Travel': { color: '#3b82f6', hoverColor: '#60a5fa' },
        'Stationery': { color: '#8b5cf6', hoverColor: '#a78bfa' },
        'Entertainment': { color: '#f59e0b', hoverColor: '#fbbf24' },
        'Books': { color: '#10b981', hoverColor: '#34d399' },
        'Fees': { color: '#f472b6', hoverColor: '#f9a8d4' }, // New color for Fees
        'Other': { color: '#a1a1aa', hoverColor: '#d4d4d8' },
    };

    // 1c. Create the final structured data array for rendering
    const categoryData = Object.keys(categoryTotals).map(category => ({
        name: category,
        amount: categoryTotals[category],
        ...categoryColorMap[category] || categoryColorMap['Other'] // Use mapped color or default to Other
    }));

    // Mock Data for Line Chart (since this requires tracking over months, we keep it simple)
    const trendData = {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        // Assuming current total spent is for November.
        expenses: [7800, 9100, 8500, 10200, 8450, totalSpent] 
    };

    return { categoryData, totalSpent, trendData };
}

// --- 2. Utilities ---
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
}

// Global Chart Defaults
Chart.defaults.color = 'white';
Chart.defaults.font.family = 'sans-serif';

// --- 3. Render Breakdown List ---
function renderCategoryBreakdown(data, totalSpent) {
    const listContainer = document.getElementById('category-breakdown-list');
    listContainer.innerHTML = ''; 

    data.sort((a, b) => b.amount - a.amount); // Sort by highest amount first

    data.forEach(item => {
        const percentage = ((item.amount / totalSpent) * 100).toFixed(1);
        
        const itemHTML = `
            <div class="category-item">
                <div class="category-info">
                    <span class="category-color" style="background-color: ${item.color};"></span>
                    <span>${item.name}</span>
                    <span class="category-percentage">${percentage}%</span>
                </div>
                <div class="category-amount">
                    ${formatCurrency(item.amount)}
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', itemHTML);
    });
    
    // Add a total row at the bottom
    const totalHTML = `
        <div class="category-item" style="font-weight: bold; border-top: 2px solid rgba(255, 255, 255, 0.3); margin-top: 10px;">
            <div class="category-info">
                <span>Total Expenses</span>
            </div>
            <div class="category-amount">
                ${formatCurrency(totalSpent)}
            </div>
        </div>
    `;
    listContainer.insertAdjacentHTML('beforeend', totalHTML);
}

// --- 4. Chart Rendering Functions ---

function createLineChart(trendData) {
    const ctx = document.getElementById('monthlyTrendChart');
    if (!ctx) return;

    // Destroy existing chart instance if it exists (important for updates)
    if (Chart.getChart(ctx)) {
        Chart.getChart(ctx).destroy();
    }

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: trendData.labels,
            datasets: [{
                label: 'Monthly Spending (₹)',
                data: trendData.expenses,
                borderColor: '#a855f7',
                backgroundColor: 'rgba(168, 85, 247, 0.2)',
                tension: 0.4,
                fill: true,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'white' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'white' }
                }
            },
            plugins: {
                legend: { labels: { color: 'white' } }
            }
        }
    });
}

function createPieChart(categoryData) {
    const ctx = document.getElementById('categoryPieChart');
    if (!ctx) return;
    
    // Destroy existing chart instance if it exists
    if (Chart.getChart(ctx)) {
        Chart.getChart(ctx).destroy();
    }

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categoryData.map(d => d.name),
            datasets: [{
                data: categoryData.map(d => d.amount),
                backgroundColor: categoryData.map(d => d.color),
                hoverBackgroundColor: categoryData.map(d => d.hoverColor),
                borderWidth: 2,
                borderColor: 'rgba(255, 255, 255, 0.8)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { color: 'white' } },
                title: { display: false }
            }
        }
    });
}


// --- 5. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const { categoryData, totalSpent, trendData } = getSummaryData();
    
    renderCategoryBreakdown(categoryData, totalSpent);
    createLineChart(trendData);
    createPieChart(categoryData);
});