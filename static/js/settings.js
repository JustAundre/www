//
// Variables & Functions
//
const nav = $("#start"),
	panel = $("#end");
//
// Capitalizes first letter and substitutes all hyphens with spaces
const toLabel = (name) => name.charAt(0).toUpperCase() + name.slice(1).replaceAll("-", " ");
//
// One builder per "type" in settings.json
const controls = {
	dropdown({options}, value) {
		const select = document.createElement("select");
		select.append(...options.map((option) => new Option(option)));
		select.value = value ?? options[0];
		//
		// An unrecognized saved value falls back to the first option
		if (select.selectedIndex < 0) select.selectedIndex = 0;
		return select;
	},
	slider({bounds: {min, max, steps}}, value) {
		const input = document.createElement("input");
		input.type = "range";
		//
		// Set the range before the value, or the value gets clamped to 0-100
		Object.assign(input, {min, max, step: (max - min) / steps});
		input.value = value ?? (min + max) / 2;
		return input;
	},
};
//
//
function buildSetting(setting) {
	const {name, iconId, type, description} = setting;
	if (!controls[type]) {
		console.warn(`Unknown setting type "${type}" for "${name}".`);
		return "";
	}
	const row = document.createElement("div"),
		label = document.createElement("label"),
		hint = document.createElement("p"),
		icon = document.createElement("i"),
		control = controls[type](setting, config[name]);
	row.className = "setting";
	control.id = label.htmlFor = name;
	label.textContent = " " + toLabel(name);
	icon.setAttribute("data-lucide", iconId || "settings");
	label.prepend(icon);
	hint.id = `${name}-hint`;
	hint.className = "subtext";
	hint.textContent = description;
	control.setAttribute("aria-describedby", hint.id);
	control.addEventListener("input", () => {
		config[name] = type === "slider" ? control.valueAsNumber : control.value;
		commitConfig();
	});
	row.append(label, hint, control);
	lucide.createIcons({root: label});
	return row;
}
//
//
function buildCategory([category, settings]) {
	const link = document.createElement("a"),
		section = document.createElement("section"),
		heading = document.createElement("h2");
	link.href = `#${category}`;
	link.textContent = heading.textContent = toLabel(category);
	section.id = category;
	section.append(heading, ...settings.map(buildSetting));
	nav.append(link);
	panel.append(section);
}

//
// Main
//
(async function () {
	try {
		const response = await fetch("/data/settings.json");
		if (!response.ok) throw Error(`HTTP ${response.status} while fetching: /data/settings.json`);
		Object.entries(await response.json()).forEach(buildCategory);
	} catch (error) {
		console.error(error);
		panel.textContent = "Preferences couldn't be loaded. Try reloading the page.";
	}
})();
