// =====================================================
// Particles
// =====================================================
const pc = document.getElementById('particles');

if (pc) {
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    p.style.cssText = `
      left:${Math.random() * 100}%;
      animation-delay:${Math.random() * 9}s;
      animation-duration:${7 + Math.random() * 10}s;
      --d:${(Math.random() - .5) * 80}px;
      opacity:${.2 + Math.random() * .4};
      width:${1 + Math.random() * 2}px;
      height:${1 + Math.random() * 2}px;
    `;

    pc.appendChild(p);
  }
}


// =====================================================
// Typing effect
// =====================================================
const phrases = [
  'Construyendo el futuro con código...',
  'React · Node.js · Python · MySQL',
  'Ing. Sistemas · Dev Web · Creator',
  'Transformando ideas en realidad 🚀'
];

let pi = 0;
let ci = 0;
let del = false;

const tel = document.getElementById('typing');

function tloop() {
  const cur = phrases[pi];

  if (!del) {
    if (tel) tel.textContent = cur.slice(0, ++ci);

    if (ci === cur.length) {
      del = true;
      setTimeout(tloop, 1900);
      return;
    }
  } else {
    if (tel) tel.textContent = cur.slice(0, --ci);

    if (ci === 0) {
      del = false;
      pi = (pi + 1) % phrases.length;
    }
  }

  setTimeout(tloop, del ? 38 : 68);
}

if (tel) tloop();


// =====================================================
// Reveal animations
// =====================================================
const obs = new IntersectionObserver(
  entries => {
    entries.forEach(x => {
      if (x.isIntersecting) x.target.classList.add('v');
    });
  },
  { threshold: .13 }
);

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));


// =====================================================
// Skill bars
// =====================================================
const bobs = new IntersectionObserver(
  entries => {
    entries.forEach(x => {
      if (x.isIntersecting) {
        x.target.querySelectorAll('.sk-bar').forEach(b => b.classList.add('a'));
      }
    });
  },
  { threshold: .25 }
);

document.querySelectorAll('.sk-cat').forEach(el => bobs.observe(el));


// =====================================================
// Certificates page open / close
// =====================================================
function openCerts() {
  const certPage = document.getElementById('cert-page');

  if (certPage) {
    certPage.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCerts() {
  const certPage = document.getElementById('cert-page');

  if (certPage) {
    certPage.classList.remove('open');
    document.body.style.overflow = '';
  }
}


// =====================================================
// Hamburger menu
// =====================================================
const hamBtn = document.getElementById('ham');

if (hamBtn) {
  hamBtn.addEventListener('click', () => {
    const mob = document.getElementById('mob-menu');
    if (mob) mob.classList.toggle('open');
  });
}

function closeMob() {
  const mob = document.getElementById('mob-menu');
  if (mob) mob.classList.remove('open');
}


// =====================================================
// Responsive hero grid
// =====================================================
function adjustHero() {
  const grid = document.querySelector('.hero-inner');
  if (!grid) return;

  const heroBtns = document.querySelector('.hero-btns');

  if (window.innerWidth <= 900) {
    grid.style.gridTemplateColumns = '1fr';
    grid.style.textAlign = 'center';

    if (heroBtns) heroBtns.style.justifyContent = 'center';
  } else {
    grid.style.gridTemplateColumns = '1fr 380px';
    grid.style.textAlign = 'left';

    if (heroBtns) heroBtns.style.justifyContent = 'flex-start';
  }
}

adjustHero();
window.addEventListener('resize', adjustHero);


// =====================================================
// General listeners
// =====================================================
function initListeners() {
  document.querySelectorAll('.mob-link').forEach(a => {
    a.addEventListener('click', () => {
      closeMob();
    });
  });

  const openBtn = document.getElementById('btn-open-certs');

  if (openBtn) {
    openBtn.addEventListener('click', openCerts);
  }

  const closeBtn = document.getElementById('btn-close-certs');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCerts);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initListeners);
} else {
  initListeners();
}


// =====================================================
// Certificates data
// =====================================================
const CERT_CATEGORIES = [
  'Todos',
  'Desarrollo Web',
  'Diseno UX',
  'Tecnologia',
  'Ciencia de datos',
  'Nube'
];

let CERTS_DATA = [];


