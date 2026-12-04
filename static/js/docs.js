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
	indexToggleButton = document.querySelector('[aria-label="Toggle Index"]');
//
// Get query
var query = new URLSearchParams(window.location.search).get('q') || new URLSearchParams(window.location.search).get('query') || 'status/400.md',
	url = `${window.location.origin}/docs/${query}`,
	queryParts = query.split("/"),
	indexUrl = queryParts[0] === "projects" ? `${window.location.origin}/docs/indexes/${queryParts[1]}.md` : null;

indexToggleButton.addEventListener('click', () => {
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
(async function() {
	try {
		let response,
			content;
		url = await statusChk(url);
		response = await fetch(url);
		content = await response.text();
		blog.setHTML(marked.parse(content), {sanitizer});
		hljs.highlightAll();
		if (indexUrl && indexUrl == await statusChk(indexUrl)) {
			response = await fetch(indexUrl);
			content = await response.text();
		} else {
			content='# Table of Contents\n\n'
			for (element of blog.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
				content+=`${'  '.repeat(element.tagName.charAt(1))} - [${element.textContent}](#${element.id})\n`
			}
		}
		index.setHTML(marked.parse(content), {sanitizer});
		index.querySelectorAll('[href^="#"]').forEach(link => {
			link.addEventListener('click', (e) => {
				e.preventDefault();
				const targetId = link.getAttribute('href').substring(1);
				const targetElement = document.getElementById(targetId);
					if (!targetElement) return;
					indexToggleButton.click();
				requestAnimationFrame(() => {
					targetElement.scrollIntoView();
					history.pushState(null, '', `#${targetId}`)
				});
			});
		});
		if (window.location.hash) {
			const targetHeading = document.getElementById(window.location.hash.substring(1));
			if (targetHeading) {
				targetHeading.scrollIntoView();
			}
		}
	} catch (error) {
		console.error(error);
	}
	for (const alert of document.querySelectorAll('.markdown-alert')) {
		alert.classList.add('divergent-accent');
	}
})();
