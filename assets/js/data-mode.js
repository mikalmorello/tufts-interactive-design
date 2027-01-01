// The one switch between mock and live data. Load it in <head>, before the site's own scripts.
// Empty: mock data, with the banner and the Beta tag. An address: live data from there, and both go away.
// See the README for what live data needs first. Anything that could cost money needs the owner's approval.
window.LIVE_DATA_URL = '';

(function () {
  var live = Boolean(window.LIVE_DATA_URL);
  // The site's CSS hides its Beta tag under html[data-mode="live"].
  document.documentElement.setAttribute('data-mode', live ? 'live' : 'mock');
  if (live) return;

  var KEY = 'mock-banner-closed';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) { /* storage blocked: show it */ }

  function show() {
    var banner = document.createElement('aside');
    banner.id = 'mock-banner';
    banner.setAttribute('aria-label', 'Site status');
    banner.style.cssText = 'position:relative;z-index:10;display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;margin:0;padding:0 44px;background:#1f2328;color:#fff;font:13px/1.4 system-ui,sans-serif;letter-spacing:normal;text-align:center';
    banner.appendChild(document.createTextNode('Beta mode: mock data'));
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '\u00d7';
    close.setAttribute('aria-label', 'Close');
    close.style.cssText = 'position:absolute;right:0;top:0;width:44px;height:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:20px/1 system-ui,sans-serif;cursor:pointer';
    close.onclick = function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* closed until the next page load */ }
      banner.remove();
    };
    banner.appendChild(close);
    banner.style.minHeight = '32px';
    // After a skip link, so that stays the first thing the keyboard reaches.
    var skip = document.querySelector('body > .skip');
    if (skip) skip.after(banner); else document.body.prepend(banner);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
