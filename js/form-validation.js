// // Form Validation JavaScript

// document.addEventListener('DOMContentLoaded', function() {
//     console.log('Form validation script loaded');
    
//     // Get the contact form element
//     const contactForm = document.getElementById('contactForm');
    
//     // Get form fields
//     const nameInput = document.getElementById('name');
//     const emailInput = document.getElementById('email');
//     const phoneInput = document.getElementById('phone');
//     const serviceInput = document.getElementById('service');
//     const messageInput = document.getElementById('message');
    
//     // Get error elements
//     const nameError = document.getElementById('nameError');
//     const emailError = document.getElementById('emailError');
//     const phoneError = document.getElementById('phoneError');
//     const serviceError = document.getElementById('serviceError');
//     const messageError = document.getElementById('messageError');
    
//     // Validation functions
//     function validateName(name) {
//       if (name.trim() === '') {
//         nameError.textContent = 'Name is required';
//         return false;
//       } else if (name.trim().length < 3) {
//         nameError.textContent = 'Name must be at least 3 characters';
//         return false;
//       } else {
//         nameError.textContent = '';
//         return true;
//       }
//     }
    
//     function validateEmail(email) {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (email.trim() === '') {
//         emailError.textContent = 'Email is required';
//         return false;
//       } else if (!emailRegex.test(email)) {
//         emailError.textContent = 'Please enter a valid email address';
//         return false;
//       } else {
//         emailError.textContent = '';
//         return true;
//       }
//     }
    
//     function validatePhone(phone) {
//       const phoneRegex = /^[0-9+\s-]{10,15}$/;
//       if (phone.trim() === '') {
//         phoneError.textContent = 'Phone number is required';
//         return false;
//       } else if (!phoneRegex.test(phone)) {
//         phoneError.textContent = 'Please enter a valid phone number';
//         return false;
//       } else {
//         phoneError.textContent = '';
//         return true;
//       }
//     }
    
//     function validateService(service) {
//       if (service === null || service === '') {
//         serviceError.textContent = 'Please select a service';
//         return false;
//       } else {
//         serviceError.textContent = '';
//         return true;
//       }
//     }
    
//     function validateMessage(message) {
//       if (message.trim() === '') {
//         messageError.textContent = 'Message is required';
//         return false;
//       } else if (message.trim().length < 10) {
//         messageError.textContent = 'Message must be at least 10 characters';
//         return false;
//       } else {
//         messageError.textContent = '';
//         return true;
//       }
//     }
    
//     // Real-time validation with input events
//     nameInput.addEventListener('input', function() {
//       validateName(this.value);
//     });
    
//     emailInput.addEventListener('input', function() {
//       validateEmail(this.value);
//     });
    
//     phoneInput.addEventListener('input', function() {
//       validatePhone(this.value);
//     });
    
//     serviceInput.addEventListener('change', function() {
//       validateService(this.value);
//     });
    
//     messageInput.addEventListener('input', function() {
//       validateMessage(this.value);
//     });
    
//     // Form submission
//     // contactForm.addEventListener('submit', function(e) {
//     //   e.preventDefault();
//     //   console.log('Form submission attempted');
      
//     //   // Validate all fields
//     //   const isNameValid = validateName(nameInput.value);
//     //   const isEmailValid = validateEmail(emailInput.value);
//     //   const isPhoneValid = validatePhone(phoneInput.value);
//     //   const isServiceValid = validateService(serviceInput.value);
//     //   const isMessageValid = validateMessage(messageInput.value);
      
//     //   // If all validations pass
//     //   if (isNameValid && isEmailValid && isPhoneValid && isServiceValid && isMessageValid) {
//     //     console.log('Form validation successful');
        
//     //     // Create form data object
//     //     const formData = {
//     //       name: nameInput.value,
//     //       email: emailInput.value,
//     //       phone: phoneInput.value,
//     //       service: serviceInput.value,
//     //       message: messageInput.value
//     //     };
        
//     //     console.log('Form data:', formData);
        
//     //     // In a real application, you would send this data to a server
//     //     // Since backend functionality is not required, we'll simulate success
        
//     //     // Show success message
//     //     alert('Thank you for your enquiry! We will contact you shortly.');
        
//     //     // Reset the form
//     //     contactForm.reset();
//     //   } else {
//     //     console.log('Form validation failed');
//     //   }
//     // });
    
//     console.log('Form validation initialized');
//   });