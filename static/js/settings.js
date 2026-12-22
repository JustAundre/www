
	configMenu = document.createElement('dialog');
let toggleTheme,
	toggleMotion,
	toggleDyslexic;
configMenu.setAttribute('id', 'config-menu');
configMenu.setAttribute('data-theme', 'dark');

function openConfig() {
	if (!configMenu.isConnected) {
		document.body.prepend(configMenu);
	}
	//
	// CSS fails to register changes made to the open attribute by showModal(), so I have to explicitly update it.
	configMenu.showModal();
	configMenu.setAttribute('open', '');
}

function commitConfig() {
	const theme = toggleTheme.checked ? 'light' : 'dark',
		motion = toggleMotion.checked ? 'true' : 'false',
		dyslexic = toggleDyslexic.checked ? 'true' : 'false',
		config = { theme, motion, dyslexic };

	root.setAttribute('data-theme', theme);
	root.setAttribute('data-motion', motion);
	root.setAttribute('data-dyslexic', dyslexic);
	localStorage.setItem('userConfig', JSON.stringify(config));
}

document.addEventListener('DOMContentLoaded', async () => {
	response = await fetch('/static/html/config-menu.html')
	configMenu.innerHTML = await response.text()
	document.body.prepend(configMenu);
	document.querySelector('#enter-site').addEventListener('click', () => {
		commitConfig();
	});
	toggleTheme = document.querySelector('#toggle-theme');
	toggleMotion = document.querySelector('#toggle-motion');
	toggleDyslexic = document.querySelector('#toggle-dyslexic');
	document.querySelector('[aria-label="Open Settings"]').addEventListener('click', openConfig);
});
