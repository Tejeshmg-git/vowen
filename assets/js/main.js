/* 
    VOWEN – MAIN JS 
    Interactivity for Header, Theme, and RTL
*/

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Elements
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const rtlToggle = document.getElementById('rtl-toggle');
    
    const themeStyle = document.getElementById('theme-style');
    const rtlStyle = document.getElementById('rtl-style');

    // 1. Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
            // Change icon to close if menu is open
            const icon = navToggle.querySelector('[data-lucide]');
            if (navMenu.classList.contains('show-menu')) {
                if (icon) icon.setAttribute('data-lucide', 'x');
            } else {
                if (icon) icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });
    }

    // Auto-close menu when a link is clicked (Mobile Refinement)
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show-menu')) {
                navMenu.classList.remove('show-menu');
                const icon = navToggle.querySelector('[data-lucide]');
                if (icon) icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            }
        });
    });

    // 3. Theme Toggle (Guidelines 2.3)
    const currentTheme = localStorage.getItem('theme');
    const themeToggles = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-mobile')];

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeStyle.media = 'all';
        updateThemeIcons('sun');
    }

    themeToggles.forEach(toggle => {
        if (!toggle) return;
        toggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            let theme = 'light';
            
            if (document.body.classList.contains('dark-theme')) {
                themeStyle.media = 'all';
                theme = 'dark';
                updateThemeIcons('sun');
            } else {
                themeStyle.media = 'none';
                updateThemeIcons('moon');
            }
            
            localStorage.setItem('theme', theme);
        });
    });

    function updateThemeIcons(iconName) {
        themeToggles.forEach(toggle => {
            if (!toggle) return;
            const icon = toggle.querySelector('[data-lucide]');
            if (icon) {
                icon.setAttribute('data-lucide', iconName);
            }
        });
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // 4. RTL Toggle (PDF 1.1)
    const currentDirection = localStorage.getItem('direction');
    const rtlToggles = [document.getElementById('rtl-toggle'), document.getElementById('rtl-toggle-mobile')];

    if (currentDirection === 'rtl') {
        document.documentElement.dir = 'rtl';
        rtlStyle.media = 'all';
        updateRTLText('ltr');
    } else {
        updateRTLText('rtl');
    }

    rtlToggles.forEach(toggle => {
        if (!toggle) return;
        toggle.addEventListener('click', () => {
            if (document.documentElement.dir === 'rtl') {
                document.documentElement.dir = 'ltr';
                rtlStyle.media = 'none';
                localStorage.setItem('direction', 'ltr');
                updateRTLText('rtl');
            } else {
                document.documentElement.dir = 'rtl';
                rtlStyle.media = 'all';
                localStorage.setItem('direction', 'rtl');
                updateRTLText('ltr');
            }
        });
    });

    function updateRTLText(text) {
        rtlToggles.forEach(toggle => {
            if (!toggle) return;
            const textElement = toggle.querySelector('.rtl-text');
            if (textElement) {
                textElement.textContent = text;
            }
        });
    }
});
