
/* global Chart */

document.addEventListener("DOMContentLoaded", () => {

	// 初期表示年月（現在の年月）

	const today = new Date();

	let currentYear = today.getFullYear();

	let currentMonth = today.getMonth() + 1;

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

		});

	}

	// ハンバーガーメニューの開閉処理

	const menuToggle = document.getElementById("menu-toggle");

	const sideMenu = document.getElementById("side-menu");

	const menuOverlay = document.getElementById("menu-overlay");

	const menuClose = document.getElementById("menu-close");

	if (menuToggle && sideMenu && menuOverlay) {

		// メニューを開く

		menuToggle.addEventListener("click", () => {

			sideMenu.classList.add("open");

			menuOverlay.classList.add("open");

		});

		// 閉じるボタンをクリックしたら閉じる

		if (menuClose) {

			menuClose.addEventListener("click", () => {

				sideMenu.classList.remove("open");

				menuOverlay.classList.remove("open");

			});

		}

		// 背景の暗い部分をクリックしたら閉じる

		menuOverlay.addEventListener("click", () => {

			sideMenu.classList.remove("open");

			menuOverlay.classList.remove("open");

		});

	}

	// ログアウト確認

	const logoutForm = document.getElementById("logoutForm");

	if (logoutForm) {

		logoutForm.addEventListener("submit", (event) => {

			const confirmed = confirm("ログアウトしますか？");

			if (!confirmed) {

				event.preventDefault();

			}

		});

	}

});

/**
 * HTML内のリストから予定・収支データを取得
 */

function extractItemsFromDOM() {

	const data = [];

	// 予定データを取得

	document.querySelectorAll(".schedule-item").forEach(li => {

		data.push({

			date: li.dataset.date,

			title: li.querySelector("strong")?.textContent.trim() || "予定",

			type: "SCHEDULE",

			amount: 0,

			color: "#3b82f6"

		});

	});

	// 収支データを取得

	document.querySelectorAll(".finance-item").forEach(li => {

		data.push({

			date: li.dataset.date,

			title: li.querySelector("strong")?.textContent.trim() || "収支",

			type: li.dataset.type,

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

	headerTitle.textContent = `${year}年 ${month}月`;

	grid.innerHTML = "";

	// 曜日ヘッダー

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

	// 月初の曜日と月末日

	const firstDay = new Date(year, month - 1, 1).getDay();

	const lastDate = new Date(year, month, 0).getDate();

	// 月初の空白セル

	for (let i = 0; i < firstDay; i++) {

		const emptyCell = document.createElement("div");

		emptyCell.className = "calendar-cell empty";

		grid.appendChild(emptyCell);

	}

	// 日付セル

	for (let date = 1; date <= lastDate; date++) {

		const cell = document.createElement("div");

		cell.className = "calendar-cell";

		// 日付を表示

		const numSpan = document.createElement("span");

		numSpan.className = "day-num";

		numSpan.textContent = date;

		cell.appendChild(numSpan);

		// YYYY-MM-DD形式に変換

		const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;

		// 今日の日付を強調

		const today = new Date();

		if (

			year === today.getFullYear() &&

			month === today.getMonth() + 1 &&

			date === today.getDate()

		) {

			cell.classList.add("today");

		}

		// その日の予定・収支を表示

		const dayItems = items.filter(item => item.date === dateStr);

		dayItems.forEach(item => {

			const badge = document.createElement("span");

			badge.className = "calendar-badge";

			badge.dataset.type = item.type;

			badge.style.backgroundColor = item.color;

			if (item.type === "SCHEDULE") {

				badge.textContent = item.title;

			} else {

				// 「収入」「支出」の文字を消して金額だけを表示

				badge.textContent = `¥${item.amount.toLocaleString()}`;

			}

			cell.appendChild(badge);

		});

		// 日付をクリックすると予定登録画面へ移動する
		cell.addEventListener("click", () => {
			window.location.href = `/schedule/new?date=${dateStr}`;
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

	const prefix = `${year}-${String(month).padStart(2, "0")}`;

	items.forEach(item => {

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

	if (incomeEl) incomeEl.textContent = `¥${income.toLocaleString()}`;

	if (expenseEl) expenseEl.textContent = `¥${expense.toLocaleString()}`;

	if (balanceEl) balanceEl.textContent = `¥${balance.toLocaleString()}`;

	// 円グラフを更新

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

							return `${context.label}: ¥${context.raw.toLocaleString()}`;

						}

					}

				}

			}

		}

	});

}

/**
 * 表示モード切替（すべて・予定・収支）
 */

function filterItems(mode) {

	// タブのアクティブ表示を切り替え

	document.querySelectorAll(".tab-btn").forEach(btn => {

		btn.classList.remove("active");

		if (btn.dataset.filter === mode) {

			btn.classList.add("active");

		}

	});

	// 予定一覧を絞り込む

	document.querySelectorAll(".schedule-item").forEach(item => {

		item.style.display =

			mode === "ALL" || mode === "SCHEDULE" ? "" : "none";

	});

	// 収支一覧を絞り込む

	document.querySelectorAll(".finance-item").forEach(item => {

		item.style.display =

			mode === "ALL" || mode === "FINANCE" ? "" : "none";

	});

	// カレンダー内の表示も切り替える

	document.querySelectorAll(".calendar-badge").forEach(item => {

		const type = item.dataset.type;

		if (mode === "ALL") {

			item.style.display = "";

		} else if (mode === "SCHEDULE") {

			item.style.display =

				type === "SCHEDULE" ? "" : "none";

		} else if (mode === "FINANCE") {

			item.style.display =

				type === "INCOME" || type === "EXPENSE" ? "" : "none";

		}

	});

}

// HTMLのonclickから呼び出せるようにする

window.filterItems = filterItems;
