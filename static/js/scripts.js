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
	//
	// Give functionality to back button if present
	const backButton = $(`[aria-label="Return to previous page"]`);
	if (backButton) backButton.addEventListener("click", () => history.back());
});
//
// Initialize filter for HTML sanitization
const sanitizer = typeof Sanitizer === "function" ? new Sanitizer() : undefined;

//
// Global Shorthands
//
const root = document.documentElement,
	config = JSON.parse(localStorage.getItem("config")) ?? {},
	delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
	$ = (q) => document.querySelector(q),
	$$ = (q) => document.querySelectorAll(q);

//
// Load User Configurations
//
const prefersLight = window.matchMedia("(prefers-color-scheme: light)"),
	prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");
function applyConfig() {
	const scheme = config["color-scheme"],
		motion = config["transitions-and-motion"];
	//
	// Anything other than an explicit choice follows the system
	const light = scheme === "Light" || (scheme !== "Dark" && prefersLight.matches),
		moving = motion === "On" || (motion !== "Off" && !prefersStill.matches);
	root.setAttribute("data-theme", light ? "light" : "dark");
	root.setAttribute("data-motion", String(moving));
	root.style.setProperty("--saturation", config.saturation ?? 1);
}
function commitConfig() {
	localStorage.setItem("config", JSON.stringify(config));
	applyConfig();
}
applyConfig();
prefersLight.addEventListener("change", applyConfig);
prefersStill.addEventListener("change", applyConfig);
