document.addEventListener('DOMContentLoaded', () => {
    // Language Switcher Logic
    const currentLang = localStorage.getItem('veisar_lang') || 'et';
    setLanguage(currentLang);

    // Sticky Header Background
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});

function switchLang(lang) {
    localStorage.setItem('veisar_lang', lang);
    setLanguage(lang);
}

function setLanguage(lang) {
    // Update active state of buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.textContent.toLowerCase() === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update Text Content
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const value = getNestedTranslation(translations[lang], key);
        if (value) {
            el.textContent = value;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

function getNestedTranslation(obj, path) {
    return path.split('.').reduce((prev, curr) => {
        return prev ? prev[curr] : null;
    }, obj);
}
