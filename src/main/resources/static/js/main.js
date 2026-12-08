
/* global Chart */

// 選択中の日付
let selectedDate = null;

// 現在の表示モード
let currentFilter = "ALL";

document.addEventListener("DOMContentLoaded", () => {

	// 初期表示年月（現在の年月）
	const today = new Date();

	let currentYear = today.getFullYear();
	let currentMonth = today.getMonth() + 1;
<<<<<<< HEAD
	let currentFilterMode = "ALL";
	let selectedDateFilter = null; // 選択中の日付 (YYYY-MM-DD)
=======
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git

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
<<<<<<< HEAD
			applyFilters();
=======
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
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
<<<<<<< HEAD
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
=======
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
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

<<<<<<< HEAD
	// タブ切替＋日付絞り込みを一括適用する関数
	function applyFilters() {
		document.querySelectorAll(".tab-btn").forEach((btn) => {
			btn.classList.remove("active");
			if (btn.dataset.filter === currentFilterMode) {
				btn.classList.add("active");
=======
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

	// 日付選択を解除して全件表示
	const clearDateButton =
		document.getElementById("clear-date-filter");

	if (clearDateButton) {
		clearDateButton.addEventListener("click", () => {

			selectedDate = null;

			// 選択日付の表示を戻す
			const selectedDateTitle =
				document.getElementById("selected-date-title");

			if (selectedDateTitle) {
				selectedDateTitle.textContent =
					"日付を選択すると、その日の予定・収支を表示します";
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
			}

<<<<<<< HEAD
		// 予定一覧の絞り込み
		document.querySelectorAll(".schedule-item").forEach((item) => {
			const matchMode = (currentFilterMode === "ALL" || currentFilterMode === "SCHEDULE");
			const matchDate = (!selectedDateFilter || item.dataset.date === selectedDateFilter);
			item.style.display = (matchMode && matchDate) ? "" : "none";
		});
=======
			// 予定追加リンクを隠す
			const addScheduleLink =
				document.getElementById("add-schedule-for-date");
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git

<<<<<<< HEAD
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
=======
			if (addScheduleLink) {
				addScheduleLink.style.display = "none";
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
			}

			// 全件表示ボタンを隠す
			clearDateButton.style.display = "none";

			// カレンダーの日付選択を解除
			document.querySelectorAll(".calendar-cell").forEach(item => {
				item.classList.remove("selected");
			});

			// 一覧を更新
			applyItemFilters();
		});
	}

<<<<<<< HEAD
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
=======
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
});

/**
 * HTML内のリストから予定・収支データを取得
 *
 */
function extractItemsFromDOM() {

	const data = [];

<<<<<<< HEAD
	document.querySelectorAll(".schedule-item").forEach((li) => {
		const strongEl = li.querySelector("strong");
=======
	// 予定データを取得
	document.querySelectorAll(".schedule-item").forEach(li => {

>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
		data.push({

			date: li.dataset.date,

			// 終了日がない場合は開始日と同じ日にする
			endDate: li.dataset.endDate || li.dataset.date,

			title: li.querySelector("strong")?.textContent.trim() || "予定",

			type: "SCHEDULE",

			amount: 0,
<<<<<<< HEAD
			color: "#3b82f6"
=======

			color: "#3b82f6"

>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
		});

	});

<<<<<<< HEAD
	document.querySelectorAll(".finance-item").forEach((li) => {
		const strongEl = li.querySelector("strong");
=======
	// 収支データを取得
	document.querySelectorAll(".finance-item").forEach(li => {

>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
		data.push({

			date: li.dataset.date,

			endDate: li.dataset.date,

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
 *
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
		cell.style.cursor = "pointer";

		// 日付を表示
		const numSpan = document.createElement("span");

		numSpan.className = "day-num";

		numSpan.textContent = date;

		cell.appendChild(numSpan);

		// YYYY-MM-DD形式に変換
		const dateStr =
			`${year}-${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;

		// 今日の日付を強調
		const today = new Date();

		if (
			year === today.getFullYear() &&
			month === today.getMonth() + 1 &&
			date === today.getDate()
		) {
			cell.classList.add("today");
		}

		// 選択中の日付を強調
		if (selectedDate === dateStr) {
			cell.classList.add("selected");
		}

		// その日の予定・収支を表示
		const dayItems = items.filter(item => {

			// 予定の場合は開始日から終了日まで表示
			if (item.type === "SCHEDULE") {
				return item.date <= dateStr && dateStr <= item.endDate;
			}

			// 収支は登録された日だけ表示
			return item.date === dateStr;
		});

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

<<<<<<< HEAD
		// 日付セルクリック時のイベント
		cell.addEventListener("click", () => {
			if (window.handleDateClick) {
				window.handleDateClick(year, month, date, dateStr, cell);
			}
=======
		// 日付をクリックすると、その日の予定・収支を表示する
		cell.addEventListener("click", () => {

			// 選択した日付を保存
			selectedDate = dateStr;

			// 選択した日付を表示
			const selectedDateTitle =
				document.getElementById("selected-date-title");

			if (selectedDateTitle) {
				selectedDateTitle.textContent =
					`${year}年${month}月${date}日の予定・収支`;
			}

			// 予定追加リンクに日付を設定
			const addScheduleLink =
				document.getElementById("add-schedule-for-date");

			if (addScheduleLink) {

				addScheduleLink.href =
					`/schedule/new?date=${dateStr}`;

				addScheduleLink.style.display = "";
			}

			// 全件表示ボタンを表示
			const clearButton =
				document.getElementById("clear-date-filter");

			if (clearButton) {
				clearButton.style.display = "";
			}

			// カレンダーの日付選択を切り替える
			document.querySelectorAll(".calendar-cell").forEach(item => {
				item.classList.remove("selected");
			});

			cell.classList.add("selected");

			// 一覧を更新
			applyItemFilters();
>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
		});

		grid.appendChild(cell);
	}

	// カレンダー内の表示も現在のタブに合わせる
	applyCalendarBadgeFilter();
}

/**
 * 選択中の日付と表示モードに合わせて一覧を絞り込む
 *
 */
function applyItemFilters() {

	// 予定一覧を絞り込む
	document.querySelectorAll(".schedule-item").forEach(item => {

		const startDate = item.dataset.date;
		const endDate = item.dataset.endDate || startDate;

		// 選択日が予定の期間内にあるか確認
		const matchesDate =
			selectedDate === null ||
			(startDate <= selectedDate && selectedDate <= endDate);

		const matchesType =
			currentFilter === "ALL" ||
			currentFilter === "SCHEDULE";

		item.style.display =
			matchesDate && matchesType ? "" : "none";

	});

	// 収支一覧を絞り込む
	document.querySelectorAll(".finance-item").forEach(item => {

		const matchesDate =
			selectedDate === null ||
			item.dataset.date === selectedDate;

		const matchesType =
			currentFilter === "ALL" ||
			currentFilter === "FINANCE";

		item.style.display =
			matchesDate && matchesType ? "" : "none";

	});

}

/**
 * カレンダー内の表示をタブに合わせて切り替える
 *
 */
function applyCalendarBadgeFilter() {

	document.querySelectorAll(".calendar-badge").forEach(item => {

		const type = item.dataset.type;

		if (currentFilter === "ALL") {

			item.style.display = "";

		} else if (currentFilter === "SCHEDULE") {

			item.style.display =
				type === "SCHEDULE" ? "" : "none";

		} else if (currentFilter === "FINANCE") {

			item.style.display =
				type === "INCOME" || type === "EXPENSE" ? "" : "none";

		}

	});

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
 *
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
 *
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
 *
 */
function filterItems(mode) {

	// 現在の表示モードを保存
	currentFilter = mode;

	// タブのアクティブ表示を切り替え
	document.querySelectorAll(".tab-btn").forEach(btn => {

		btn.classList.remove("active");

		if (btn.dataset.filter === mode) {
			btn.classList.add("active");
		}

	});

	// 予定・収支一覧を絞り込む
	applyItemFilters();

	// カレンダー内の表示も切り替える
	applyCalendarBadgeFilter();

}

// HTMLのonclickから呼び出せるようにする
window.filterItems = filterItems;
