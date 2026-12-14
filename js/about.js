(() => {
    const printCV = document.querySelector('.print-cv');
    if (printCV) {
        printCV.hidden = false;
        printCV.addEventListener('click', () => window.print());
    }

    for (const list of document.querySelectorAll('.cv-contributions ul')) {
        const extra = Array.from(list.children).slice(2);
        if (!extra.length) continue;

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.setAttribute('aria-controls', list.id);
        function setExpanded(expanded) {
            for (const item of extra) item.classList.toggle('collapsed-credit', !expanded);
            toggle.setAttribute('aria-expanded', String(expanded));
            toggle.textContent = expanded ? 'Show less' : `Show ${extra.length} more`;
        }
        setExpanded(false);
        toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
        list.after(toggle);
    }

    const wechat = document.querySelector('[data-wechat-home]');
    if (wechat && /MicroMessenger/i.test(navigator.userAgent)) {
        wechat.href = wechat.dataset.wechatHome;
    }
})();
