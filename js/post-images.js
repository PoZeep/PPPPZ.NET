(() => {
    const viewer = document.querySelector('.image-viewer');
    if (!viewer?.showModal) return;

    const stage = viewer.querySelector('.viewer-stage');
    const zoom = viewer.querySelector('.viewer-zoom');
    const preview = new Image();
    zoom.append(preview);

    function fit() {
        zoom.style.removeProperty('width');
        zoom.setAttribute('aria-pressed', 'false');
    }

    for (const image of document.querySelectorAll('.post > .content img')) {
        if (image.closest('a, button, picture, [role="button"]')) continue;
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'image-trigger';
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.setAttribute('aria-label', image.alt ? '查看大图，' + image.alt : '查看大图');
        image.replaceWith(trigger);
        trigger.append(image);
        trigger.addEventListener('click', () => {
            fit();
            preview.alt = image.alt;
            preview.src = image.currentSrc || image.src;
            viewer.showModal();
        });
    }

    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    stage.addEventListener('click', event => {
        if (event.target === stage) viewer.close();
    });
    viewer.addEventListener('close', () => {
        // A queued close event may arrive after the next photo is already open.
        if (!viewer.open) preview.removeAttribute('src');
    });

    zoom.addEventListener('click', event => {
        if (zoom.getAttribute('aria-pressed') === 'true') return fit();

        // Center the selected point. Keyboard activation zooms to the middle.
        const box = preview.getBoundingClientRect();
        if (!box.width || !box.height) return;
        const x = event.detail ? (event.clientX - box.left) / box.width : .5;
        const y = event.detail ? (event.clientY - box.top) / box.height : .5;
        zoom.style.width = Math.max(preview.naturalWidth, box.width * 2) + 'px';
        zoom.setAttribute('aria-pressed', 'true');
        stage.scrollLeft = x * preview.width - stage.clientWidth / 2;
        stage.scrollTop = y * preview.height - stage.clientHeight / 2;
    });
})();
