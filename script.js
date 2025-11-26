// Landing Page JavaScript - Tugas Sekolah
// Fitur: Animasi scroll, progress bars, mobile menu, form handling

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ===== SCROLL ANIMATIONS =====
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger progress bar animations when skills section is visible
                if (entry.target.closest('#skills')) {
                    animateProgressBars();
                }
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    var fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(function(el) {
        observer.observe(el);
    });

    // ===== PROGRESS BAR ANIMATIONS =====
    function animateProgressBars() {
        var progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(function(bar) {
            var width = bar.getAttribute('data-width');
            setTimeout(function() {
                bar.style.width = width + '%';
            }, 300);
        });
    }

    // ===== MOBILE MENU FUNCTIONALITY =====
    var mobileMenu = document.querySelector('.mobile-menu');
    var navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');

            // Animate hamburger menu
            var spans = mobileMenu.querySelectorAll('span');
            spans.forEach(function(span, index) {
                span.style.transform = mobileMenu.classList.contains('active')
                    ? 'rotate(' + (index === 1 ? 0 : index === 0 ? 45 : -45) + 'deg) translate(' + (index === 1 ? '100px' : '0') + ', ' + (index === 0 ? '8px' : index === 2 ? '-8px' : '0') + ')'
                    : 'none';
                span.style.opacity = index === 1 && mobileMenu.classList.contains('active') ? '0' : '1';
            });
        });

        // Close mobile menu when clicking on a link
        var navLinkItems = navLinks.querySelectorAll('a');
        navLinkItems.forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
                var spans = mobileMenu.querySelectorAll('span');
                spans.forEach(function(span) {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }

    // ===== SMOOTH SCROLLING FOR NAVIGATION =====
    var navigationLinks = document.querySelectorAll('a[href^="#"]');
    navigationLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var targetId = link.getAttribute('href');
            if (targetId) {
                var targetSection = document.querySelector(targetId);

                if (targetSection) {
                    var offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===== NAVBAR SCROLL EFFECT =====
    var navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function() {
            var currentScrollY = window.scrollY;

            // Change navbar background opacity based on scroll
            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        });
    }

    // ===== CONTACT FORM HANDLING =====
var contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        var formData = new FormData(contactForm);
        var name = formData.get('name');
        var email = formData.get('email');
        var subject = formData.get('subject');
        var message = formData.get('message');

        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Mohon lengkapi semua field!', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Format email tidak valid!', 'error');
            return;
        }

        // !!! GANTI BAGIAN INI DENGAN NOMOR WHATSAPP ANDA !!!
        // Gunakan format internasional, tanpa '0' dan '+' di depannya.
        // Contoh: untuk nomor 0812-3456-7890, tuliskan 6281234567890
        var phoneNumber = '6287885793966'; 

        // Buat pesan yang akan dikirim ke WhatsApp
        var whatsappMessage = encodeURIComponent(
            "Halo, saya ada pesan dari website portfolio Anda.\n\n" +
            "Nama: " + name + "\n" +
            "Email: " + email + "\n" +
            "Subjek: " + subject + "\n\n" +
            "Pesan:\n" + message
        );

        // Buat link WhatsApp
        var waLink = 'https://wa.me/6287885793966' + phoneNumber + '?text=' + whatsappMessage;

        // Tampilkan notifikasi dan arahkan ke WhatsApp
        showNotification('Mengarahkan ke WhatsApp...', 'success');
        
        // Buka link WhatsApp di tab baru
        window.open(waLink, '_blank');

        // Reset form
        contactForm.reset();
    });
}

    // ===== UTILITY FUNCTIONS =====
    function isValidEmail(email) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNotification(message, type) {
        // Create notification element
        var notification = document.createElement('div');
        notification.className = 'notification ' + type;
        notification.textContent = message;
        notification.style.cssText =
            'position: fixed;' +
            'top: 100px;' +
            'right: 20px;' +
            'padding: 15px 25px;' +
            'border-radius: 10px;' +
            'color: white;' +
            'font-weight: 600;' +
            'z-index: 10000;' +
            'transform: translateX(400px);' +
            'transition: transform 0.3s ease;' +
            'background: ' + (type === 'success' ? 'linear-gradient(135deg, #4CAF50, #45a049)' : 'linear-gradient(135deg, #f44336, #da190b)') + ';' +
            'box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);';

        document.body.appendChild(notification);

        // Slide in
        setTimeout(function() {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Slide out and remove
        setTimeout(function() {
            notification.style.transform = 'translateX(400px)';
            setTimeout(function() {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // ===== TYPING ANIMATION FOR HERO TEXT =====
    var heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        var text = heroTitle.textContent || '';
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid white';

        var i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(function() {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        }

        // Start typing animation after a delay
        setTimeout(typeWriter, 1000);
    }

    // ===== PARALLAX EFFECT FOR HERO =====
    var hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            var scrolled = window.pageYOffset;
            var parallax = scrolled * 0.5;
            hero.style.transform = 'translateY(' + parallax + 'px)';
        });
    }

    // ===== SKILL CARDS HOVER EFFECT =====
    var skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===== PROJECT CARDS HOVER EFFECT =====
    var projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            var image = card.querySelector('.project-image');
            if (image) {
                image.style.transform = 'scale(1.1)';
            }
        });

        card.addEventListener('mouseleave', function() {
            var image = card.querySelector('.project-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });

    // ===== LOADING ANIMATION =====
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');

        // Trigger initial animations
        setTimeout(function() {
            var firstFadeElement = document.querySelector('.fade-in');
            if (firstFadeElement) {
                firstFadeElement.classList.add('visible');
            }
        }, 500);
    });

    // ===== EASTER EGG: KONAMI CODE =====
    var konamiCode = [];
    var konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }

        if (konamiCode.length === konamiSequence.length &&
            konamiCode.every(function(code, index) { return code === konamiSequence[index]; })) {
            showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(function() {
                document.body.style.filter = 'none';
            }, 3000);
        }
    });

    console.log('🚀 Landing Page JavaScript loaded successfully!');
    console.log('💡 Try the Konami Code: ↑↑↓↓←→←→BA');
});
