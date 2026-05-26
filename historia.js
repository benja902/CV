// Timeline page particles
const pc = document.getElementById('particles');

if (pc) {
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    p.style.cssText = `
      left:${Math.random() * 100}%;
      animation-delay:${Math.random() * 8}s;
      animation-duration:${7 + Math.random() * 10}s;
      --d:${(Math.random() - 0.5) * 80}px;
      opacity:${0.2 + Math.random() * 0.4};
      width:${1 + Math.random() * 2}px;
      height:${1 + Math.random() * 2}px;
    `;

    pc.appendChild(p);
  }
}

// Reveal timeline items
const items = document.querySelectorAll('.tl-item');

const tlObs = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        tlObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }
);

items.forEach(item => tlObs.observe(item));
