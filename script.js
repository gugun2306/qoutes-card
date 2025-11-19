document.addEventListener('DOMContentLoaded', () => {
    const darkModeButton = document.querySelector('.dark-mode');
    const lightModeButton = document.querySelector('.light-mode');
    const body = document.body;
    
    const darkClassName = 'dark-mode-active';

    const enableDarkMode = () => {
        body.classList.add(darkClassName);
        localStorage.setItem('theme', 'dark');
    };

    const enableLightMode = () => {
        body.classList.remove(darkClassName);
        localStorage.setItem('theme', 'light');
    };

    darkModeButton.addEventListener('click', enableDarkMode);
    lightModeButton.addEventListener('click', enableLightMode);

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        enableDarkMode();
    } else if (savedTheme === 'light') {
        enableLightMode();
    } else {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            enableDarkMode();
        }
    }
});