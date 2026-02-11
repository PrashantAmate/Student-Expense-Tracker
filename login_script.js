// Function to toggle between Login and Signup forms (No changes needed here)
function toggleForm(formType) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (formType === 'signup') {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    }
}

// Function to handle successful login/signup and persist profile data
function handleSuccess(action, name, email, college = "") {
    
    // --- Profile Persistence Logic ---
    const storedProfile = localStorage.getItem('userProfile');
    let currentProfile = storedProfile ? JSON.parse(storedProfile) : null;
    
    const newProfileData = {
        // Use provided values, fallback to stored/default for others
        name: name,
        email: email,
        college: college || (currentProfile ? currentProfile.college : "N/A"),
        // MemberSince should only be set on the very first creation (Sign Up)
        memberSince: currentProfile ? currentProfile.memberSince : 'Today', 
    };

    localStorage.setItem('userProfile', JSON.stringify(newProfileData));
    
    alert(`${action} successful! Welcome, ${name}!`);
    
    // Redirect to the main application dashboard
    window.location.href = 'home.html'; 
}


// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Login Form Submission (MOCK AUTHENTICATION)
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        if (email && password) {
            
            // MOCK LOGIN: For a clone, we assume the user is valid. 
            // We load the saved profile or mock a new one.
            const storedProfile = JSON.parse(localStorage.getItem('userProfile'));
            
            const loginName = storedProfile ? storedProfile.name : "New User";
            const loginCollege = storedProfile ? storedProfile.college : "";
            
            handleSuccess("Login", loginName, email, loginCollege);
            
        } else {
            alert("Please enter both email and password.");
        }
    });

    // 2. Sign Up Form Submission (MOCK ACCOUNT CREATION)
    document.getElementById('signup-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const college = document.getElementById('signup-college').value;

        if (name && email && password) {
            // On successful signup, save the new details
            handleSuccess("Signup", name, email, college);
        } else {
            alert("Please fill in the required fields (Name, Email, Password).");
        }
    });
});