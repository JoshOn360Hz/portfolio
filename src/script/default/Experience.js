const mobileExperience = window.matchMedia('(max-width: 768px)');

document.querySelectorAll('.role-body > ul').forEach((list, index) => {
    const bullets = Array.from(list.children);
    if (bullets.length <= 2) return;

    list.id = 'role-points-' + index;
    let extra;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'role-toggle';
    toggle.setAttribute('aria-controls', list.id);

    function setExpanded(expanded) {
        extra.forEach(item => item.hidden = !expanded);
        toggle.setAttribute('aria-expanded', String(expanded));
        toggle.textContent = expanded ? 'Show less' : 'Show more';
    }

    let animation;
    function syncLayout() {
        animation?.cancel();
        bullets.forEach(item => item.hidden = false);
        extra = bullets.slice(mobileExperience.matches ? 2 : 5);
        toggle.hidden = extra.length === 0;
        setExpanded(false);
    }

    mobileExperience.addEventListener('change', syncLayout);
    syncLayout();
    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') !== 'true';
        const start = list.getBoundingClientRect().height;
        animation?.cancel();
        setExpanded(expanded);
        const end = list.getBoundingClientRect().height;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function finish() {
            extra.forEach(item => item.hidden = !expanded);
            if (!expanded && toggle.getBoundingClientRect().top < 0) {
                toggle.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
            }
        }

        if (reduced || start === end) return finish();

        // Keep the extra items visible while the list clips them on collapse.
        extra.forEach(item => item.hidden = false);
        animation = list.animate(
            { height: [start + 'px', end + 'px'], overflow: ['hidden', 'hidden'] },
            { duration: 320, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
        );
        animation.onfinish = event => {
            if (event.target !== animation) return;
            finish();
            animation.cancel();
        };
    });
    list.after(toggle);
});
