
document.addEventListener('DOMContentLoaded', () => {

    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    toggle?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');

        toggle.setAttribute('aria-expanded', String(open));

        toggle.innerHTML = open
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll('.dropdown-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.nav-item');

            item.classList.toggle('open');

            btn.setAttribute(
                'aria-expanded',
                String(item.classList.contains('open'))
            );
        });
    });

    document.getElementById('newsletterForm')?.addEventListener('submit', e => {
        e.preventDefault();

        const email = document.getElementById('newsletterEmail');

        document.getElementById('newsletterMessage').textContent =
            `Thank you for subscribing, ${email.value}.`;

        e.target.reset();
    });

    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Back to top button
    document.getElementById('backTop')?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});