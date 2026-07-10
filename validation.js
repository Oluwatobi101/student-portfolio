// Grab the form element selector interface
const contactForm = document.getElementById('portfolio-contact-form');

// Listen specifically for the form submit click event action
contactForm.addEventListener('submit', function(event) {
    
    // Select individual input elements fields
    const fullName = document.getElementById('user-name').value.trim();
    const emailAddress = document.getElementById('user-email').value.trim();
    const phoneNumber = document.getElementById('user-phone').value.trim();
    const userMessage = document.getElementById('user-message').value.trim();

    // Regular expression syntax pattern used to evaluate simple email configurations
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check 1: Ensure no structural fields are completely empty
    if (fullName === "" || emailAddress === "" || phoneNumber === "" || userMessage === "") {
        alert("Submission blocked: All input boxes must be filled out completely.");
        event.preventDefault(); // Stop form submission entirely
        return;
    }

    // Check 2: Evaluate matching characters for standard email layout patterns
    if (!emailPattern.test(emailAddress)) {
        alert("Submission blocked: Please enter a properly formatted email address.");
        event.preventDefault();
        return;
    }

    // Check 3: Loops through characters to check if any text strings exist inside numbers fields
    // Loop checks character entries individually matching the assignment digit restrictions
    let inputIsOnlyDigits = true;
    for (let i = 0; i < phoneNumber.length; i++) {
        if (phoneNumber[i] < '0' || phoneNumber[i] > '9') {
            inputIsOnlyDigits = false;
            break;
        }
    }

    if (!inputIsOnlyDigits) {
        alert("Submission blocked: Your phone number column must contain only numbers.");
        event.preventDefault();
        return;
    }

    // If all validation passes without getting blocked by event preventions
    alert("Form submitted successfully! Thank you for reaching out.");
});