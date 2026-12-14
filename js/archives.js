(() => {
    const root = document.querySelector('.archive');
    const tools = root.querySelector('.archive-tools');
    const filters = root.querySelector('.archive-filters');
    const search = tools.querySelector('input');
    const year = tools.querySelector('select');
    const status = root.querySelector('.archive-feedback');
    const buttons = [...root.querySelectorAll('.archive-filters button')];
    const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s_-]+/g, '');
    const panels = [...root.querySelectorAll('[data-view]')].map(panel => ({
        panel,
        sections: [...panel.querySelectorAll('[data-year]')].map(section => ({
            section,
            rows: [...section.querySelectorAll('[data-terms]')].map(row => ({
                row, terms: normalize(row.dataset.terms), parts: row.querySelector('.archive-parts')
            }))
        }))
    }));

    function updateSeries() {
        const hasPosts = root.querySelector('#view-tech .archive-year:not([hidden])');
        for (const series of root.querySelectorAll('.talk-series')) {
            const matches = series.querySelectorAll('li:not([hidden])').length;
            const meta = series.querySelector('.series-meta');
            series.hidden = matches === 0;
            series.open = !hasPosts || !!year?.value;
            meta.textContent = `${year?.value || meta.dataset.period} · ${matches} 期`;
        }
    }

    function update() {
        const term = normalize(search.value);
        // Keep old bookmarks working without putting every legacy category in the navigation.
        const hash = location.hash.slice(1);
        const legacy = ['notes', 'writeups', 'essays', 'talks'].includes(hash) ? hash : '';
        const view = !filters || term || legacy || ['all', 'early'].includes(hash) ? 'all'
            : ['tech', 'research'].includes(hash) ? 'tech' : 'journal';
        for (const button of buttons) button.setAttribute('aria-pressed', String(button.id === view));
        if (year) {
            const available = panels.find(p => p.panel.dataset.view === view).sections;
            for (const option of year.options) {
                option.hidden = !!option.value && !available.some(s => s.section.dataset.year === option.value);
            }
            if (year.selectedOptions[0]?.hidden) year.value = '';
        }

        let count = 0;
        for (const {panel, sections} of panels) {
            const active = panel.dataset.view === view;
            panel.hidden = !active;
            panel.open = active;
            if (!active) continue;
            for (const {section, rows} of sections) {
                section.hidden = !!year?.value && section.dataset.year !== year.value;
                if (section.hidden) continue;
                if (view !== 'all') {
                    count++;
                    continue;
                }
                const before = count;
                for (const {row, terms, parts} of rows) {
                    row.hidden = (!term && legacy && row.dataset.group !== legacy) || !terms.includes(term);
                    if (parts) parts.hidden = !term && !legacy;
                    if (!row.hidden) count++;
                }
                section.hidden = before === count;
            }
        }
        if (view === 'tech') updateSeries();
        status.textContent = count ? (term ? '找到 ' + count + ' 篇文章' : '') : '没有匹配的文章，试试其他关键词或年份。';
    }

    for (const button of buttons) {
        button.addEventListener('click', () => {
            search.value = '';
            if (year) year.value = '';
            const hash = button.id === 'journal' ? '' : '#' + button.id;
            history.replaceState(null, '', location.pathname + location.search + hash);
            update();
        });
    }
    search.addEventListener('input', update);
    year?.addEventListener('change', update);
    window.addEventListener('hashchange', update);
    window.addEventListener('pageshow', update);
    for (const {panel} of panels) panel.querySelector('summary').hidden = true;
    if (filters) filters.hidden = false;
    tools.hidden = false;
    update();
})();
