//
// Configurations
//
// Marked.js
marked.setOptions({
	gfm: true,
	breaks: true
});
marked.use(window.markedGfmHeadingId.gfmHeadingId());
marked.use(window.markedAlert.default ? window.markedAlert.default() : window.markedAlert());
//
// Sanitization
const sanitizer = new Sanitizer();
sanitizer.allowAttribute('class');
sanitizer.allowAttribute('style');
//
//
lucide.createIcons();





//
// Variables & Functions
//
// Locate core elements
const tabs = document.querySelectorAll('#tabs>.sidebar-tab'),
	cardsGrid = document.querySelector('#card-grid'),
	shifterLeft = document.querySelector('#shift-previous'),
	shifterRight = document.querySelector('#shift-next');
let focus = 1
//
//
async function cardRefetch(active) {
	const response = await fetch(`/static/html/cards/${active.getAttribute('data-directory')}.html`),
		html = await response.text();
	if (!response.ok) throw Error(`Cardset for "${active.getAttribute('data-directory')}" does not exist.`);
	cardsGrid.setHTML(html, { sanitizer });
	cardsGrid.setAttribute('data-directory', active.getAttribute('data-directory'));
	//
	// Render Markdown for all text content
	for (const md of cardsGrid.querySelectorAll('.postscript, .description')) {
		md.setHTML(marked.parse(md.innerHTML), { sanitizer });
	}
}
//
//
function listenerReset(parent) {
	for (const element of parent.querySelectorAll('.divergent-accent')) {
		element.addEventListener('mouseenter', () => {
			if (root.getAttribute('data-motion') == 'true') {
				root.setAttribute('style', element.getAttribute('style'));
			}
		});
		element.addEventListener('mouseleave', () => root.setAttribute('style', ''));
	}
}
//
//
function shifter(offset) {
	const target = document.querySelector(`#tabs > :nth-child(${focus + offset})`);
	if (target) {
		target.scrollIntoView();
		focus+=offset
	} else {
		throw Error(`A ${focus + offset}nth child does not exist.`)
	}
}





//
// Main
//
// Provide functionality to horizontal scrollers
shifterRight.addEventListener('click', () => shifter(1));
shifterLeft.addEventListener('click', () => shifter(-1));
//
// Swap out cards when a new tab is selected
for (const active of tabs) {
	active.addEventListener('click', async () => {
		for (const tab of tabs) tab.removeAttribute('aria-current');
		active.setAttribute('aria-current', '');
		await cardRefetch(active);
		listenerReset(cardsGrid);
		focus = Array.from(active.parentElement.children).indexOf(active) + 1;
		shifter(0);
	});
}
//
// Activate the Projects sidebar tab on load
document.querySelector('[data-directory="projects"]').click();
