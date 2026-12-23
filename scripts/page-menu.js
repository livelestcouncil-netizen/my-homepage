(() => {
    const header = document.querySelector('.mast');
    const toggle = header.querySelector('.menu-toggle');
    const menu = document.getElementById(toggle.getAttribute('aria-controls'));
    const compact = matchMedia('(max-width: 1100px)');

    function setOpen(open) {
        toggle.hidden = !compact.matches;
        menu.hidden = compact.matches && !open;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? '閉じる' : 'メニュー';
    }

    setOpen(false);
    compact.addEventListener('change', () => setOpen(false));
    toggle.addEventListener('click', () => setOpen(menu.hidden));
    document.addEventListener('click', event => {
        if (compact.matches && !menu.hidden && !toggle.contains(event.target)) setOpen(false);
    });
    header.addEventListener('keydown', event => {
        if (event.key === 'Escape' && compact.matches && !menu.hidden) {
            setOpen(false);
            toggle.focus();
        }
    });
    header.addEventListener('focusout', event => {
        if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
    });
})();
