const navLinks = document.querySelectorAll('a[href^="#"]');
const sections = document.querySelectorAll('main.screen > section');

function showSection(targetId) {
    const id = targetId.replace('#', '');
    const targetSection = document.getElementById(id);
    if (!targetSection) return;

    sections.forEach((section) => {
        section.classList.remove('active');
    });

    targetSection.classList.add('active');
}

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetId = link.getAttribute('href');
        showSection(targetId);
        history.replaceState(null, '', targetId);
    });
});

const initialHash = window.location.hash || '#home';
showSection(initialHash);
