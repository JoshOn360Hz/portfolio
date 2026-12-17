const portfolioHeader = document.querySelector('#home .mast');
let scrollAnchor = 0;

function trackHeader() {
    // Ignore overscroll bounce at either end of the page.
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.max(0, Math.min(window.scrollY, limit));
    portfolioHeader.classList.toggle('is-scrolled', y > 0);
    if (y > 0 && Math.abs(y - scrollAnchor) < 10) return;

    portfolioHeader.classList.toggle('is-hidden', y > portfolioHeader.offsetHeight && y > scrollAnchor);
    scrollAnchor = y;
}

trackHeader();
window.addEventListener('scroll', trackHeader, { passive: true });
