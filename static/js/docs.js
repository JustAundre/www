//
// Configuration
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
sanitizer.allowAttribute('data-language');
sanitizer.allowAttribute('id');
sanitizer.allowAttribute('src');
sanitizer.allowElement('img');
//
// Query validation function
async function statusChk(url) {
	let check = await fetch(url, { method: 'HEAD' });
	if (!check.ok) {
		if (check.status == 400) {
			return 'docs/status/400.md'
		} else if (check.status == 404) {
			return 'docs/status/404.md'
		}
		return `${window.location.origin}/docs/${query}`;
	}
	return url
}
//
// Define elements
const blog = document.querySelector('#blog-tab'),
	index = document.querySelector('#index-tab'),
	switchTabs = document.querySelector('[aria-label="Switch Tabs"]');





//
// Get query
var query = new URLSearchParams(window.location.search).get('q') || new URLSearchParams(window.location.search).get('query') || 'status/400.md',
	contentURL = `${window.location.origin}/docs/${query}`,
	queryParts = query.split("/"),
	indexURL = queryParts[0] === "projects" ? `${window.location.origin}/docs/indexes/${queryParts[1]}.md` : null;
//
// Add functionality for the index toggle button
switchTabs.addEventListener('click', () => {
	if (blog.hasAttribute('hidden')) {
		index.setAttribute('hidden', '');
		blog.removeAttribute('hidden');
	} else {
		blog.setAttribute('hidden', '');
		index.removeAttribute('hidden');
	}
});





//
// Rendering
(async function () {
	// Fetch & render document
	try {
		contentURL = await statusChk(contentURL);
		contentResponse = await fetch(contentURL);
		contentMD = await contentResponse.text();
		blog.setHTML(marked.parse(contentMD), {sanitizer});
	} catch (error) {
		console.error(error);
	}
	//
	// Fetch & render index
	try {
		if (indexURL && indexURL == await statusChk(indexURL)) {
			indexResponse = await fetch(indexURL);
			indexContent = await indexResponse.text();
			index.setHTML(marked.parse(indexContent), {sanitizer});
		}
	} catch (error) {
		console.error(error);
	}
	//
	// Create table of contents
	try {
		tocHeader = document.createElement('h2');
		tocHeader.textContent = 'Table of Contents';
		blog.querySelector('h1 ~ h2').before(tocHeader);
		let tocMD = '';
		for (element of blog.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
			tocMD += `${'  '.repeat(element.tagName.charAt(1))}` + ' - ' + `[${element.textContent}](#${element.id})\n`
		}
		tocHTML = Document.parseHTML(marked.parse(tocMD), {sanitizer});
		tocHeader.after(...tocHTML.body.childNodes);
	} catch (error) {
		console.error(error);
	}
	//
	// Re-add functionality of hash links
	index.querySelectorAll('[href^="#"]').forEach(link => {
		link.addEventListener('click', (e) => {
			e.preventDefault();
			const targetId = link.getAttribute('href').substring(1),
				targetElement = document.getElementById(targetId);
				if (!targetElement) return;
				switchTabs.click();
			requestAnimationFrame(() => {
				targetElement.scrollIntoView();
				history.pushState(null, '', `#${targetId}`);
			});
		});
	});
	if (window.location.hash) {
		const targetHeading = document.getElementById(window.location.hash.substring(1));
		if (targetHeading) {
			targetHeading.scrollIntoView();
		}
	}
})();
for (const alert of document.querySelectorAll('.markdown-alert')) {
	alert.classList.add('divergent-accent');
}
hljs.highlightAll();
