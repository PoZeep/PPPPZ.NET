(() => {
    const search = document.querySelector('.friend-search');
    const input = search.querySelector('input');
    const status = document.querySelector('.search-status');
    const list = document.querySelector('.friend-list');
    const friends = Array.from(list.children, item => ({
        item,
        text: item.querySelector('.friend-info').textContent.toLowerCase()
    }));

    function filterFriends() {
        const query = input.value.trim().toLowerCase();
        let matches = 0;
        for (const {item, text} of friends) {
            item.hidden = !text.includes(query);
            if (!item.hidden) matches++;
        }
        list.hidden = !matches;
        status.classList.toggle('has-results', matches > 0);
        status.textContent = !matches ? '没找到匹配的朋友，换个关键词试试吧。'
            : query ? `找到 ${matches} 位朋友` : '';
    }

    search.hidden = false;
    input.addEventListener('input', filterFriends);
    window.addEventListener('pageshow', filterFriends);
})();
