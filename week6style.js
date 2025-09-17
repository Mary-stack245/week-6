// A simple function to clear all form error messages
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
        msg.textContent = '';
    });
}

// Function to validate the form
function validateForm() {
    // Clear previous errors before running new validation
    clearErrors();
    
    // Get form elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Get error message display elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');

    let isValid = true;

    // Validation for Name field
    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Name is required.';
        isValid = false;
    }

    // Validation for Email field using a simple regular expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
        emailError.textContent = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Validation for Password field
    if (passwordInput.value.trim() === '') {
        passwordError.textContent = 'Password is required.';
        isValid = false;
    } else if (passwordInput.value.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters long.';
        isValid = false;
    }

    return isValid;
}

// **Interactive Feature 1: Change Text on Button Click**
const changeTextBtn = document.getElementById('change-text-btn');
const dynamicText = document.getElementById('dynamic-text');

// Add an event listener to the button
changeTextBtn.addEventListener('click', () => {
    dynamicText.textContent = "The text has been changed dynamically!";
});


// **Interactive Feature 2: Toggle Visibility of an Element**
const toggleBtn = document.getElementById('toggle-btn');
const infoBox = document.getElementById('info-box');

// Add an event listener to the toggle button
toggleBtn.addEventListener('click', () => {
    // Use the .classList.toggle() method to add or remove the 'hidden' class
    infoBox.classList.toggle('hidden');
});


// **Form Validation and Event Handling**
const form = document.getElementById('assignment-form');

// Add an event listener for the form's submission
form.addEventListener('submit', (event) => {
    // Prevent the default form submission behavior
    event.preventDefault();

    // Run the custom validation function
    if (validateForm()) {
        // If the form is valid, you can submit it or perform other actions
        alert('Form submitted successfully! (This is a placeholder action)');
        form.reset(); // Optionally reset the form fields
    } else {
        // If validation fails, do nothing. The error messages are already displayed.
        alert('Please correct the errors in the form.');
    }
});