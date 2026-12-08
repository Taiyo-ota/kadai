/* global Chart */
document.addEventListener("DOMContentLoaded", () => {
	// 初期表示年月（現在の年月）
	const today = new Date();
	let currentYear = today.getFullYear();
	let currentMonth = today.getMonth() + 1;
	let currentFilterMode = "ALL";

	// HTMLのリストからDB登録済みデータを取得
	const items = extractItemsFromDOM();

	// 初期表示
	renderCalendar(currentYear, currentMonth, items);
	calculateSummary(currentYear, currentMonth, items);

	// 前月ボタン
	const prevButton = document.getElementById("prev-month");
	if (prevButton) {
		prevButton.addEventListener("click", () => {
			currentMonth--;
			if (currentMonth < 1) {
				currentMonth = 12;
				currentYear--;
			}
			renderCalendar(currentYear, currentMonth, items);
			calculateSummary(currentYear, currentMonth, items);
			filterItems(currentFilterMode);
		});
	}

	// 次月ボタン
	const nextButton = document.getElementById("next-month");
	if (nextButton) {
		nextButton.addEventListener("click", () => {
			currentMonth++;
			if (currentMonth > 12) {
				currentMonth = 1;
				currentYear++;
			}
			renderCalendar(currentYear, currentMonth, items);
			calculateSummary(currentYear, currentMonth, items);
			filterItems(currentFilterMode);
		});
	}

	// ハンバーガーメニューの開閉処理
	const menuToggle = document.getElementById("menu-toggle");
	const sideMenu = document.getElementById("side-menu");
	const menuOverlay = document.getElementById("menu-overlay");
	const menuClose = document.getElementById("menu-close");

	if (menuToggle && sideMenu && menuOverlay) {
		const closeMenu = () => {
			sideMenu.classList.remove("open");
			menuOverlay.classList.remove("open");
		};

		menuToggle.addEventListener("click", () => {
			sideMenu.classList.toggle("open");
			menuOverlay.classList.toggle("open");
		});

		menuOverlay.addEventListener("click", closeMenu);

		if (menuClose) {
			menuClose.addEventListener("click", closeMenu);
		}
	}

	// ログアウト確認
	const logoutForm = document.getElementById("logoutForm");
	if (logoutForm) {
		logoutForm.addEventListener("submit", (event) => {
			if (!confirm("ログアウトしますか？")) {
				event.preventDefault();
			}
		});
	}

	// 表示モード切替（すべて・予定・収支）
	function filterItems(mode) {
		currentFilterMode = mode;

		document.querySelectorAll(".tab-btn").forEach((btn) => {
			btn.classList.remove("active");
			if (btn.dataset.filter === mode) {
				btn.classList.add("active");
			}
		});

		document.querySelectorAll(".schedule-item").forEach((item) => {
			item.style.display = (mode === "ALL" || mode === "SCHEDULE") ? "" : "none";
		});

		document.querySelectorAll(".finance-item").forEach((item) => {
			item.style.display = (mode === "ALL" || mode === "FINANCE") ? "" : "none";
		});

		document.querySelectorAll(".calendar-badge").forEach((item) => {
			const type = item.dataset.type;
			if (mode === "ALL") {
				item.style.display = "";
			} else if (mode === "SCHEDULE") {
				item.style.display = (type === "SCHEDULE") ? "" : "none";
			} else if (mode === "FINANCE") {
				item.style.display = (type === "INCOME" || type === "EXPENSE") ? "" : "none";
			}
		});
	}

	window.filterItems = filterItems;
});

/**
 * HTML内のリストから予定・収支データを取得
 */
function extractItemsFromDOM() {
	const data = [];

	// 予定データを取得
	document.querySelectorAll(".schedule-item").forEach((li) => {
		const strongEl = li.querySelector("strong");
		data.push({
			date: li.dataset.date || "",
			title: strongEl ? strongEl.textContent.trim() : "予定",
			type: "SCHEDULE",
			amount: 0,
			color: li.dataset.color || "#3b82f6"
		});
	});

	// 収支データを取得
	document.querySelectorAll(".finance-item").forEach((li) => {
		const strongEl = li.querySelector("strong");
		data.push({
			date: li.dataset.date || "",
			title: strongEl ? strongEl.textContent.trim() : "収支",
			type: li.dataset.type || "EXPENSE",
			amount: Number(li.dataset.amount) || 0,
			color: li.dataset.type === "INCOME" ? "#10b981" : "#ef4444"
		});
	});

	return data;
}

