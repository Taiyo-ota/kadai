(function () {
	if (localStorage.getItem("theme") === "dark") {
		document.documentElement.classList.add("dark-mode");
	}
})();

function updateChartTheme() {
	if (typeof Chart === "undefined") return;

	const isDark = document.documentElement.classList.contains("dark-mode");
	const textColor = isDark ? "#f4f4f5" : "#334155";

	// ページ内のすべてのcanvas要素から安全にChartインスタンスを取得
	document.querySelectorAll("canvas").forEach((canvas) => {
		const chart = typeof Chart.getChart === "function" ? Chart.getChart(canvas) : null;
		if (!chart) return;

		if (chart.options && chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
			chart.options.plugins.legend.labels.color = textColor;
		}
		chart.update();
	});
}

document.addEventListener("DOMContentLoaded", () => {
	const toggle = document.getElementById("themeToggle");
	if (!toggle) return;

	toggle.checked = document.documentElement.classList.contains("dark-mode");

	// 他のJS（main.jsなど）でグラフが描画された直後に反映させる
	setTimeout(updateChartTheme, 0);

	toggle.addEventListener("change", () => {
		const isDark = document.documentElement.classList.toggle("dark-mode");
		localStorage.setItem("theme", isDark ? "dark" : "light");
		updateChartTheme();
	});
});