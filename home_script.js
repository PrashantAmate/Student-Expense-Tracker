// --- 1. Core Data Loading Function ---
function getExpenseData() {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    
    const totalExpenses = transactions.reduce((sum, tx) => sum + tx.amount, 0);

    const monthlyBudget = parseFloat(localStorage.getItem('monthlyBudget')) || 15000; 
    
    const remainingBalance = monthlyBudget - totalExpenses;
    
    const expenseChange = 12; // Mock constant

    return {
        totalExpenses: totalExpenses,
        expenseChange: expenseChange,
        monthlyBudget: monthlyBudget,
        remainingBalance: remainingBalance,
        transactions: transactions
    };
}

// --- 2. Utility Function to Format Currency ---
function formatCurrency(amount) {
    return `₹${Math.max(0, amount).toLocaleString('en-IN')}`;
}

// --- 3. Render Summary Cards ---
function renderSummary(data) {
    const remainingPercent = ((data.remainingBalance / data.monthlyBudget) * 100).toFixed(0);

    document.getElementById('total-expenses-value').textContent = formatCurrency(data.totalExpenses);
    document.getElementById('expense-change').textContent = `+${data.expenseChange}%`;

    document.getElementById('remaining-balance-value').textContent = formatCurrency(data.remainingBalance);
    
    const balanceDetail = document.querySelector('.remaining-balance .summary-detail');
    balanceDetail.innerHTML = `<i class="fas fa-arrow-down"></i> ${remainingPercent}% of ${formatCurrency(data.monthlyBudget)} budget remaining`;
}

// --- 4. Render Transaction List ---
function renderTransactions(transactions) {
    const listContainer = document.getElementById('transactions-list');
    listContainer.innerHTML = ''; 

    transactions.forEach(tx => {
        const categoryClass = `cat-${tx.category.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
        
        const txHTML = `
            <div class="transaction-item">
                <div class="transaction-details">
                    <h4>${tx.desc}</h4>
                    <p class="transaction-meta">
                        <span class="transaction-category ${categoryClass}">${tx.category}</span>
                        ${tx.date}
                    </p>
                </div>
                <div class="transaction-amount">
                    <span class="summary-value" style="font-size: 1rem; color: #ef4444;">${formatCurrency(tx.amount)}</span>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', txHTML);
    });
}

// --- 5. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const updatedData = getExpenseData();
    renderSummary(updatedData);
    renderTransactions(updatedData.transactions);
});