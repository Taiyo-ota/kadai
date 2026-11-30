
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

});
