// ==UserScript==
// @name         YouTubeMusicTitleChanger
// @namespace    https://github.com/NotADucc/YouTubeMusicTitleChanger
// @version      1.0.0
// @description  changes youtube music to youtube for tuna obs
// @author       https://github.com/NotADucc
// @match        *://*.music.youtube.com/*
// @run-at       document-body
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    let last_title = document.title;

    new MutationObserver(function (mutations) {
        const current_title = document.title;
        if (current_title === last_title) {
			return;
        }
		last_title = current_title;
		document.title = current_title.replace(' Music', '');
		console.log("Title changed:", document.title);
    }).observe(document.head, { childList: true, subtree: true, characterData: true });
})();