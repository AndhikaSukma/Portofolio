document.addEventListener('DOMContentLoaded', function() {
    // 1. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Dark Mode / Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Cek preferensi tema yang tersimpan
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark-mode') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            localStorage.setItem('theme', 'light-mode');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // 3. Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');

    // Tampilkan tombol saat user scroll ke bawah
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    };

    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Progress Bar Animation (Active saat skill section terlihat)
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(item => {
                    const level = item.getAttribute('data-level');
                    const bar = item.querySelector('.skill-bar');
                    
                    // Tambahkan persentase di samping judul skill
                    const pTag = item.querySelector('p');
                    if (!pTag.querySelector('.percent')) {
                        pTag.innerHTML += `<span class="percent">${level}%</span>`;
                    }
                    
                    // Animasikan lebar bar
                    bar.style.width = `${level}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (skillSection) {
        observer.observe(skillSection);
    }

    // 5. Form Submission Handling (Sederhana)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Di sini Anda bisa menambahkan Fetch API untuk pengiriman form ke layanan seperti Formspree
            alert('Pesan terkirim! (Simulasi)');
            contactForm.reset();
        });
    }

});