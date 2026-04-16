document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CUSTOM CURSOR
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const hoverElements = document.querySelectorAll('[data-hover]');

    if (cursorDot && cursorOutline) {
        // Only hide default cursor if custom cursor elements exist
        document.body.classList.add('custom-cursor-active');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Instant follow for dot
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Smooth follow for outline (using animate to prevent lag)
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hover-active');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hover-active');
            });
        });
    }

    // 2. SCROLL PROGRESS BAR
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollValue = (scrollTop / calcHeight) * 100;
            progressBar.style.width = `${scrollValue}%`;
        });
    }

    // 3. NAVBAR SCROLL EFFECT
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 4. PARALLAX BG
    const heroBg = document.querySelector('.hero-bg'); // FIXED: Was .parallax-bg
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            if (scrollPosition < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
            }
        });
    }

    // 5. 3D TILT EFFECT & CARD GLOW
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        const glow = card.querySelector('.card-glow');
        
        card.addEventListener('mousemove', (e) => {
            // Glow follows pointer
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            if(glow) {
                glow.style.left = `${x}px`;
                glow.style.top = `${y}px`;
            }

            // 3D Tilt calculation
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // 6. MAGNETIC BUTTONS
    const magneticBtns = document.querySelectorAll('.hover-magnetic');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            // move button slightly
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // 7. INTERSECTION OBSERVER FOR REVEALS
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-right');
    if (revealElements.length > 0) {
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => observer.observe(el));
    }

    // 8. NUMBER COUNTER ANIMATION (Stats)
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const dataTarget = target.getAttribute('data-target');
                    if (dataTarget) {
                        const endValue = parseInt(dataTarget);
                        let startValue = 0;
                        const duration = 2000;
                        const interval = 20;
                        const step = endValue / (duration / interval);

                        const counterAction = setInterval(() => {
                            startValue += step;
                            if (startValue >= endValue) {
                                target.innerText = endValue + "+";
                                clearInterval(counterAction);
                            } else {
                                target.innerText = Math.round(startValue);
                            }
                        }, interval);
                    }
                    obs.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }

    // 9. SIMPLE TESTIMONIAL TOGGLER
    const testimonials = document.querySelectorAll('.testimonial-card');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        if (testimonials.length > 0) {
            testimonials.forEach(t => {
                t.classList.remove('active-card');
                // reset animation loop trick
                void t.offsetWidth; 
            });
            testimonials[index].classList.add('active-card');
        }
    }

    if(nextBtn && prevBtn && testimonials.length > 0) {
        nextBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        });
        prevBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentTestimonial);
        });
    }

    // 10. NATIVE VIDEO LOGIC
    const playBtn = document.getElementById('play-video-btn');
    const nativeVideo = document.getElementById('native-video');
    
    if (playBtn && nativeVideo) {
        playBtn.addEventListener('click', () => {
            nativeVideo.setAttribute('controls', 'true');
            nativeVideo.play();
            playBtn.style.opacity = '0';
            setTimeout(() => playBtn.style.display = 'none', 300);
        });
    }

    // 11. DYNAMIC COURSE CARD WHATSAPP REDIRECT
    const courseCards = document.querySelectorAll('.courses-grid .course-card');
    courseCards.forEach(card => {
        card.style.cursor = 'pointer'; // Ensure it looks clickable
        card.addEventListener('click', () => {
            const instrumentH3 = card.querySelector('h3');
            if (instrumentH3) {
                const instrumentName = instrumentH3.textContent.trim();
                const text = `Olá, gostaria de agendar uma aula experimental de ${instrumentName}.`;
                const waUrl = `https://wa.me/5548991842617?text=${encodeURIComponent(text)}`;
                window.open(waUrl, '_blank');
            }
        });
    });

});
