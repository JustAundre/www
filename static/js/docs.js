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
//
lucide.createIcons();
//
// Locate key elements
const blog = document.querySelector('#blog-tab'),
	index = document.querySelector('#index-tab'),
	switchTabs = document.querySelector('[aria-label="Switch Tabs"]');





//
// Functions
//
// URL validation function
async function statusChk(url) {
	const check = await fetch(url, { method: 'HEAD' });
	if (!check.ok) {
		url = `${window.location.origin}/docs/`;
		if (check.status == 400) {
			url += `status/400.md`;
		} else if (check.status == 404) {
			url += `docs/status/404.md`;
		}
	}
	return {
		'url': url,
		'ok': check.ok
	};
}
//
// Force the browser to rerender an element
function rerender(element) {
	if (element.hasAttribute('hidden')) {
		element.removeAttribute('hidden');
	} else {
		element.setAttribute('hidden', '');
	}
	void element.offsetHeight;
	if (element.hasAttribute('hidden')) {
		element.removeAttribute('hidden');
	} else {
		element.setAttribute('hidden', '');
	}
}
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
//
const query = new URLSearchParams(window.location.search).get('q') || 'status/400.md',
	querySplit = query.split('/');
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
		const indexURL = querySplit[0] === 'projects' ? `${window.location.origin}/docs/indexes/${querySplit[1]}.md` : null;
		if (indexURL && (await statusChk(indexURL)).ok) {
			indexResponse = await fetch(indexURL);
			indexContent = await indexResponse.text();
			index.setHTML(marked.parse(indexContent), {sanitizer});
			switchTabs.removeAttribute('disabled');
		}
	} catch (error) {
		console.error(error);
	}
	//
	// Create table of contents
	try {
		tocHeader = document.createElement('h2');
		tocHeader.textContent = 'Table of Contents';
		if (blog.querySelector('h1 ~ h2')) {
			blog.querySelector('h1 ~ h2').before(tocHeader);
		} else if (blog.querySelector(':last-child')) {
			blog.querySelector('& > :last-child').after(tocHeader);
		} else {
			throw new Error('Cannot create a table of contents with no elements!');
		}
		let tocMD = '';
		for (element of blog.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
			tocMD += `${'  '.repeat(element.tagName.charAt(1))}` + ' - ' + `[${element.textContent}](#${element.id})\n`;
		}
		tocHTML = Document.parseHTML(marked.parse(tocMD), {sanitizer});
		tocHeader.after(...tocHTML.body.childNodes);
	} catch (error) {
		console.error(error);
	}
	hljs.highlightAll(blog);
	hljs.highlightAll(index);
	for (const alert of document.querySelectorAll('.markdown-alert')) {
		alert.classList.add('divergent-accent');
	}
})();
