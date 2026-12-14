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

    const link = document.querySelector('[data-wechat-url]');
    const panel = document.getElementById('wechat');
    if (!link || !panel) return;
    const url = link.dataset.wechatUrl;

    // WeChat can open the public profile directly. Other browsers keep the QR link.
    if (/MicroMessenger/i.test(navigator.userAgent)) {
        link.href = url;
        link.removeAttribute('aria-controls');
    }

    if (!navigator.clipboard?.writeText) return;
    const actions = panel.querySelector('.wechat-actions');
    const status = panel.querySelector('.wechat-status');
    const name = panel.querySelector('strong').textContent;
    let timer;
    actions.hidden = false;
    for (const button of actions.querySelectorAll('button')) {
        button.addEventListener('click', async () => {
            clearTimeout(timer);
            const copyUrl = button.dataset.copy === 'url';
            try {
                await navigator.clipboard.writeText(copyUrl ? url : name);
                status.textContent = copyUrl ? 'Link copied. Open it in WeChat.' : 'Name copied.';
            } catch {
                status.textContent = copyUrl ? url : 'Select the account name to copy it.';
            }
            timer = setTimeout(() => { status.textContent = ''; }, 5000);
        });
    }
})();
