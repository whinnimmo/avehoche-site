// ── LOGO SVG ──
const LOGO_SVG = `<svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" fill="#c8a96e"/>
  <text x="22" y="17" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="#0d0d0d" text-anchor="middle" letter-spacing="1">AVE</text>
  <line x1="7" y1="21" x2="37" y2="21" stroke="#0d0d0d" stroke-width=".8" opacity=".4"/>
  <text x="22" y="29" font-family="Georgia,serif" font-size="7.5" fill="#0d0d0d" text-anchor="middle" letter-spacing=".8">HOCHE</text>
  <text x="22" y="37.5" font-family="Georgia,serif" font-size="5" fill="#0d0d0d" text-anchor="middle" letter-spacing=".5">IMMOBILIER</text>
</svg>`;

const LOGO_SVG_SMALL = `<svg width="30" height="30" viewBox="0 0 44 44" fill="none"><rect width="44" height="44" fill="#c8a96e"/><text x="22" y="17" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="#0d0d0d" text-anchor="middle" letter-spacing="1">AVE</text><line x1="7" y1="21" x2="37" y2="21" stroke="#0d0d0d" stroke-width=".8" opacity=".4"/><text x="22" y="29" font-family="Georgia,serif" font-size="7.5" fill="#0d0d0d" text-anchor="middle" letter-spacing=".8">HOCHE</text><text x="22" y="37.5" font-family="Georgia,serif" font-size="5" fill="#0d0d0d" text-anchor="middle" letter-spacing=".5">IMMOBILIER</text></svg>`;

// ── HEADER ──
function injectHeader(activePage) {
  const nav = [
    { href: 'vente.html', label: 'Ventes', key: 'vente' },
    { href: 'estimation.html', label: 'Estimation', key: 'estimation' },
    { href: 'gestion.html', label: 'Gestion', key: 'gestion' },
    { href: 'qui-sommes-nous.html', label: 'L\'agence', key: 'agence' },
  ];

  const navLinks = nav.map(n =>
    `<a href="${n.href}" ${activePage === n.key ? 'class="active"' : ''}>${n.label}</a>`
  ).join('');

  const mobileLinks = nav.map(n =>
    `<a href="${n.href}" onclick="closeMobileNav()">${n.label}</a>`
  ).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <nav class="mobile-nav" id="mobileNav">
      <button class="mobile-nav-close" onclick="closeMobileNav()">✕</button>
      ${mobileLinks}
      <a href="contact.html" onclick="closeMobileNav()">Contact</a>
    </nav>
    <header id="mainHeader">
      <a href="index.html" class="logo-wrap">
        ${LOGO_SVG}
        <div>
          <span class="logo-main">Ave Hoche Immobilier</span>
          <span class="logo-sub">Agence immobilière · Paris 8e</span>
        </div>
      </a>
      <nav class="main-nav">
        ${navLinks}
        <a href="contact.html" class="nav-cta">Nous contacter</a>
      </nav>
      <button class="burger" onclick="openMobileNav()" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </header>
  `);
}

// ── FOOTER ──
function injectFooter() {
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div>
        <div class="footer-logo-wrap">
          ${LOGO_SVG_SMALL}
          <span class="footer-name">Ave Hoche Immobilier</span>
        </div>
        <p class="footer-copy">© 2026 | Tous droits réservés | 15 avenue Hoche, 75008 Paris</p>
      </div>
      <ul class="footer-links">
        <li><a href="https://www.avehoche-immobilier.fr/honoraires.pdf" target="_blank">Nos honoraires</a></li>
        <li><a href="mentions-legales.html">Mentions légales</a></li>
        <li><a href="https://www.la-boite-immo.com/politique-de-gestion-des-donnees-personnelles" target="_blank">Politique RGPD</a></li>
        <li><a href="https://www.avehoche-immobilier.fr/admin/espace_client.php" target="_blank" style="color:var(--or)">Espace propriétaire</a></li>
      </ul>
      <div class="footer-certifs">
        <span class="certif">FNAIM</span>
        <span class="certif">Galian</span>
        <span class="certif">Interkab</span>
      </div>
    </footer>
  `);
}

// ── NAV MOBILE ──
function openMobileNav() { document.getElementById('mobileNav').classList.add('open'); }
function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); }

// ── SCROLL HEADER ──
function initScrollHeader() {
  const header = document.getElementById('mainHeader');
  if (!header) return;
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20));
}

// ── FADE-UP ──
function initFadeUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  initScrollHeader();
  initFadeUp();
});
