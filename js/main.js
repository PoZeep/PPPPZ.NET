(() => {
    const nav = document.getElementById('theme-nav');
    const button = nav.querySelector('.nav-arrow');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
    }

    button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    document.addEventListener('click', event => {
        if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false);
            button.focus();
        }
    });
    nav.addEventListener('focusout', event => {
        if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 600) setMenu(false);
    });

    const toggle = document.getElementById('theme-color-scheme-toggle');
    if (toggle) {
        const body = document.body;
        // Read the original color-scheme cookie without depending on the CDN.
        try {
            const saved = document.cookie.match(/(?:^|;\s*)color-scheme=(light|dark|auto)(?:;|$)/);
            if (saved) body.dataset.colorScheme = saved[1];
        } catch {
            // Storage is unavailable. The switch still works for this page.
        }
        for (const option of toggle.querySelectorAll('input')) {
            option.checked = option.value === body.dataset.colorScheme;
            option.addEventListener('change', () => {
                body.dataset.colorScheme = option.value;
                try {
                    document.cookie = `color-scheme=${option.value}; path=/; SameSite=Lax; Max-Age=31536000`;
                } catch {
                    // Private or sandboxed browser context.
                }
            });
        }
    }

    // The site's anniversary is December 27 at noon in Shanghai (04:00 UTC).
    const uptime = document.getElementById('sitetime');
    function updateUptime() {
        const now = new Date();
        let year = now.getUTCFullYear();
        if (now < Date.UTC(year, 11, 27, 4)) year--;
        const seconds = Math.floor((now - Date.UTC(year, 11, 27, 4)) / 1000);
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor(seconds / 3600) % 24;
        const minutes = Math.floor(seconds / 60) % 60;
        uptime.textContent = `我已运行 ${year - 2021} 年 ${days} 天 ${hours} 小时 ${minutes} 分钟 ${seconds % 60} 秒`;
    }
    updateUptime();
    setInterval(updateUptime, 1000);
})();
