/* Counts page views, store button taps and tool use. No cookies, nothing saved on the device,
   a new random id per page load. The same file runs on every Garoono site. */
(function () {
  var KEY = 'phc_gkPgDRsNEVvfbgILlnmekMOOFPZJtJypom6UNBprB5S'; // public PostHog key, project xlsheetai-web
  var site = location.hostname.replace(/^www\./, '');
  var live = !/^(localhost|127\.|\[::1\])/.test(location.hostname) && location.protocol === 'https:';
  var id = 'site-' + Math.random().toString(36).slice(2) + Date.now().toString(36);

  window.siteTrack = function (event, props) {
    if (!live || navigator.webdriver) return;
    var from = '';
    try { from = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    var p = { site: site, page: location.pathname, from: from, $process_person_profile: false };
    for (var k in props) p[k] = props[k];
    fetch('https://us.i.posthog.com/i/v0/e/', {
      method: 'POST', mode: 'no-cors', keepalive: true,
      body: JSON.stringify({ api_key: KEY, event: event, distinct_id: id, properties: p })
    }).catch(function () {});
  };

  function onStore(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var play = a.hostname === 'play.google.com', apple = a.hostname === 'apps.apple.com';
    if (!play && !apple) return;
    if (play && /[?&]id=(in|com)\.garoono\./.test(a.href)) {
      // Shows up in Play Console and the install referrer as source = site, content = page
      var u = new URL(a.href);
      if (!u.searchParams.get('referrer')) {
        u.searchParams.set('referrer', 'utm_source=' + site + '&utm_medium=website&utm_content=' + (location.pathname.replace(/^\/|\/$|\.html$/g, '') || 'home'));
        a.href = u.href;
      }
    }
    window.siteTrack('site_store_click', { store: play ? 'play' : 'apple', app: a.href.replace(/.*(?:id=|\/id)([\w.]+).*/, '$1'), in_tool: !!a.closest('[data-tool]') });
  }
  addEventListener('click', onStore, true);
  addEventListener('auxclick', onStore, true);
  window.siteTrack('site_pageview');
})();
