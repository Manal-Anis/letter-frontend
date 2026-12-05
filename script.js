/* =====================================================
   Vintage Letter — script.js
   Handles: floating particles, Letter 1 / Letter 2 switcher,
   the hidden "learn more" modal (Letter 1),
   and the gift surprise overlay (Letter 2).
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     0. SMALL HELPERS
  --------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (min, max) => min + Math.random() * (max - min);

  /* ---------------------------------------------------
     1. AMBIENT FLOATING PARTICLES (very subtle)
  --------------------------------------------------- */
  const particleContainer = document.getElementById('particles');
  const particleSymbols = ['❀', '✦', '♡'];

  for (let i = 0; i < 10; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${10 + Math.random() * 12}px`;
    el.style.animationDuration = `${14 + Math.random() * 12}s`;
    el.style.animationDelay = `${Math.random() * 12}s`;
    particleContainer.appendChild(el);
  }

  /* ---------------------------------------------------
     2. LETTER SWITCHER — Letter 1 / Letter 2
  --------------------------------------------------- */
  const tabs = document.querySelectorAll('.letter-tab');
  const letters = {
    '1': document.getElementById('letter1'),
    '2': document.getElementById('letter2')
  };

  function showLetter(id) {
    Object.keys(letters).forEach((key) => {
      letters[key].hidden = key !== id; // un-hiding replays the paper entrance animation
    });
    tabs.forEach((tab) => {
      const active = tab.dataset.target === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' }); // smooth scroll back to the top
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => showLetter(tab.dataset.target));
  });

  /* ---------------------------------------------------
     3. SHARED OPEN / CLOSE HELPERS FOR OVERLAYS
  --------------------------------------------------- */
  let lastFocusedElement = null;

  function lockScroll(lock) {
    document.body.style.overflow = lock ? 'hidden' : '';
  }

  /* ---------------------------------------------------
     4. HIDDEN MODAL (Letter 1) — opened ONLY by the
        footer's "learn more ♡" link
  --------------------------------------------------- */
  const learnMoreBtn = document.getElementById('learnMoreBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCard = document.getElementById('secretModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openModal() {
    lastFocusedElement = document.activeElement;
    modalOverlay.classList.add('is-open');
    lockScroll(true);
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
    lockScroll(false);
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  learnMoreBtn.addEventListener('click', openModal);
  modalCloseBtn.addEventListener('click', closeModal);

  // clicking the darkened backdrop (not the card) closes it
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) closeModal();
  });
  modalCard.addEventListener('click', (event) => event.stopPropagation());

  /* ---------------------------------------------------
     5. GIFT SURPRISE (Letter 2) — "I HATE YOU CHURAIL"
  --------------------------------------------------- */
  const giftBtn = document.getElementById('giftBtn');
  const hateOverlay = document.getElementById('hateOverlay');
  const hateCloseBtn = document.getElementById('hateCloseBtn');
  const hateHearts = document.getElementById('hateHearts');
  const hateText = document.getElementById('hateText');

  // 5a. Split the text into single letters so each can animate on its own
  hateText.querySelectorAll('.hate-line').forEach((line) => {
    const text = line.textContent.trim();
    line.setAttribute('aria-label', text);
    line.textContent = '';
    let index = 0;
    [...text].forEach((char) => {
      const span = document.createElement('span');
      span.setAttribute('aria-hidden', 'true');
      if (char === ' ') {
        span.className = 'hate-space';
      } else {
        span.className = 'hate-letter';
        span.textContent = char;
        span.style.setProperty('--i', index);
      }
      index += 1;
      line.appendChild(span);
    });
  });

  // 5b. Falling hearts, top to bottom. Bigger hearts = closer = faster + blurrier (depth illusion)
  const heartColors = ['#ff1e2d', '#d1121f', '#8a0a14', '#000000', '#ff4a55'];

  function spawnHearts() {
    hateHearts.innerHTML = '';
    if (prefersReducedMotion) return;
    const count = window.innerWidth < 640 ? 32 : 56;

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      const size = rand(12, 58);
      const depth = size / 58; // 0 (far) → 1 (near)

      heart.className = 'hate-heart';
      heart.textContent = '♥';
      heart.style.left = `${rand(-2, 100)}%`;
      heart.style.fontSize = `${size}px`;
      heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
      heart.style.opacity = (0.12 + depth * 0.25).toFixed(2);          // faint, as asked
      heart.style.filter = `blur(${(depth * 1.6).toFixed(1)}px)`;
      heart.style.animationDuration = `${(16 - depth * 9 + rand(0, 4)).toFixed(1)}s`;
      heart.style.animationDelay = `-${rand(0, 16).toFixed(1)}s`;         // negative delay = already mid-fall
      heart.style.setProperty('--sway', `${rand(10, 46).toFixed(0)}px`);
      heart.style.setProperty('--spin', `${rand(-70, 70).toFixed(0)}deg`);

      hateHearts.appendChild(heart);
    }
  }

  function openHate() {
    lastFocusedElement = document.activeElement;
    spawnHearts();
    // restart the letter animations every time the gift is opened
    hateText.classList.remove('is-playing');
    void hateText.offsetWidth;
    hateText.querySelectorAll('.hate-letter').forEach((l) => {
      l.style.animation = 'none';
      void l.offsetWidth;
      l.style.animation = '';
    });
    hateOverlay.classList.add('is-open');
    lockScroll(true);
    hateCloseBtn.focus();
  }

  function closeHate() {
    hateOverlay.classList.remove('is-open');
    lockScroll(false);
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  giftBtn.addEventListener('click', openHate);
  hateCloseBtn.addEventListener('click', closeHate);
  hateOverlay.addEventListener('click', (event) => {
    if (event.target === hateOverlay || event.target.id === 'hateHearts') closeHate();
  });

  /* ---------------------------------------------------
     6. ESCAPE KEY closes whichever overlay is open
  --------------------------------------------------- */
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (hateOverlay.classList.contains('is-open')) closeHate();
    else if (modalOverlay.classList.contains('is-open')) closeModal();
  });

});
