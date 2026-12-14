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

    // Keep the ordinary profile link intact inside WeChat.
    const link = document.getElementById('wechat');
    const info = document.getElementById('wechat-info');
    if (!link || !info || /MicroMessenger/i.test(navigator.userAgent)) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.id = link.id;
    button.className = link.className;
    button.setAttribute('aria-label', 'WeChat · Copy account name');
    button.setAttribute('aria-controls', info.id);
    button.setAttribute('aria-expanded', 'false');
    button.append(...link.childNodes);
    link.replaceWith(button);

    const name = info.querySelector('strong');
    const image = info.querySelector('img');
    const status = info.querySelector('[role="status"]');
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    let timer;

    function hide() {
        clearTimeout(timer);
        info.hidden = true;
        button.setAttribute('aria-expanded', 'false');
    }

    function show(message, withQR) {
        clearTimeout(timer);
        image.hidden = !withQR;
        info.hidden = false;
        status.textContent = message;
        const box = button.getBoundingClientRect();
        info.classList.toggle('below', box.top < info.offsetHeight + 64 && innerHeight - box.bottom > box.top - 48);
        button.setAttribute('aria-expanded', 'true');
    }

    function showQR() {
        show('Scan with WeChat', true);
    }

    button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') showQR();
    });
    button.parentElement.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse') hide();
    });
    button.addEventListener('focus', () => {
        if (button.matches(':focus-visible')) showQR();
    });
    button.addEventListener('blur', event => {
        if (event.relatedTarget) hide();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') hide();
    });
    document.addEventListener('pointerdown', event => {
        if (!button.parentElement.contains(event.target)) hide();
    });
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(name.textContent);
            show('Copied. Search in WeChat.', hover.matches);
            timer = setTimeout(() => {
                if (hover.matches && button.matches(':hover')) showQR();
                else hide();
            }, 2500);
        } catch {
            show('Copy this name and search in WeChat.', hover.matches);
            window.getSelection()?.selectAllChildren(name);
        }
    });
})();
