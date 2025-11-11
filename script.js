/*
 * script.js — Standard JavaScript starter for `first-repo`
 * - Small DOM helpers ($, $$, on)
 * - Safe DOMContentLoaded init
 * - Example event handlers (toggle, form submit)
 * - Exposes window.app for debugging
 */
'use strict';
(function () {
	// Simple selectors
	const $ = (selector, ctx = document) => ctx.querySelector(selector);
	const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

	// Event helper
	const on = (el, evt, handler, opts) => {
		if (!el) return;
		el.addEventListener(evt, handler, opts);
	};

	// Small debounce utility
	const debounce = (fn, wait = 200) => {
		let t;
		return (...args) => {
			clearTimeout(t);
			t = setTimeout(() => fn.apply(this, args), wait);
		};
	};

	// App initialization
	function init() {
		// Populate year element if present
		const yearEl = $('#year');
		if (yearEl) yearEl.textContent = new Date().getFullYear();

		// Example: toggle a CSS class on the body when #toggle-theme is clicked
		const toggleBtn = $('#toggle-theme');
		on(toggleBtn, 'click', () => {
			document.body.classList.toggle('dark');
		});

		// Example: log form submissions for any forms in the page (prevents default submit)
		const forms = $$('form');
		forms.forEach((form) => {
			on(form, 'submit', (e) => {
				e.preventDefault();
				const data = Object.fromEntries(new FormData(form).entries());
				console.log('Form submit captured:', data);
			});
		});

		// Example: window resize handler (debounced)
		on(window, 'resize', debounce(() => {
			console.log('Window resized to', window.innerWidth, 'x', window.innerHeight);
		}, 150));

		console.log('script.js initialized');
	}

	// Auto-init when DOM is ready
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

	// Expose tiny API for debugging in the console
	window.app = window.app || {};
	Object.assign(window.app, { init, $, $$, on, debounce });

})();
