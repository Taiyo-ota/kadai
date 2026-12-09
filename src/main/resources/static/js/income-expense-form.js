
/**
 * 収支入力フォームの入力チェック
 */

document.addEventListener("DOMContentLoaded", () => {

	const form = document.getElementById("incomeExpenseForm");

	if (!form) return;

	const typeSelect = document.getElementById("type");
	const amountInput = document.getElementById("amount");
	const dateInput = document.getElementById("date");
	const categoryInput = document.getElementById("category");

	form.addEventListener("submit", (event) => {

		if (!typeSelect || !amountInput || !dateInput || !categoryInput) {
			console.error("入力欄のIDを確認してください。");
			return;
		}

		// 収入・支出の区分をチェック
		if (
			typeSelect.value !== "INCOME" &&
			typeSelect.value !== "EXPENSE"
		) {
			event.preventDefault();

			alert("収入または支出を選択してください。");
			return;
		}

		// 金額をチェック
		const amount = Number(amountInput.value);

		if (
			amountInput.value.trim() === "" ||
			!Number.isFinite(amount) ||
			!Number.isInteger(amount) ||
			amount <= 0
		) {
			event.preventDefault();

			alert("金額は1円以上の整数を入力してください。");
			return;
		}

		// 日付・カテゴリをチェック
		if (!dateInput.value || !categoryInput.value) {
			event.preventDefault();

			alert("日付と項目を入力してください。");
			return;
		}

	});

});document.addEventListener("DOMContentLoaded", () => {
	const typeSelect = document.getElementById("type");
	const categorySelect = document.getElementById("category");
	const colorPreview = document.getElementById("categoryColorPreview");

	if (!typeSelect || !categorySelect) return;

	// 初期描画時に全optionを退避（最初の「選択してください」以外）
	const allOptions = Array.from(categorySelect.querySelectorAll("option")).slice(1);
	const initialSelected = categorySelect.dataset.selected || categorySelect.value;

	function filterCategoryOptions(keepValue) {
		const selectedType = typeSelect.value;
		const currentVal = keepValue || categorySelect.value;

		// 一旦選択肢をリセット
		categorySelect.innerHTML = '<option value="">選択してください</option>';

		allOptions.forEach((opt) => {
			if (!selectedType || opt.dataset.type === selectedType) {
				const cloned = opt.cloneNode(true);
				if (cloned.value === currentVal) {
					cloned.selected = true;
				}
				categorySelect.appendChild(cloned);
			}
		});

		updateColorDot();
	}

	function updateColorDot() {
		if (!colorPreview) return;
		const selectedOpt = categorySelect.options[categorySelect.selectedIndex];
		const color = selectedOpt ? selectedOpt.dataset.color : "";
		colorPreview.style.backgroundColor = color || "transparent";
	}

	typeSelect.addEventListener("change", () => {
		filterCategoryOptions("");
	});

	categorySelect.addEventListener("change", updateColorDot);

	// 初期表示時の反映
	filterCategoryOptions(initialSelected);
});
