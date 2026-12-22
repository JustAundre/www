const root = document.documentElement
const config = JSON.parse(localStorage.getItem('userConfig'));
if (config) {
	root.setAttribute('data-theme', config.theme);
	root.setAttribute('data-motion', config.motion);
	root.setAttribute('data-dyslexic', config.dyslexic);
} else {
	if (window.matchMedia("(prefers-color-scheme: light)").matches) {
		root.setAttribute('data-theme', 'light');
	} else {
		root.setAttribute('data-theme', 'dark');
	}
	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		root.setAttribute('data-motion', 'true');
	} else {
		root.setAttribute('data-motion', 'false');
	}
	root.setAttribute('data-dyslexic', 'false');
}
lucide.createIcons();
