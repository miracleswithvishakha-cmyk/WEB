document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Example: Change details based on tab
            const timeValue = document.querySelectorAll('.value')[1]; // Second value is time
            if (btn.innerText === 'Evening') {
                timeValue.innerText = '5:30PM - 8:30PM (IST)';
            } else {
                timeValue.innerText = '9:30AM - 12:30PM (IST)';
            }
            
            // Add subtle click animation
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 100);
        });
    });

    // Add scroll animation for the button
    const signupBtn = document.querySelector('.signup-btn');
    signupBtn.addEventListener('mousedown', () => {
        signupBtn.style.transform = 'scale(0.98)';
    });
    signupBtn.addEventListener('mouseup', () => {
        signupBtn.style.transform = 'scale(1)';
    });

    // FAQ accordion logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item, index) => {

        item.addEventListener('click', () => {
            // Close other items optionally, or just toggle this one
            const isActive = item.classList.contains('active');
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const icon = faq.querySelector('.faq-toggle-icon i');
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('.faq-toggle-icon i');
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            }
        });
    });

    // Countdown Timer logic
    let timeRemaining = 15 * 60; // 15 minutes
    const countdownEls = document.querySelectorAll('.countdown');
    
    setInterval(() => {
        if (timeRemaining > 0) timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        countdownEls.forEach(el => el.innerText = formattedTime);
    }, 1000);

    // Smooth scroll for all CTA buttons to the signup section
    const allCtaButtons = document.querySelectorAll('.reusable-cta-strip, .sticky-join-btn');
    const signupSection = document.getElementById('screen-2');
    
    allCtaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (signupSection) {
                signupSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
