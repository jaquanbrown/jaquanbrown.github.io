(() => {
  const ID = 'G-ZBZ3HBZVJX';
  const isLive = ['jaquanbrown.com', 'www.jaquanbrown.com'].includes(location.hostname);
  if (!isLive) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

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

  // Links to count by name in Google Analytics.
  // Left: part of the link's address. Right: the name shown in reports.
  const namedLinks = {
    'mailto:': 'email_click',
    'open.spotify.com/playlist': 'playlist_click',
    'linkedin.com/in/': 'linkedin_click',
    'github.com/jaquanbrown': 'github_click',
    'joinrio.social': 'rio_click',
    'foster-navigator': 'foster_navigator_click',
    'brownintelligencepartners.com': 'bip_click',
  };

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;

    for (const address in namedLinks) {
      if (link.href.includes(address)) {
        gtag('event', namedLinks[address], { link_name: link.textContent.trim() });
      }
    }
  });
})();
