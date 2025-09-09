document.addEventListener('DOMContentLoaded', function() {
    console.log('Form validation script loaded');
    
    // Get the form and the submit button
    const form = document.getElementById('contactForm'); // Make sure your form has this ID
    const submitBtn = document.getElementById('submitBtn');

    // Example input fields
    const nameInput = document.getElementById('name');
    // const emailInput = document.getElementById('email');
    const phone = document.getElementById('phone');
    const service = document.getElementById('service');
    const message = document.getElementById('message');

    form.addEventListener('submit', function(event) {
        let isValid = true;
        let errors = [];

        // Simple validation
        if (!nameInput.value.trim()) {
            isValid = false;
            errors.push("Name is required.");
        }

        // if (!emailInput.value.trim() || !/\S+@\S+\.\S+/.test(emailInput.value)) {
        //     isValid = false;
        //     errors.push("A valid email is required.");
        // }

        else if (!phone.value.trim()) {
            isValid = false;
            errors.push("phone cannot be empty.");
        }
        else if (!phone.value.trim()) {
            isValid = false;
            errors.push("phone cannot be empty.");
        }
        else if (!service.value.trim()) {
            isValid = false;
            errors.push("service cannot be empty.");
        }
        else if (!message.value.trim()) {
            isValid = false;
            errors.push("message cannot be empty.");
        }

        if (!isValid) {
            event.preventDefault(); // Prevent form from submitting
            alert(errors.join('\n')); // Show error messages
        }
    });
    
    
});