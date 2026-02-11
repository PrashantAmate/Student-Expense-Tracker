// --- 1. Define Data Accessors ---
function getCurrentSpent() {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    return transactions.reduce((sum, tx) => sum + tx.amount, 0);
}

// --- NEW FUNCTION: Calculate remaining days and total days in the current month ---
function calculateDaysRemaining() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed (Jan=0, Nov=10)
    
    // Get the last day of the current month by setting the date to the 0th day of the NEXT month
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    const currentDay = now.getDate();
    
    const daysRemaining = lastDayOfMonth - currentDay;
    
    return {
        daysRemaining: daysRemaining,
        totalDaysInMonth: lastDayOfMonth
    };
}
// --- END NEW FUNCTION ---

const defaultBudget = 15000; 
// Note: totalDaysInMonth and daysRemaining will be set inside calculateAndDisplayBudget

// --- 2. Get DOM Elements (No changes needed here) ---
const budgetInput = document.getElementById('monthly-budget-input');
const setBudgetBtn = document.querySelector('.set-budget-btn');
const spentAmountElem = document.getElementById('spent-amount');
const totalBudgetElems = document.querySelectorAll('.total-budget');
const remainingAmountElem = document.getElementById('remaining-amount');
const spentPercentElem = document.getElementById('spent-percent');
const statusPercentElem = document.getElementById('status-percent');
const progressBar = document.getElementById('progress-bar');
const daysRemainingElem = document.getElementById('days-remaining');
const dailyAvgElem = document.getElementById('daily-avg');
const dailyLimitElem = document.getElementById('daily-limit');
const statusMessage = document.querySelector('.status-message');


// --- 3. Core Calculation Logic ---
function calculateAndDisplayBudget(newBudget) {
    // Get dynamic day counts
    const { daysRemaining, totalDaysInMonth } = calculateDaysRemaining();
    
    const currentSpent = getCurrentSpent(); 
    const budget = parseFloat(newBudget) || 0; 
    
    const remaining = budget - currentSpent;
    const spentPercentage = (currentSpent / budget) * 100;
    
    // Days passed is total days minus remaining days
    const daysPassed = totalDaysInMonth - daysRemaining; 
    const isOverBudget = remaining < 0;

    // Daily Metrics
    // Use Math.max(1, ...) to prevent division by zero if the calculation is done on the first day
    const dailyAverageSpend = currentSpent / Math.max(1, daysPassed); 
    const recommendedDailyLimit = remaining / Math.max(1, daysRemaining);

    // Update HTML Elements
    totalBudgetElems.forEach(elem => elem.textContent = `₹${budget.toLocaleString('en-IN')}`);

    const progressWidth = Math.min(spentPercentage, 100); 
    progressBar.style.width = `${progressWidth}%`;
    spentPercentElem.textContent = `${progressWidth.toFixed(1)}%`;
    statusPercentElem.textContent = `${progressWidth.toFixed(1)}%`;

    spentAmountElem.textContent = `₹${currentSpent.toLocaleString('en-IN')}`;
    remainingAmountElem.textContent = `₹${Math.max(0, remaining).toLocaleString('en-IN')}`; 

    // --- UPDATE: Display the calculated days remaining ---
    daysRemainingElem.textContent = daysRemaining;
    
    dailyAvgElem.textContent = `₹${Math.round(dailyAverageSpend).toLocaleString('en-IN')}`;
    dailyLimitElem.textContent = `₹${Math.round(Math.max(0, recommendedDailyLimit)).toLocaleString('en-IN')}`;

    // Status Message Update (Using existing classes)
    if (isOverBudget) {
        statusMessage.className = 'status-message bg-red-600/30 border border-red-500/50';
        statusMessage.innerHTML = `⚠️ You are over budget! You've overspent by ₹${Math.abs(remaining).toLocaleString('en-IN')}.`;
    } else if (recommendedDailyLimit < dailyAverageSpend) {
        statusMessage.className = 'status-message bg-yellow-600/30 border border-yellow-500/50';
        statusMessage.innerHTML = `🚨 Warning! Your current spending rate is high. Try to stick to the recommended daily limit.`;
    } else {
        statusMessage.className = 'status-message bg-green-600/30 border border-green-500/50';
        statusMessage.innerHTML = `✅ Great job! You've spent ${progressWidth.toFixed(1)}% of your monthly budget. You are on track!`;
    }
}


// --- 4. Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Load budget from storage or use default
    budgetInput.value = localStorage.getItem('monthlyBudget') || defaultBudget;
    calculateAndDisplayBudget(budgetInput.value);
});

setBudgetBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    const newBudget = budgetInput.value;
    localStorage.setItem('monthlyBudget', newBudget); 
    calculateAndDisplayBudget(newBudget);
});