document.addEventListener('DOMContentLoaded', () => {
    console.log("Brain activated! Website is ready to interact.");

    // --- 1. MOBILE MENU TOGGLE ---
    const menuIcon = document.querySelector('.menu-icon');
    const navLinks = document.querySelector('.nav-links');

    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
        
            navLinks.classList.toggle('active');
            alert("You clicked the menu! In a real app, this would slide out the navigation.");
        });
    }

   
    const loginForm = document.querySelector('.login-container form');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('email').value;
            alert(`Welcome back, ${email}! Login successful (simulated).`);
        });
    }


    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const firstName = document.getElementById('firstName').value;
            
            if (firstName === "") {
                alert("Wait! You forgot to tell me your name.");
            } else {
                alert(`Thanks for reaching out, ${firstName}! Your message has been 'sent' into the void of my demo.`);
                contactForm.reset(); // Clear the form
            }
        });
    }
});