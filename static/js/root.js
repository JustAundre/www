//
// Variables & Functions
//
// Locate core elements
const tabs = $$("#tabs .sidebar-tab"),
	cardsGrid = $("#card-grid"),
	shifterLeft = $("#shift-previous"),
	shifterRight = $("#shift-next");
let focus = 1;
//
//
function unixDatify(unixSeconds) {
	return new Date(unixSeconds * 1000).toLocaleDateString(undefined, {month: "short", day: "numeric", year: "numeric"});
}
//
//
function buildCard(data, index, total, template) {
	const card = template.content.firstElementChild.cloneNode(true);
	const $ = (selector) => card.querySelector(selector);
	const setText = (selector, text) => {
		const element = $(selector);
		if (element && text !== undefined) element.textContent = text;
	};
	const setLink = (selector, href, text) => {
		setText(selector, text);
		if (href) $(selector)?.setAttribute("href", href);
		else $(selector)?.removeAttribute("href");
	};
	const setDate = (selector, label, seconds) => {
		if (seconds !== undefined) setText(selector, `${label} ${unixDatify(seconds)}`);
	};
	const renderMarkdown = (element, markdown = "") => {
		if (!element) return;
		if (element.setHTML) element.setHTML(marked.parse(markdown), {sanitizer});
		else element.textContent = markdown;
	};
	card.style.setProperty("--accent-hue", data.accentHue ?? "");
	card.style.setProperty("--data-interval", `${(500 / total) * (index + 1)}ms`);
	setLink(".title", data.url, data.title);
	setLink(".links .license", data.licenseUrl, data.licenseName);
	setLink(".links .source", data.sourceUrl);
	setLink(".links .wiki", data.wikiUrl);
	setDate(".release", "Created", data.creationTimestamp);
	setDate(".revision", "Revised", data.modificationTimestamp);
	renderMarkdown($(".description"), data.description);
	renderMarkdown($(".postscript"), data.subtext);
	return card;
}
//
//
async function cardRefetch(parent, active) {
	const template =
		document.getElementById(`${active}-card-template`) ?? document.getElementById("default-card-template");
	if (!template) {
		console.warn(`No card template found for "${active}" or default.`);
		return;
	}
	let data;
	try {
		const response = await fetch(`/data/${active}.json`);
		if (!response.ok) {
			throw Error(`HTTP ${response.status} while fetching: /data/${active}.json`);
		}
		data = await response.json();
	} catch (err) {
		console.error(err);
		return;
	}
	if (!Array.isArray(data)) {
		console.error(`Expected an array in /data/${active}.json`);
		return;
	}
	parent.setAttribute("data-directory", active);
	const nextCards = data.map((cardData, index) => buildCard(cardData, index, data.length, template));
	parent.replaceChildren(...nextCards);
}
//
//
function shifter(offset) {
	const target = $(`#tabs > :nth-child(${focus + offset})`);
	if (target) {
		target.scrollIntoView();
		focus += offset;
	} else {
		throw Error(`A ${focus + offset}nth child does not exist.`);
	}
}

//
// Main
//
// Provide functionality to horizontal scrollers
shifterRight.addEventListener("click", () => shifter(1));
shifterLeft.addEventListener("click", () => shifter(-1));
//
// Swap out cards when a new tab is selected
for (const active of tabs) {
	active.addEventListener("click", async () => {
		if (active.hasAttribute("aria-current")) return;
		for (const tab of tabs) tab.removeAttribute("aria-current");
		active.setAttribute("aria-current", "");
		await cardRefetch(cardsGrid, active.getAttribute("data-directory"));
		focus = Array.from(active.parentElement.children).indexOf(active) + 1;
		shifter(0);
	});
}
//
// Disable non-functional tabs
Promise.allSettled(
	[...tabs].map(async (tab) => {
		const {ok} = await fetch(`/data/${tab.dataset.directory}.json`, {method: "HEAD"});
		if (ok) tab.removeAttribute("disabled");
	}),
).then(() => $(`[data-directory="projects"]`).click());
//
// Propogate card hues to root when hovering
cardsGrid.addEventListener("pointerover", ({target}) => {
	const accent = target.closest(".divergent-accent");
	if (accent && root.dataset.motion === "true") {
		root.style.setProperty("--accent-hue", accent.style.getPropertyValue("--accent-hue"));
	} else root.style.removeProperty("--accent-hue");
});
cardsGrid.addEventListener("pointerleave", () => root.style.removeProperty("--accent-hue"));
