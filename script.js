/* =====================================================
   Vintage Letter — script.js
   Handles: floating particles, the hidden "learn more" modal,
   and small entrance interactions.
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. AMBIENT FLOATING PARTICLES
     Purely decorative — a few soft hearts/petals drifting
     upward in the background. Kept subtle on purpose.
  --------------------------------------------------- */
  const particleContainer = document.getElementById('particles');
  const particleSymbols = ['❀', '✦', '♡'];
  const PARTICLE_COUNT = 10;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

    // randomise position, size, speed and delay so they feel natural
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${10 + Math.random() * 12}px`;
    el.style.animationDuration = `${14 + Math.random() * 12}s`;
    el.style.animationDelay = `${Math.random() * 12}s`;

    particleContainer.appendChild(el);
  }

  /* ---------------------------------------------------
     2. HIDDEN MODAL — the ONLY entry point is the
     "learn more ♡" link in the footer.
  --------------------------------------------------- */
  const learnMoreBtn = document.getElementById('learnMoreBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCard = document.getElementById('secretModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  let lastFocusedElement = null;

  function openModal() {
    lastFocusedElement = document.activeElement;
    modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // lock background scroll
    // move focus into the dialog for accessibility
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  learnMoreBtn.addEventListener('click', openModal);
  modalCloseBtn.addEventListener('click', closeModal);

  // close when clicking the darkened backdrop, but not the card itself
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  // close with the Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  // prevent clicks inside the card from bubbling to the overlay
  modalCard.addEventListener('click', (event) => {
    event.stopPropagation();
  });

});
