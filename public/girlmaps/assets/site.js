// GirlMaps pages: one switch for the App Store listing (like ROAMO's isListingLive).
// Until GirlMaps is live, badges point to DeeplyAi's developer page and say "Coming soon".
// When the listing is live, set APP_STORE_URL to the app's App Store link and republish.
(function () {
  var APP_STORE_URL = ''; // e.g. 'https://apps.apple.com/app/girlmaps/id0000000000'
  window.GIRLMAPS_APP_STORE_URL = APP_STORE_URL;
  if (!APP_STORE_URL) return;
  document.querySelectorAll('[data-appstore]').forEach(function (a) {
    a.href = APP_STORE_URL;
    a.setAttribute('aria-label', 'Download GirlMaps on the App Store');
    var small = a.querySelector('[data-badge-small]');
    if (small) small.textContent = 'Download on the';
  });
})();
