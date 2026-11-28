// ==UserScript==
// @name         Populii Fill (auto-update)
// @match        https://app.populii.ai/*
// @run-at       document-end
// ==/UserScript==
fetch('https://raw.githubusercontent.com/chiheche/populii-fill/main/fill.js?t='+Date.now()).then(r=>r.text()).then(t=>(0,eval)(t));
