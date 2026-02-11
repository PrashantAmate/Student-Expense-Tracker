// Function to load data from localStorage or return default mock data
function loadTransactions() {
    const storedData = localStorage.getItem('transactions');
    if (storedData) {
        return JSON.parse(storedData);
    }
    
    // Default initial mock transactions
    return [
        { desc: "Hostel Mess - Dinner", category: "Food", date: "Oct 30, 2025", amount: 120 },
        { desc: "Auto to College", category: "Travel", date: "Oct 30, 2025", amount: 80 },
        { desc: "Photocopy - Notes", category: "Stationery", date: "Oct 29, 2025", amount: 50 },
        { desc: "Movie Ticket - PVR", category: "Entertainment", date: "Oct 28, 2025", amount: 250 },
        { desc: "Canteen - Snacks", category: "Food", date: "Oct 28, 2025", amount: 85 },
        { desc: "Textbooks", category: "Books", date: "Oct 27, 2025", amount: 450 },
    ];
}

document.getElementById('add-expense-form').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('date').value;

    if (amount > 0 && category && description && date) {
        
        const newTransaction = {
            desc: description, 
            category: category, 
            amount: amount, 
            date: date 
        };

        let transactions = loadTransactions();
        transactions.unshift(newTransaction); 

        // Save the updated list to Local Storage
        localStorage.setItem('transactions', JSON.stringify(transactions));
        
        alert(`Expense Added: ${description} (₹${amount}). Redirecting to Home...`);
        e.target.reset();
        
        window.location.href = 'home.html'; 
        
    } else {
        alert("Please enter a valid amount and fill in all required fields.");
    }
});

// INITIAL SETUP: Save the default transactions if storage is empty
if (!localStorage.getItem('transactions')) {
    localStorage.setItem('transactions', JSON.stringify(loadTransactions()));
}