// Get error elements
let nameError = document.getElementById("name-error");
let phoneError = document.getElementById("phone-error");
let emailError = document.getElementById("email-error");
let messageError = document.getElementById("message-error");
let submitError = document.getElementById("submit-error");

// Success SVG icon
let succesmsg = `<svg class="valid" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<path fill="green" d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm84.4-299.3c7-11.2 3.6-26-7.6-33.1s-26-3.6-33.1 7.6l-61.4 98.3-27-36c-8-10.6-23-12.8-33.6-4.8s-12.8 23-4.8 33.6l48 64c4.7 6.3 12.3 9.9 20.2 9.6s15.1-4.5 19.3-11.3l80-128z"/>
</svg>`;

// Real-time validation functions
function validateName() {
    let name = document.getElementById("contact-name").value.trim();
    if (name.length === 0) {
        nameError.innerHTML = "Name is required";
        return false;
    }
    if (!/^[A-Za-z]+(\s[A-Za-z]+)+$/.test(name)) {
        nameError.innerHTML = "Write full name (first and last)";
        return false;
    }
    nameError.innerHTML = succesmsg;
    return true;
}

function validatePhone() {
    let phone = document.getElementById("contact-phone").value.trim();
    if (phone.length === 0) {
        phoneError.innerHTML = "Phone number is required";
        return false;
    }
    if (!/^\d{10}$/.test(phone)) {
        phoneError.innerHTML = "Phone number must be 10 digits";
        return false;
    }
    phoneError.innerHTML = succesmsg;
    return true;
}

function validateEmail() {
    let email = document.getElementById("contact-email").value.trim();
    if (email.length === 0) {
        emailError.innerHTML = "Email is required";
        return false;
    }
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.innerHTML = "Email is invalid";
        return false;
    }
    emailError.innerHTML = succesmsg;
    return true;
}

function validateMessage() {
    let message = document.getElementById("contact-message").value.trim();
    let required = 30;
    let left = required - message.length;
    if (left > 0) {
        messageError.innerHTML = `${left} more characters required`;
        return false;
    }
    messageError.innerHTML = succesmsg;
    return true;
}

// Form validation on submit
function validateForm() {
    if (!validateName() || !validatePhone() || !validateEmail() || !validateMessage()) {
        submitError.style.display = "block";
        submitError.style.color = "red";
        submitError.innerHTML = "Please fix errors before submitting";
        setTimeout(() => submitError.style.display = "none", 3000);
        return false;
    }

    submitError.style.display = "block";
    submitError.style.color = "green";
    submitError.innerHTML = "Form submitted successfully!";

    // ✅ RESET FORM AFTER 5 SECONDS
    setTimeout(() => {
        document.getElementById("contact-form").reset();

        // clear validation icons & messages
        nameError.innerHTML = "";
        phoneError.innerHTML = "";
        emailError.innerHTML = "";
        messageError.innerHTML = "";
        submitError.innerHTML = "";

    }, 5000);

    return false; // prevent page reload
}


// Attach real-time validation to input fields
document.getElementById("contact-name").addEventListener("keyup", validateName);
document.getElementById("contact-phone").addEventListener("keyup", validatePhone);
document.getElementById("contact-email").addEventListener("keyup", validateEmail);
document.getElementById("contact-message").addEventListener("keyup", validateMessage);

// Attach submit event
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload
    validateForm();
});

