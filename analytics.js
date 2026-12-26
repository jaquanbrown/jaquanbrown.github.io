// Google Analytics for jaquanbrown.com. Local previews aren't counted.
(() => {
  const ID = 'G-ZBZ3HBZVJX';
  const isLive = ['jaquanbrown.com', 'www.jaquanbrown.com'].includes(location.hostname);
  if (!isLive) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  // No ad tracking for anyone, and no analytics cookies in Europe, the UK or Switzerland.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'],
  });
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.append(script);

  // Count clicks on Email and Résumé. The email address itself is never sent.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="mailto:"]');
    if (link) gtag('event', 'email_click', { link_name: link.textContent.trim() });
  });
})();
