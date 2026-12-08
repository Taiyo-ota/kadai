/* global Chart */
document.addEventListener("DOMContentLoaded", () => {
	// 初期表示年月（現在の年月）
	const today = new Date();
	let currentYear = today.getFullYear();
	let currentMonth = today.getMonth() + 1;
	let currentFilterMode = "ALL";
	let selectedDateFilter = null; // 選択中の日付 (YYYY-MM-DD)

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
			applyFilters();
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
			applyFilters();
		});
	}

	// 「全件表示に戻す」ボタン
	const clearDateBtn = document.getElementById("clear-date-filter");
	if (clearDateBtn) {
		clearDateBtn.addEventListener("click", () => {
			selectedDateFilter = null;
			const titleEl = document.getElementById("selected-date-title");
			if (titleEl) {
				titleEl.textContent = "日付を選択すると、その日の予定・収支を表示します";
			}
			clearDateBtn.style.display = "none";
			document.querySelectorAll(".calendar-cell.selected").forEach((c) => c.classList.remove("selected"));
			applyFilters();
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

	// タブ切替＋日付絞り込みを一括適用する関数
	function applyFilters() {
		document.querySelectorAll(".tab-btn").forEach((btn) => {
			btn.classList.remove("active");
			if (btn.dataset.filter === currentFilterMode) {
				btn.classList.add("active");
			}
		});

		// 予定一覧の絞り込み
		document.querySelectorAll(".schedule-item").forEach((item) => {
			const matchMode = (currentFilterMode === "ALL" || currentFilterMode === "SCHEDULE");
			const matchDate = (!selectedDateFilter || item.dataset.date === selectedDateFilter);
			item.style.display = (matchMode && matchDate) ? "" : "none";
		});

		// 収支一覧の絞り込み
		document.querySelectorAll(".finance-item").forEach((item) => {
			const matchMode = (currentFilterMode === "ALL" || currentFilterMode === "FINANCE");
			const matchDate = (!selectedDateFilter || item.dataset.date === selectedDateFilter);
			item.style.display = (matchMode && matchDate) ? "" : "none";
		});

		// カレンダー内のバッジ絞り込み
		document.querySelectorAll(".calendar-badge").forEach((item) => {
			const type = item.dataset.type;
			if (currentFilterMode === "ALL") {
				item.style.display = "";
			} else if (currentFilterMode === "SCHEDULE") {
				item.style.display = (type === "SCHEDULE") ? "" : "none";
			} else if (currentFilterMode === "FINANCE") {
				item.style.display = (type === "INCOME" || type === "EXPENSE") ? "" : "none";
			}
		});
	}

	// HTMLのonclick="filterItems(...)"から呼ばれる関数
	window.filterItems = function(mode) {
		currentFilterMode = mode;
		applyFilters();
	};

	// 日付クリック時の処理を外部から呼べるように公開
	window.handleDateClick = function(year, month, date, dateStr, cellElement) {
		selectedDateFilter = dateStr;

		// 選択セルの強調表示
		document.querySelectorAll(".calendar-cell.selected").forEach((c) => c.classList.remove("selected"));
		if (cellElement) {
			cellElement.classList.add("selected");
		}

		// 下部の「選択中の日付」ヘッダーを更新
		const titleEl = document.getElementById("selected-date-title");
		if (titleEl) {
			titleEl.textContent = year + "年" + month + "月" + date + "日";
		}
		if (clearDateBtn) {
			clearDateBtn.style.display = "inline-block";
		}

		// 下部の予定・収支リストをその日だけに絞り込む
		applyFilters();

		// 「予定を追加 / 収支を追加」選択モーダルを開く
		openDateModal(year, month, date, dateStr);
	};
});

/**
 * HTML内のリストから予定・収支データを取得
 */
function extractItemsFromDOM() {
	const data = [];

	document.querySelectorAll(".schedule-item").forEach((li) => {
		const strongEl = li.querySelector("strong");
		data.push({
			date: li.dataset.date || "",
			title: strongEl ? strongEl.textContent.trim() : "予定",
			type: "SCHEDULE",
			amount: 0,
			color: "#3b82f6"
		});
	});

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
		cell.style.cursor = "pointer";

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

		// 日付セルクリック時のイベント
		cell.addEventListener("click", () => {
			if (window.handleDateClick) {
				window.handleDateClick(year, month, date, dateStr, cell);
			}
		});

		grid.appendChild(cell);
	}
}

/**
 * 日付クリック時に「予定 or 収支」選択モーダルを開く
 */
function openDateModal(year, month, date, dateStr) {
	const modal = document.getElementById("dateActionModal");
	const dateLabel = document.getElementById("modalSelectedDate");
	const scheduleBtn = document.getElementById("modalAddScheduleBtn");
	const financeBtn = document.getElementById("modalAddFinanceBtn");
	const closeBtn = document.getElementById("closeDateModalBtn");

	if (!modal) return;

	dateLabel.textContent = year + "年" + month + "月" + date + "日";
	scheduleBtn.href = "/schedule/new?date=" + dateStr;
	financeBtn.href = "/income-expense/new?date=" + dateStr;

	modal.style.display = "flex";

	closeBtn.onclick = () => {
		modal.style.display = "none";
	};
	modal.onclick = (e) => {
		if (e.target === modal) {
			modal.style.display = "none";
		}
	};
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