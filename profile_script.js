// --- 1. Core Data Access and Defaults ---
const FALLBACK_PROFILE = {
    name: "Student User",
    college: "University Tech",
    email: "fallback@example.com",
    memberSince: "N/A",
    transactionCount: 0 // Will be overwritten
};

function loadProfile() {
    // Source of truth is what was saved during the last login/signup
    const storedProfile = localStorage.getItem('userProfile');
    let profile = storedProfile ? JSON.parse(storedProfile) : FALLBACK_PROFILE;
    
    // DYNAMICALLY GET TRANSACTION COUNT
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    profile.transactionCount = transactions.length;

    // Ensure the required fields are present even if storage was cleared
    if (!profile.name) {
        profile = { ...FALLBACK_PROFILE, ...profile };
    }

    return profile;
}

function updateProfileUI(profile) {
    // Update the static stats
    document.querySelector('.stat-box:nth-child(1) .stat-value').textContent = profile.memberSince;
    document.querySelector('.stat-box:nth-child(2) .stat-value').textContent = profile.transactionCount;
    
    // Update the input fields
    document.getElementById('name').value = profile.name;
    document.getElementById('college').value = profile.college || ''; 
    document.getElementById('email').value = profile.email;
}


document.addEventListener('DOMContentLoaded', () => {
    const editBtn = document.getElementById('edit-profile-btn');
    const formFields = document.querySelectorAll('#profile-form .info-field');
    const logoutBtn = document.getElementById('logout-btn');
    let isEditing = false;
    
    // Load the initial profile data and update the UI
    let currentProfile = loadProfile();
    updateProfileUI(currentProfile); 

    // Function to toggle edit mode and save data
    function toggleEditMode() {
        if (isEditing) {
            // --- SAVE LOGIC ---
            
            const newName = document.getElementById('name').value;
            const newCollege = document.getElementById('college').value;
            const newEmail = document.getElementById('email').value;

            // Update the current profile object
            currentProfile = {
                ...currentProfile, 
                name: newName,
                college: newCollege,
                email: newEmail
            };

            // Save the updated object back to Local Storage
            localStorage.setItem('userProfile', JSON.stringify(currentProfile));
            
            updateProfileUI(currentProfile);
            
            alert("Profile changes saved successfully!");
            
            // Transition out of editing mode
            editBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
            editBtn.style.backgroundImage = 'linear-gradient(to right, #a855f7, #ec4899)';
            isEditing = false;
            
        } else {
            // --- EDIT MODE ACTIVATION ---
            
            editBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
            editBtn.style.backgroundImage = 'linear-gradient(to right, #10b981, #34d399)';
            alert("Editing Mode: You can now change your Name, College, and Email.");
            isEditing = true;
        }

        // Toggle readonly state for form fields
        formFields.forEach(field => {
            field.readOnly = !isEditing;
            field.style.backgroundColor = isEditing ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)';
            field.style.border = isEditing ? '1px solid rgba(255, 255, 255, 0.5)' : 'none';
        });
    }

    editBtn.addEventListener('click', toggleEditMode);

    // Logout and redirect logic
    logoutBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to log out? All session data will be cleared.")) {
            // Clear all application data 
            localStorage.clear(); 
            alert("You have been logged out.");
            window.location.href = 'login.html'; 
        }
    });
});