// =====================================================
// Load certificates from JSON
// =====================================================
async function loadCerts() {
  try {
    const res = await fetch('data/certificates.json', {
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error('No se pudo cargar data/certificates.json');
    }

    const data = await res.json();

    CERTS_DATA = data.map((cert, index) => ({
      id: cert.id || index + 1,
      issuer: cert.issuer || 'Demo Academy',
      name: cert.name || 'Certificado sin nombre',
      date: cert.date || '2026 · ID: DEMO',
      category: cert.category || 'Tecnologia',
      thumb: cert.thumb || '',
      pdf: cert.pdf || '#'
    }));

    console.log(`Certificados cargados: ${CERTS_DATA.length}`);
  } catch (error) {
    console.error('Error cargando certificados:', error);

    CERTS_DATA = [];
  }
}


// =====================================================
// Create certificate card
// =====================================================
function createCertCard(c) {
  const card = document.createElement('div');
  card.className = 'cert-card';

  const thumbWrap = document.createElement('div');
  thumbWrap.className = 'cert-thumb';

  const img = document.createElement('img');
  img.alt = c.name;
  img.src = c.thumb;
  img.loading = 'lazy';

  img.onerror = () => {
    img.alt = 'Miniatura no disponible';
    img.style.objectFit = 'contain';
    img.style.padding = '20px';
  };

  thumbWrap.appendChild(img);

  const metaWrap = document.createElement('div');
  metaWrap.className = 'cert-meta-wrap';

  const issuer = document.createElement('div');
  issuer.className = 'cert-issuer';
  issuer.textContent = '// ' + c.issuer;

  const name = document.createElement('div');
  name.className = 'cert-name';
  name.textContent = c.name;

  const date = document.createElement('div');
  date.className = 'cert-date';
  date.textContent = c.date;

  const openLink = document.createElement('a');
  openLink.className = 'cert-modal-open-link';
  openLink.href = c.pdf;
  openLink.target = '_blank';
  openLink.rel = 'noopener noreferrer';
  openLink.textContent = 'Ver original';

  openLink.addEventListener('click', e => {
    e.stopPropagation();
  });

  metaWrap.appendChild(issuer);
  metaWrap.appendChild(name);
  metaWrap.appendChild(date);
  metaWrap.appendChild(openLink);

  card.appendChild(thumbWrap);
  card.appendChild(metaWrap);

  card.addEventListener('click', () => {
    openCertModal(c);
  });

  return card;
}


// =====================================================
// Open certificate modal
// =====================================================
function openCertModal(cert) {
  const modal = document.getElementById('cert-modal');

  if (!modal) return;

  const certPage = document.getElementById('cert-page');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.body.classList.add('modal-lock');

  if (certPage) {
    certPage.classList.add('modal-lock');
  }

  const img = document.getElementById('cert-modal-img');
  const issuer = document.getElementById('cert-modal-issuer');
  const name = document.getElementById('cert-modal-name');
  const date = document.getElementById('cert-modal-date');
  const openLink = document.getElementById('cert-modal-open-link');

  if (img) {
    img.src = cert.thumb;
    img.alt = cert.name;
  }

  if (issuer) issuer.textContent = '// ' + cert.issuer;
  if (name) name.textContent = cert.name;
  if (date) date.textContent = cert.date;

  if (openLink) {
    openLink.href = cert.pdf;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
  }
}


// =====================================================
// Close certificate modal
// =====================================================
function closeCertModal() {
  const modal = document.getElementById('cert-modal');

  if (!modal) return;

  const certPage = document.getElementById('cert-page');

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('modal-lock');

  if (certPage) {
    certPage.classList.remove('modal-lock');
  }

  const img = document.getElementById('cert-modal-img');

  if (img) {
    img.src = '';
  }
}


// =====================================================
// Modal events
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  const close = document.getElementById('cert-modal-close');
  const backdrop = document.getElementById('cert-modal-backdrop');

  if (close) {
    close.addEventListener('click', closeCertModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeCertModal);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCertModal();
    }
  });
});


// =====================================================
// Render certificates
// =====================================================
function renderCerts(options = { category: 'Todos', search: '' }) {
  const grid = document.getElementById('cert-grid');

  if (!grid) return;

  const cat = options.category || 'Todos';
  const q = (options.search || '').trim().toLowerCase();

  const visible = CERTS_DATA.filter(c => {
    if (cat !== 'Todos' && c.category !== cat) return false;

    if (q === '') return true;

    return (
      c.name.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      c.date.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  });

  grid.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'cert-empty';
    empty.textContent = 'No se encontraron certificados.';
    grid.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();

  visible.forEach(c => {
    frag.appendChild(createCertCard(c));
  });

  grid.appendChild(frag);
}


// =====================================================
// Debounce helper
// =====================================================
function debounce(fn, ms = 180) {
  let t;

  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}


// =====================================================
// Certificates controls
// =====================================================
document.addEventListener('DOMContentLoaded', async () => {
  await loadCerts();

  const searchInput = document.getElementById('cert-search-input');
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const openBtn = document.getElementById('btn-open-certs');

  let activeCat = 'Todos';

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(x => {
        x.classList.remove('active');
        x.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      activeCat = btn.dataset.cat || 'Todos';

      renderCerts({
        category: activeCat,
        search: searchInput ? searchInput.value : ''
      });
    });
  });

  if (searchInput) {
    const onSearch = debounce(() => {
      renderCerts({
        category: activeCat,
        search: searchInput.value
      });
    }, 160);

    searchInput.addEventListener('input', onSearch);
  }

  renderCerts({
    category: 'Todos',
    search: ''
  });

  if (openBtn) {
    openBtn.addEventListener('click', async () => {
      await loadCerts();

      renderCerts({
        category: activeCat,
        search: searchInput ? searchInput.value : ''
      });
    });
  }
});