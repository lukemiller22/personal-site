const toggle = document.querySelector('.theme-toggle');
const GOATCOUNTER_ENDPOINT = 'https://lukemiller.goatcounter.com/count';

// Local file previews need the filename that the web server supplies for a directory.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    const url = href.startsWith('/') && !href.startsWith('//')
      ? new URL('.' + href, document.currentScript.src)
      : new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}

// The browser's own toolbar (phone address bar, Safari tab bar) takes this colour.
// It follows the reader's chosen theme, matching the page background in styles.css.
const themeColor = document.querySelector('meta[name="theme-color"]');
const PAGE_COLOR = { light: '#FAF8F2', dark: '#1C1B1A' };

function setTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  if (themeColor) themeColor.content = PAGE_COLOR[dark ? 'dark' : 'light'];
}

setTheme(document.documentElement.dataset.theme);

toggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('luke-theme', next); } catch (_) {}
});

if (location.origin === 'https://lukemiller.site') {
  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.dataset.goatcounter = GOATCOUNTER_ENDPOINT;
  analytics.src = 'https://gc.zgo.at/count.js';
  document.head.append(analytics);
}
