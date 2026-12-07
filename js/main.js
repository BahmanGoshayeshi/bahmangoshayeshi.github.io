// js/main.js
(function () {
  const container = document.querySelector('#skills');
  const bars = container ? container.querySelectorAll('.bar') : [];
  const setValue = el => el.style.setProperty('--value', el.dataset.value || 0);

  // Fallback: older/quirky browsers
  if (!('IntersectionObserver' in window) || !container || !bars.length) {
    bars.forEach(setValue);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    // If any part of the section is visible, fill once and disconnect
    if (entries.some(e => e.isIntersecting)) {
      bars.forEach(setValue);
      io.disconnect();
    }
  }, {
    // Trigger as soon as it touches the viewport and even a bit before
    threshold: 0,
    root: null,
    rootMargin: '0px 0px -35% 0px'
  });

  io.observe(container);
})();