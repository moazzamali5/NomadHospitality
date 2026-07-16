// Contact Form Validation and Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validation
            let isValid = true;
            let errorMessage = '';

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                isValid = false;
                errorMessage = 'Email is required.';
            } else if (!emailRegex.test(email)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }

            // Message validation
            if (!message) {
                isValid = false;
                errorMessage = 'Message is required.';
            }

            // Display error or success
            if (!isValid) {
                formMessage.textContent = errorMessage;
                formMessage.className = 'form-message error';
                formMessage.style.display = 'block';
            } else {
                // Form is valid - in a real application, this would send to a backend
                formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';

                // Reset form
                contactForm.reset();

                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        });
    }
});

