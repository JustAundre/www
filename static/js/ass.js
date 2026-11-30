// Marked.js configs
marked.setOptions({
	gfm: true,
	breaks: true
});
marked.use(window.markedGfmHeadingId.gfmHeadingId());
marked.use(window.markedAlert.default ? window.markedAlert.default() : window.markedAlert());
//
// Sanitization configurations
const sanitizer = new Sanitizer();
sanitizer.allowAttribute('class');
sanitizer.allowAttribute('style');
//
// Handle active states for sidebar tabs
const tabs = document.querySelectorAll('[aria-label="Sections"]>.sidebar-tab'),
	cardsGrid = document.querySelector('#cards-grid');
for (const activeTab of tabs) {
	activeTab.addEventListener('click', () => {
		for (const tab of tabs) {
			tab.removeAttribute('aria-current');
		}
		activeTab.setAttribute('aria-current', '');
		//
		// Switch out displayed cards to match the active sidebar tab
		(async function() {
			const response = await fetch(`/static/html/cards/${activeTab.getAttribute('data-directory')}.html`),
			html = await response.text();
			cardsGrid.setHTML(html, {sanitizer});
			cardsGrid.setAttribute('data-directory', activeTab.getAttribute('data-directory'));
			//
			// Render Markdown for all text content
			for (const md of cardsGrid.querySelectorAll('.postscript, .description')) {
				console.log(md.innerHTML)
				if (md.innerHTML != null) {
					md.setHTML(marked.parse(md.innerHTML), { sanitizer });
				}
			}
			//
			// Apply divergent accent color of hovered project card to whole page
			for (const card of cardsGrid.querySelectorAll('.divergent-accent')) {
				card.addEventListener('mouseenter', () => {
					if (root.getAttribute('data-motion') == 'true') {
						root.setAttribute('style', card.getAttribute('style'));
					}
				});
				card.addEventListener('mouseleave', () => {
					root.setAttribute('style', '');
				});
			}
		})();
	});
}
//
// Activate the Projects sidebar tab on load
document.querySelector('[data-directory="projects"]').click();
