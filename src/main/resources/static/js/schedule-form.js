
/**
 * 予定入力フォームの入力チェック
 */

document.addEventListener("DOMContentLoaded", () => {

	const form = document.getElementById("scheduleForm");

	if (!form) {
		console.log("予定入力フォームが見つかりません。");
		return;
	}

	form.addEventListener("submit", (event) => {

		const title = document.getElementById("title");
		const date = document.getElementById("date");
		const startTime = document.getElementById("startTime");
		const endTime = document.getElementById("endTime");

		if (!title || !date || !startTime || !endTime) {
			console.error("入力欄のIDを確認してください。");
			return;
		}

		// 予定名・日付の入力チェック
		if (
			title.value.trim() === "" ||
			date.value === ""
		) {
			event.preventDefault();

			alert("予定名と日付を入力してください。");
			return;
		}

		// 開始時刻・終了時刻の入力チェック
		if (
			startTime.value !== "" &&
			endTime.value === ""
		) {
			event.preventDefault();

			alert("開始時刻を入力した場合は、終了時刻も入力してください。");
			return;
		}

		if (
			startTime.value === "" &&
			endTime.value !== ""
		) {
			event.preventDefault();

			alert("終了時刻を入力した場合は、開始時刻も入力してください。");
			return;
		}

		// 時刻の前後関係をチェック
		if (
			startTime.value !== "" &&
			endTime.value !== "" &&
			endTime.value <= startTime.value
		) {
			event.preventDefault();

			alert("終了時刻は開始時刻より後に設定してください。");
			return;
		}

	});

});
