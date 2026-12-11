(function () {
	if (localStorage.getItem("theme") === "dark") {
		document.documentElement.classList.add("dark-mode");
	}
})();

document.addEventListener("DOMContentLoaded", () => {
	const toggle = document.getElementById("themeToggle");
	if (!toggle) return;
	toggle.checked = document.documentElement.classList.contains("dark-mode");
	toggle.addEventListener("change", () => {
		const isDark = document.documentElement.classList.toggle("dark-mode");
		localStorage.setItem("theme", isDark ? "dark" : "light");
	});
});