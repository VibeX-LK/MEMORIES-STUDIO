(() => {
  'use strict';
  let deferred = null;
  const display = matchMedia('(display-mode: standalone)');
  const installed = () => display.matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  const button = document.getElementById('pwaInstall');
  const modal = document.getElementById('pwaHelp');
  const message = document.getElementById('pwaHelpText');
  const close = document.getElementById('pwaHelpClose');
  const secure = window.isSecureContext && /^https?:$/.test(location.protocol);
  let justInstalled = false;
  function refresh() { button.hidden = installed() || justInstalled || !secure; }
  function showHelp() {
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(navigator.userAgent);
    message.textContent = ios ? 'Open this site in Safari, tap Share, then Add to Home Screen. Enable Open as Web App if offered, then tap Add.' : android ? 'Open this site in Chrome, tap the three-dot menu, then Install app or Add to Home screen.' : 'In Chrome, use the install icon in the address bar or the browser menu. In Edge, open the menu, choose Apps, then Install this site as an app. If already installed, launch Memories Studio from your Start menu.';
    modal.hidden = false; close.focus();
  }
  function hideHelp() { modal.hidden = true; if (!button.hidden) button.focus(); }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; refresh(); });
  window.addEventListener('appinstalled', () => { deferred = null; justInstalled = true; hideHelp(); refresh(); });
  display.addEventListener?.('change', refresh);
  button.addEventListener('click', async () => {
    if (!deferred) return showHelp();
    const prompt = deferred; deferred = null;
    try { await prompt.prompt(); const result = await prompt.userChoice; if (result.outcome === 'accepted') justInstalled = true; } catch { showHelp(); }
    refresh();
  });
  close.addEventListener('click', hideHelp);
  modal.addEventListener('click', e => { if (e.target === modal) hideHelp(); });
  document.addEventListener('keydown', e => { if (!modal.hidden && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); hideHelp(); } else if (!modal.hidden && e.key === 'Tab') { e.preventDefault(); close.focus(); } }, true);
  if ('launchQueue' in window) window.launchQueue.setConsumer(() => { /* Preserve the open editing session. */ });
  refresh();
  if (secure && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(err => console.warn('Offline setup unavailable:', err));
})();
