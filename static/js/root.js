//
// Configurations
//
// Sanitization
sanitizer.allowAttribute("class");
sanitizer.allowAttribute("style");

//
// Variables & Functions
//
// Locate core elements
const tabs = document.querySelectorAll("#tabs .sidebar-tab"),
	cardsGrid = document.querySelector("#card-grid"),
	shifterLeft = document.querySelector("#shift-previous"),
	shifterRight = document.querySelector("#shift-next");
let focus = 1;
//
//
function unixDatify(unixSeconds) {
	return new Date(unixSeconds * 1000).toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}
//
//
function setOptionalLink(element, href, text) {
	if (!element) return;
	if (text !== undefined) element.textContent = text;
	if (href) {
		element.setAttribute("href", href);
	} else {
		element.removeAttribute("href");
	}
}
//
//
function renderMarkdown(parent, markdown = "") {
	if (!parent) return;
	const html = marked.parse(markdown) || markdown;
	if (
		typeof parent.setHTML === "function" &&
		typeof sanitizer !== "undefined"
	) {
		parent.setHTML(html, {sanitizer});
	} else {
		parent.textContent = markdown;
	}
}
//
//
function buildCard(cardData, index, totalCount, template) {
	const fragment = template.content.cloneNode(true);
	const card = fragment.querySelector(".card");
	if (!card) return fragment;
	const step = index + 1;
	const intervalMs = totalCount > 0 ? (500 / totalCount) * step : 0;
	if (cardData.accentHue !== undefined) {
		card.style.setProperty("--accent-hue", cardData.accentHue);
	}
	card.style.setProperty("--data-interval", `${intervalMs}ms`);
	const titleElement = card.querySelector(".title"),
		titleText = cardData.title,
		releaseElement = card.querySelector(".release"),
		revisionElement = card.querySelector(".revision");
	if (titleElement) {
		if (cardData.url) {
			const link = document.createElement("a");
			link.href = cardData.url;
			link.textContent = titleText;
			titleElement.replaceChildren(link);
		} else {
			titleElement.textContent = titleText;
		}
	}
	setOptionalLink(
		card.querySelector(".links .license"),
		cardData.licenseUrl,
		cardData.licenseName,
	);
	setOptionalLink(card.querySelector(".links .source"), cardData.sourceUrl);
	setOptionalLink(card.querySelector(".links .wiki"), cardData.wikiUrl);
	if (releaseElement && cardData.creationTimestamp !== undefined) {
		releaseElement.textContent = `Created ${unixDatify(cardData.creationTimestamp)}`;
	}
	if (revisionElement && cardData.modificationTimestamp !== undefined) {
		revisionElement.textContent = `Revised ${unixDatify(cardData.modificationTimestamp)}`;
	}
	renderMarkdown(card.querySelector(".description"), cardData.description);
	renderMarkdown(card.querySelector(".postscript"), cardData.subtext);
	return fragment;
}
//
//
async function cardRefetch(parent, active) {
	const template =
		document.getElementById(`${active}-card-template`) ??
		document.getElementById("default-card-template");
	if (!template) {
		console.warn(`No card template found for "${active}" or default.`);
		return;
	}
	let data;
	try {
		const response = await fetch(`/data/${active}.json`);
		if (!response.ok) {
			throw new Error(
				`HTTP ${response.status} while fetching: /data/${active}.json`,
			);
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
	const nextCards = data.map((cardData, index) =>
		buildCard(cardData, index, data.length, template),
	);
	parent.replaceChildren(...nextCards);
}
//
//
function listenerReset(parent) {
	for (const element of parent.querySelectorAll(".divergent-accent")) {
		element.addEventListener("mouseenter", () => {
			if (root.getAttribute("data-motion") == "true") {
				root.style.setProperty(
					"--accent-hue",
					element.style.getPropertyValue("--accent-hue"),
				);
			}
		});
		element.addEventListener("mouseleave", () =>
			root.style.removeProperty("--accent-hue"),
		);
	}
}
//
//
function shifter(offset) {
	const target = document.querySelector(
		`#tabs > :nth-child(${focus + offset})`,
	);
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
for (const active of tabs) {
	// Swap out cards when a new tab is selected
	active.addEventListener("click", async () => {
		if (active.hasAttribute("aria-current")) return;
		for (const tab of tabs) tab.removeAttribute("aria-current");
		active.setAttribute("aria-current", "");
		await cardRefetch(cardsGrid, active.getAttribute("data-directory"));
		listenerReset(cardsGrid);
		focus = Array.from(active.parentElement.children).indexOf(active) + 1;
		shifter(0);
	});
	//
	// Disable non-functional entries
	(async function () {
		const check = await fetch(
			`/data/${active.getAttribute("data-directory")}.json`,
			{method: "HEAD"},
		);
		if (check.ok) {
			active.removeAttribute("disabled");
		}
		//
		// Activate the Projects sidebar tab on load
		document.querySelector(`[data-directory="projects"]`).click();
	})();
}
