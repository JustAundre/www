//
// Configurations (Global)
//
// Prevent race conditions
document.addEventListener("DOMContentLoaded", () => {
	// Load Lucide Icons
	if (typeof lucide.createIcons == "function") lucide.createIcons();
	//
	// Configure Marked.js
	if (typeof marked == "object") {
		marked.setOptions({gfm: true, breaks: true});
		marked.use(window.markedGfmHeadingId.gfmHeadingId());
		marked.use(window.markedAlert.default ? window.markedAlert.default() : window.markedAlert());
	}
});
//
// Initialize filter for HTML sanitization
const sanitizer = new Sanitizer();
//
// Identify key items
const root = document.documentElement,
	config = JSON.parse(localStorage.getItem("config"));

//
// Global Helpers
//
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

//
// Load User Configurations
//
if (config) {
	root.setAttribute("data-theme", config.theme);
	root.setAttribute("data-motion", config.motion);
} else {
	if (window.matchMedia("(prefers-color-scheme: light)").matches) {
		root.setAttribute("data-theme", "light");
	} else {
		root.setAttribute("data-theme", "dark");
	}
	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		root.setAttribute("data-motion", "true");
	} else {
		root.setAttribute("data-motion", "false");
	}
}
