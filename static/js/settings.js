let toggleTheme,
	toggleMotion,
	toggleDyslexic;

function commitConfig() {
	const theme = toggleTheme.checked ? "light" : "dark",
		motion = toggleMotion.checked ? "true" : "false",
		config = { theme, motion };
	root.setAttribute("data-theme", theme);
	root.setAttribute("data-motion", motion);
	localStorage.setItem("config", JSON.stringify(config));
}
