let toggleTheme,
	toggleMotion,
	toggleDyslexic;

function commitConfig() {
	const theme = toggleTheme.checked ? "light" : "dark",
		motion = toggleMotion.checked ? "true" : "false",
		config = { theme, motion };
	root.setAttribute("data-theme", theme);
	root.setAttribute("data-motion", motion);
	root.setAttribute("data-dyslexic", dyslexic);
	localStorage.setItem("config", JSON.stringify(config));
}
