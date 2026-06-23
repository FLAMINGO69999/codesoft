/* 
================================================================
   PORTFOLIO INTERACTIVITY SCRIPT
   Designer/Developer: Gulshan Zalpure
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOBILE NAVIGATION MENU TOGGLE
    // ==========================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    // Toggle menu visibility when hamburger button is clicked
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
            
            // Toggle hamburger icon between bars and close/times
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('show-menu')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close menu when a navigation link is clicked (useful for mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('show-menu');
            }
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.className = 'fa-solid fa-bars';
            }
        });
    });


    // ==========================================
    // 2. STICKY HEADER BOX-SHADOW ON SCROLL
    // ==========================================
    const scrollHeader = () => {
        if (header) {
            // Add shadow and solid bg when scrolled down past 50px
            if (window.scrollY >= 50) {
                header.classList.add('scroll-header');
            } else {
                header.classList.remove('scroll-header');
            }
        }
    };
    window.addEventListener('scroll', scrollHeader);
    // Trigger once on load in case the page is already scrolled down
    scrollHeader();


    // ==========================================
    // 3. DYNAMIC SCROLL ACTIVE NAV LINK LINKING
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollActive = () => {
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for header height
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    };
    window.addEventListener('scroll', scrollActive);


    // ==========================================
    // 4. HERO DYNAMIC TYPING TEXT EFFECT
    // ==========================================
    const typingText = document.getElementById('typing-text');
    const phrases = [
        "B.Tech IT Student",
        "Software Developer",
        "Web Developer"
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let delay = 100;

    const typeEffect = () => {
        if (!typingText) return;

        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            // Remove character
            typingText.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            delay = 50; // Deleting is faster
        } else {
            // Add character
            typingText.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            delay = 120; // Typing speed
        }

        // Handle typing state transitions
        if (!isDeleting && charIdx === currentPhrase.length) {
            // Full phrase is typed, pause then delete
            isDeleting = true;
            delay = 1500; // Pause at the end
        } else if (isDeleting && charIdx === 0) {
            // Phrase deleted, move to the next phrase
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 500; // Pause before starting to type again
        }

        setTimeout(typeEffect, delay);
    };

    // Start the typing animation
    if (typingText) {
        typeEffect();
    }


    // ==========================================
    // 5. CONTACT FORM HANDLING WITH FEEDBACK
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard page reload

            // Get form inputs
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            // Simple validation check
            if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || messageInput.value.trim() === '') {
                formFeedback.textContent = 'Please fill out all fields.';
                formFeedback.className = 'form-feedback error';
                return;
            }

            // Simulate form submission process
            const btnSubmit = document.getElementById('btn-submit-message');
            const originalBtnHtml = btnSubmit.innerHTML;
            
            btnSubmit.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            btnSubmit.disabled = true;

            setTimeout(() => {
                // Reset button and inputs
                btnSubmit.innerHTML = originalBtnHtml;
                btnSubmit.disabled = false;
                nameInput.value = '';
                emailInput.value = '';
                messageInput.value = '';

                // Show success message
                formFeedback.textContent = 'Message sent successfully! Gulshan will get back to you soon.';
                formFeedback.className = 'form-feedback success';

                // Fade out feedback message after 4 seconds
                setTimeout(() => {
                    formFeedback.style.opacity = '0';
                    setTimeout(() => {
                        formFeedback.textContent = '';
                        formFeedback.style.opacity = '1';
                    }, 300);
                }, 4000);

            }, 1200); // 1.2 second mock latency for premium feel
        });
    }
});
