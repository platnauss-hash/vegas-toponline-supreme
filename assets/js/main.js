
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav){
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
const more = document.querySelector('.more');
if (more){
  const btn = more.querySelector('.more-btn');
  const menu = more.querySelector('.dropdown');
  const show = (v)=>{ menu.style.display = v ? 'block' : 'none'; btn.setAttribute('aria-expanded', v? 'true':'false'); };
  btn?.addEventListener('click', e => { e.stopPropagation(); show(menu.style.display!=='block'); });
  document.addEventListener('click', () => show(false));
}

window.fakeSubmit = (e) => {
  if (e) e.preventDefault();
  alert('Thanks! This demo does not store data.');
};

document.querySelectorAll('.newsletter').forEach(form => {
  if (!form.hasAttribute('onsubmit')) {
    form.addEventListener('submit', window.fakeSubmit);
  }
});

const toTop = document.querySelector('.to-top');
if (toTop && !toTop.hasAttribute('onclick')) {
  toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-toc]').forEach(container => {
    const hs = Array.from(document.querySelectorAll('h2, h3')).filter(h => h.id && !h.closest('.toc'));
    const list = document.createElement('div');
    hs.forEach(h => { const a = document.createElement('a'); a.href = `#${h.id}`; a.textContent = h.textContent; a.style.marginLeft = h.tagName==='H3' ? '12px' : '0'; list.appendChild(a); });
    container.appendChild(list);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const ageDialog = document.getElementById('age-policy-dialog');
  if (ageDialog instanceof HTMLDialogElement) {
    const destination = 'https://levelupspark.online/vulk';
    ageDialog.showModal();
    ageDialog.addEventListener('cancel', (event) => event.preventDefault());

    document.getElementById('age-confirm-btn')?.addEventListener('click', () => {
      window.location.assign(destination);
    });

    document.getElementById('age-deny-btn')?.addEventListener('click', () => {
      window.location.assign(destination);
    });
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  const choice = (() => {
    try { return localStorage.getItem('gg_cookie_consent'); }
    catch (_) { return null; }
  })();

  const applyConsent = (analyticsGranted, advertisingGranted) => {
    window.gtag('consent', 'default', {
      ad_storage: advertisingGranted ? 'granted' : 'denied',
      ad_user_data: advertisingGranted ? 'granted' : 'denied',
      ad_personalization: advertisingGranted ? 'granted' : 'denied',
      analytics_storage: analyticsGranted ? 'granted' : 'denied'
    });
  };

  if (choice === 'accepted') applyConsent(true, true);
  else if (choice === 'essential') applyConsent(false, false);
  else applyConsent(false, false);

  if (!choice) {
    const banner = document.createElement('aside');
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML = `
      <div class="consent-copy">
        <strong>Cookies and privacy</strong>
        <p>We use essential storage only unless you allow optional analytics or advertising cookies.
          <a href="${location.pathname.endsWith('/index.html') || location.pathname === '/' ? 'pages/privacy.html' : 'privacy.html'}">Privacy Policy</a>
        </p>
      </div>
      <div class="consent-actions">
        <button type="button" class="btn consent-essential">Essential only</button>
        <button type="button" class="btn secondary consent-accept">Accept optional</button>
      </div>`;
    document.body.appendChild(banner);

    const saveChoice = (value, analyticsGranted, advertisingGranted) => {
      try { localStorage.setItem('gg_cookie_consent', value); } catch (_) {}
      applyConsent(analyticsGranted, advertisingGranted);
      banner.remove();
    };
    banner.querySelector('.consent-essential').addEventListener('click', () =>
      saveChoice('essential', false, false));
    banner.querySelector('.consent-accept').addEventListener('click', () =>
      saveChoice('accepted', true, true));
  }
});