/**
 * カレンダーの描画処理
 */
function renderCalendar(year, month, items) {
	const grid = document.getElementById("calendar-grid");
	const headerTitle = document.getElementById("current-month");

	if (!grid || !headerTitle) {
		return;
	}

	headerTitle.textContent = year + "年 " + month + "月";
	grid.innerHTML = "";

	const daysOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
	daysOfWeek.forEach((day, index) => {
		const div = document.createElement("div");
		div.className = "calendar-day-header";
		if (index === 0) {
			div.classList.add("sun");
		} else if (index === 6) {
			div.classList.add("sat");
		}
		div.textContent = day;
		grid.appendChild(div);
	});

	const firstDay = new Date(year, month - 1, 1).getDay();
	const lastDate = new Date(year, month, 0).getDate();

	for (let i = 0; i < firstDay; i++) {
		const emptyCell = document.createElement("div");
		emptyCell.className = "calendar-cell empty";
		grid.appendChild(emptyCell);
	}

	const today = new Date();

	for (let date = 1; date <= lastDate; date++) {
		const cell = document.createElement("div");
		cell.className = "calendar-cell";

		const numSpan = document.createElement("span");
		numSpan.className = "day-num";
		numSpan.textContent = String(date);
		cell.appendChild(numSpan);

		const dateStr = year + "-" + String(month).padStart(2, "0") + "-" + String(date).padStart(2, "0");

		if (year === today.getFullYear() && month === today.getMonth() + 1 && date === today.getDate()) {
			cell.classList.add("today");
		}

		const dayItems = items.filter((item) => item.date === dateStr);
		dayItems.forEach((item) => {
			const badge = document.createElement("span");
			badge.className = "calendar-badge";
			badge.dataset.type = item.type;
			badge.style.backgroundColor = item.color;

			if (item.type === "SCHEDULE") {
				badge.textContent = item.title;
			} else {
				badge.textContent = "¥" + item.amount.toLocaleString();
			}
			cell.appendChild(badge);
		});

		grid.appendChild(cell);
	}
}

/**
 * 選択中の年月の収入・支出・差額を計算
 */
function calculateSummary(year, month, items) {
	let income = 0;
	let expense = 0;
	const prefix = year + "-" + String(month).padStart(2, "0");

	items.forEach((item) => {
		if (!item.date || !item.date.startsWith(prefix)) {
			return;
		}
		if (item.type === "INCOME") {
			income += item.amount;
		} else if (item.type === "EXPENSE") {
			expense += item.amount;
		}
	});

	const balance = income - expense;

	const incomeEl = document.getElementById("total-income");
	const expenseEl = document.getElementById("total-expense");
	const balanceEl = document.getElementById("total-balance");

	if (incomeEl) incomeEl.textContent = "¥" + income.toLocaleString();
	if (expenseEl) expenseEl.textContent = "¥" + expense.toLocaleString();
	if (balanceEl) balanceEl.textContent = "¥" + balance.toLocaleString();

	updateChart(income, expense);
}

/**
 * 収支の円グラフを描画・更新
 */
let summaryChart = null;

function updateChart(income, expense) {
	const canvas = document.getElementById("summaryChart");
	if (!canvas || typeof Chart === "undefined") {
		return;
	}

	if (summaryChart) {
		summaryChart.destroy();
	}

	const hasData = income > 0 || expense > 0;
	const chartData = hasData ? [income, expense] : [1];
	const chartColors = hasData ? ["#10b981", "#ef4444"] : ["#e5e7eb"];
	const chartLabels = hasData ? ["収入", "支出"] : ["データなし"];

	summaryChart = new Chart(canvas, {
		type: "doughnut",
		data: {
			labels: chartLabels,
			datasets: [{
				data: chartData,
				backgroundColor: chartColors,
				borderWidth: 1
			}]
		},
		options: {
			responsive: true,
			plugins: {
				legend: {
					position: "bottom"
				},
				tooltip: {
					enabled: hasData,
					callbacks: {
						label: function(context) {
							return context.label + ": ¥" + context.raw.toLocaleString();
						}
					}
				}
			}
		}
	});
}