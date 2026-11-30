// ==UserScript==
// @name         Populii Fill (auto-update)
// @namespace    chiheche
// @version      2
// @description  Loads the latest Fill button from GitHub on every page load
// @match        https://app.populii.ai/*
// @run-at       document-end
// @inject-into  page
// @noframes
// ==/UserScript==
(function(){
  if (window.__fillLoader) return; window.__fillLoader = 1;
  fetch('https://raw.githubusercontent.com/chiheche/populii-fill/main/fill.js?t=' + Date.now())
    .then(function(r){ if (!r.ok) throw r.status; return r.text(); })
    .then(function(t){ (0, eval)(t); })
    .catch(function(e){ console.warn('Fill load failed', e); });
})();
