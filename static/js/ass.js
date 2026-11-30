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
			cardsGrid.innerHTML = html;
			cardsGrid.setAttribute('data-directory', activeTab.getAttribute('data-directory'));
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
