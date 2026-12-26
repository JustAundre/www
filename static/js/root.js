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
const tabs = document.querySelectorAll("#tabs>.sidebar-tab"),
	cardsGrid = document.querySelector("#card-grid"),
	shifterLeft = document.querySelector("#shift-previous"),
	shifterRight = document.querySelector("#shift-next");
let focus = 1
//
//
function unixDatify(unixSeconds) {
	return new Date(unixSeconds * 1000).toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
//
//
async function cardRefetch(parent, active) {
	const dir = active.getAttribute("data-directory"),
		response = await fetch(`/data/${dir}.json`),
		data = JSON.parse(await response.text()),
		interval = 1000 / data.length;
	let i = 0;
	if (!response.ok) throw Error(`Data for "${dir}" does not exist.`);
	for (card of parent.querySelectorAll("li.card")) {
		card.remove();
	}
	for (const cardData of data) {
		i++
		const clone = document.querySelector(`#${dir}-card-template`).content.cloneNode(true);
		let elements = {};
		elements["card"] = clone.querySelector("li.card");
		elements["title"] = elements["card"].querySelector(".title a");
		elements["titleAlt"] = elements["card"].querySelector(".title");
		elements["license"] = elements["card"].querySelector(".links .license");
		elements["source"] = elements["card"].querySelector(".links .source");
		elements["wiki"] = elements["card"].querySelector(".links .wiki");
		elements["release"] = elements["card"].querySelector(".release");
		elements["revision"] = elements["card"].querySelector(".revision");
		elements["description"] = elements["card"].querySelector(".description");
		elements["postscript"] = elements["card"].querySelector(".postscript");
		elements["card"].style.setProperty("--accent-hue", cardData.accentHue);
		elements["card"].style.setProperty("--data-interval", `${interval * i}ms`);
		if (elements["title"]) {
			elements["title"].href = cardData.url;
			elements["title"].textContent = cardData.title;
		} else if (elements["titleAlt"]) {
			elements["titleAlt"].textContent = cardData.title;
		}
		if (elements["license"]) {
			elements["license"].textContent = cardData.licenseName;
			elements["license"].setAttribute("href", cardData.licenseUrl);
		}
		if (elements["source"]) {
			elements["source"].setAttribute("href", cardData.sourceUrl);
		}
		if (elements["wiki"]) {
			elements["wiki"].setAttribute("href", cardData.wikiUrl);
		}
		if (elements["release"]) {
			elements["release"].textContent = `Created ${unixDatify(cardData.creationTimestamp)}`;
		}
		if (elements["revision"]) {
			elements["revision"].textContent = `Revised ${unixDatify(cardData.modificationTimestamp)}`;
		}
		elements["description"].setHTML(marked.parse(cardData.description), { sanitizer });
		elements["postscript"].setHTML(marked.parse(cardData.subtext), { sanitizer });
		parent.appendChild(clone);
	}
	parent.setAttribute("data-directory", active.getAttribute("data-directory"));
}
//
//
function listenerReset(parent) {
	for (const element of parent.querySelectorAll(".divergent-accent")) {
		element.addEventListener("mouseenter", () => {
			if (root.getAttribute("data-motion") == "true") {
				root.style.setProperty("--accent-hue", element.style.getPropertyValue("--accent-hue"));
			}
		});
		element.addEventListener("mouseleave", () => root.style.removeProperty("--accent-hue"));
	}
}
//
//
function shifter(offset) {
	const target = document.querySelector(`#tabs > :nth-child(${focus + offset})`);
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
		for (const tab of tabs) tab.removeAttribute("aria-current");
		active.setAttribute("aria-current", "");
		await cardRefetch(cardsGrid, active);
		listenerReset(cardsGrid);
		focus = Array.from(active.parentElement.children).indexOf(active) + 1;
		shifter(0);
	});
	//
	// Disable non-functional entries
	(async function () {
		const check = await fetch(`/data/${active.getAttribute("data-directory")}.json`, { method: "HEAD" });
		if (check.ok) {
			active.removeAttribute("disabled");
		}
		//
		// Activate the Projects sidebar tab on load
		document.querySelector(`[data-directory="projects"]`).click();
	})();
}
