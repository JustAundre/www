//
// Configuration
//
// Sanitization
sanitizer.allowElement("img");
//
// Locate key elements
const blog = $("#blog-tab"),
	index = $("#index-tab"),
	switchTabs = $(`[aria-label="Switch Tabs"]`);

//
// Functions
//
// URL validation function
async function statusChk(url) {
	const check = await fetch(url, {method: "HEAD"});
	if (!check.ok) {
		url = `${window.location.origin}/docs/`;
		if (check.status == 400) {
			url += `status/400.md`;
		} else if (check.status == 404) {
			url += `docs/status/404.md`;
		}
	}
	return {url: url, ok: check.ok};
}
//
// Force the browser to rerender an element
function rerender(element) {
	element.hidden = !element.hidden;
	void element.offsetHeight;
	element.hidden = !element.hidden;
}
//
// Add functionality for the index toggle button
switchTabs.addEventListener("click", () => {
	blog.hidden = !blog.hidden;
	index.hidden = !blog.hidden;
});

//
// Rendering
//
const query = new URLSearchParams(window.location.search).get("q") || "status/400.md",
	querySplit = query.split("/");
(async function () {
	// Fetch & render document
	try {
		const contentURL = (await statusChk(`${window.location.origin}/docs/${query}`)).url,
			contentResponse = await fetch(contentURL),
			contentMD = await contentResponse.text();
		blog.setHTML(marked.parse(contentMD), {sanitizer});
	} catch (error) {
		console.error(error);
	}
	//
	// Fetch & render index
	try {
		const indexURL = querySplit[0] === "projects" ? `${window.location.origin}/docs/indexes/${querySplit[1]}.md` : null;
		if (indexURL && (await statusChk(indexURL)).ok) {
			indexResponse = await fetch(indexURL);
			indexContent = await indexResponse.text();
			index.setHTML(marked.parse(Document.parseHTML(indexContent, {sanitizer})));
			switchTabs.removeAttribute("disabled");
		}
	} catch (error) {
		console.error(error);
	}
	//
	// Create table of contents
	try {
		const $ = (q) => blog.querySelector(q),
			$$ = (q) => blog.querySelectorAll(q);
		tocHeader = document.createElement("h2");
		tocHeader.textContent = "Table of Contents";
		if ($("h1 ~ h2")) {
			$("h1 ~ h2").before(tocHeader);
		} else if ($(":last-child")) {
			$("& > :last-child").after(tocHeader);
		} else {
			throw Error("Cannot create a table of contents with no elements!");
		}
		let tocMD = "";
		for (element of $$("h1, h2, h3, h4, h5, h6")) {
			tocMD += `${"  ".repeat(element.tagName.charAt(1))}` + " - " + `[${element.textContent}](#${element.id})\n`;
		}
		tocHTML = Document.parseHTML(marked.parse(tocMD), {sanitizer});
		tocHeader.after(...tocHTML.body.childNodes);
	} catch (error) {
		console.error(error);
	}
	hljs.highlightAll(blog);
	hljs.highlightAll(index);
	for (const alert of $$(".markdown-alert")) alert.classList.add("divergent-accent");
})();
