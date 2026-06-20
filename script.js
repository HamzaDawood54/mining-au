/* =========================================================
   Mining.com.au — Navigation Interactions (Vanilla JS)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. Dismiss breaking news bar
  --------------------------------------------------------- */
  const breakingBar = document.getElementById('breakingBar');
  const breakingBarClose = document.getElementById('breakingBarClose');

  if (breakingBarClose && breakingBar) {
    breakingBarClose.addEventListener('click', () => {
      breakingBar.style.display = 'none';
    });
  }

  /* ---------------------------------------------------------
     2. Mobile / tablet menu toggle
  --------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      mobileNav.hidden = !isOpen;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------------------------------------------------------
     3. Search toggle (placeholder hook for search overlay)
  --------------------------------------------------------- */
  const searchToggle = document.getElementById('searchToggle');
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      // Hook point: wire this up to an actual search overlay/input
      console.log('Search toggled');
    });
  }

  /* ---------------------------------------------------------
     4. Ticker — seamless infinite loop
     Duplicate the ticker items once so the CSS animation
     (translateX -50%) loops without a visible jump.
  --------------------------------------------------------- */
  const tickerTrack = document.getElementById('tickerTrack');
  if (tickerTrack) {
    const items = Array.from(tickerTrack.children);
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      tickerTrack.appendChild(clone);
    });
  }

});

/* =========================================================
   Newswire Carousel — Vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const track = document.getElementById('newswireTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track || !prevBtn || !nextBtn) return;

  const getScrollAmount = () => {
    const card = track.querySelector('.newswire-card');
    if (!card) return 200;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || 24);
    return card.offsetWidth + gap;
  };

  const updateArrowState = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const scrollLeft = track.scrollLeft;

    prevBtn.disabled = scrollLeft <= 1;
    nextBtn.disabled = scrollLeft >= maxScroll - 1;
  };

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
  });

  track.addEventListener('scroll', () => {
    window.requestAnimationFrame(updateArrowState);
  });

  window.addEventListener('resize', updateArrowState);

  // Initial state
  updateArrowState();
});

/* =========================================================
   Hero Section — Vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. Filter chips — toggle active state
  --------------------------------------------------------- */
  const chipsRow = document.getElementById('chipsRow');

  if (chipsRow) {
    chipsRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip || chip.classList.contains('chip--icon') || chip.classList.contains('chip--more')) return;

      chipsRow.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  }

  /* ---------------------------------------------------------
     2. Most Read — collapsible on tablet/mobile
  --------------------------------------------------------- */
  const mostReadCollapse = document.getElementById('mostReadCollapse');
  const mostReadList = document.getElementById('mostReadList');

  if (mostReadCollapse && mostReadList) {
    mostReadCollapse.addEventListener('click', () => {
      const isExpanded = mostReadCollapse.getAttribute('aria-expanded') === 'true';
      mostReadCollapse.setAttribute('aria-expanded', String(!isExpanded));
      mostReadList.style.display = isExpanded ? 'none' : '';
    });
  }

  /* ---------------------------------------------------------
     3. Newsletter form submission (placeholder handler)
  --------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter__input');
      const email = input ? input.value.trim() : '';

      if (!email) return;

      // Hook point: wire this up to your actual subscribe endpoint
      console.log('Subscribe requested for:', email);

      const btn = newsletterForm.querySelector('.newsletter__btn');
      const originalText = btn.textContent;
      btn.textContent = 'Subscribed!';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        input.value = '';
      }, 2000);
    });
  }

});
