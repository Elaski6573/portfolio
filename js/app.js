const navLinks = document.querySelectorAll('a[href^="#"]');
const sections = document.querySelectorAll('main.screen > section');
const menuToggle = document.querySelector('.menu-toggle');
const primaryMenu = document.getElementById('primaryMenu');

function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryMenu) return;
    menuToggle.classList.toggle('open', isOpen);
    primaryMenu.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
}

function showSection(targetId) {
    const id = targetId.replace('#', '');
    const targetSection = document.getElementById(id);
    if (!targetSection) return;

    sections.forEach((section) => {
        section.classList.remove('active');
    });

    targetSection.classList.add('active');
}

if (menuToggle && primaryMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = !primaryMenu.classList.contains('open');
        setMenuOpen(isOpen);
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetId = link.getAttribute('href');
        showSection(targetId);
        setMenuOpen(false);
        history.replaceState(null, '', targetId);
    });
});

const initialHash = window.location.hash || '#home';
showSection(initialHash);

if (window.Typed && document.getElementById('homeTyped')) {
    new window.Typed('#homeTyped', {
        strings: [
            '경량 웹 프로젝트',
            'AI 협업 방법론',
            '플레이·시스템 분석'
        ],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1600,
        loop: true
    });
}
