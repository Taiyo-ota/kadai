document.addEventListener("DOMContentLoaded", function() {
    var linkedPairs = [];

    var typeLabels = {
        SCHEDULE: "予定",
        INCOME: "収入",
        EXPENSE: "支出"
    };

    // ① ビュー・ジャンル追加処理
    var openAddViewBtn = document.getElementById("openAddViewBtn");
    var addViewBox = document.getElementById("addViewBox");
    var newViewInput = document.getElementById("newViewInput");
    var confirmAddViewBtn = document.getElementById("confirmAddViewBtn");
    var viewChipGroup = document.getElementById("viewChipGroup");
    var viewCounter = 1;

    if (openAddViewBtn && addViewBox) {
        openAddViewBtn.addEventListener("click", function() {
            addViewBox.style.display = addViewBox.style.display === "none" ? "flex" : "none";
            if (addViewBox.style.display === "flex" && newViewInput) {
                newViewInput.focus();
            }
        });
    }

    if (confirmAddViewBtn && newViewInput && viewChipGroup) {
        confirmAddViewBtn.addEventListener("click", function() {
            var val = newViewInput.value.trim();
            if (!val) return;

            var id = "view-custom-" + (viewCounter++);
            var radio = document.createElement("input");
            radio.type = "radio";
            radio.id = id;
            radio.name = "selectedView";
            radio.value = val;
            radio.className = "chip-radio";
            radio.checked = true;

            var label = document.createElement("label");
            label.htmlFor = id;
            label.className = "chip-label";
            label.textContent = val;

            viewChipGroup.insertBefore(radio, openAddViewBtn);
            viewChipGroup.insertBefore(label, openAddViewBtn);

            newViewInput.value = "";
            addViewBox.style.display = "none";
        });
    }

    // ② テーマカラー追加処理
    var customColorInput = document.getElementById("customColorInput");
    var colorPickerGroup = document.getElementById("colorPickerGroup");
    var colorAddBtn = document.querySelector(".color-add-btn");
    var colorCounter = 1;

    if (customColorInput && colorPickerGroup) {
        customColorInput.addEventListener("change", function(e) {
            var hex = e.target.value.toUpperCase();
            var id = "color-custom-" + (colorCounter++);

            var radio = document.createElement("input");
            radio.type = "radio";
            radio.id = id;
            radio.name = "selectedColor";
            radio.value = hex;
            radio.className = "color-radio";
            radio.checked = true;

            var label = document.createElement("label");
            label.htmlFor = id;
            label.className = "color-circle";
            label.style.backgroundColor = hex;

            colorPickerGroup.insertBefore(radio, colorAddBtn);
            colorPickerGroup.insertBefore(label, colorAddBtn);
        });
    }

    // ③ InitialSettingsForm.categories[index] にバインドする履歴描画処理
    var linkPairBtn = document.getElementById("linkPairBtn");
    var linkedHistoryList = document.getElementById("linkedHistoryList");
    var historyCount = document.getElementById("historyCount");

    function renderHistory() {
        if (!linkedHistoryList || !historyCount) return;

        linkedHistoryList.innerHTML = "";
        historyCount.textContent = linkedPairs.length + "件";

        if (linkedPairs.length === 0) {
            linkedHistoryList.innerHTML = '<p class="history-empty">未登録</p>';
            return;
        }

        for (var i = 0; i < linkedPairs.length; i++) {
            var item = linkedPairs[i];
            var row = document.createElement("div");
            row.className = "history-item";
            row.innerHTML =
                '<div class="history-info">' +
                    '<span class="preview-dot" style="background-color: ' + item.color + ';"></span>' +
                    '<span class="history-badge">' + (typeLabels[item.type] || item.type) + '</span>' +
                    '<span class="history-name">' + item.name + '</span>' +
                '</div>' +
                '<button type="button" class="history-remove" data-index="' + i + '" title="削除">×</button>' +
                '<input type="hidden" name="categories[' + i + '].name" value="' + item.name + '">' +
                '<input type="hidden" name="categories[' + i + '].color" value="' + item.color + '">' +
                '<input type="hidden" name="categories[' + i + '].type" value="' + item.type + '">';
            linkedHistoryList.appendChild(row);
        }

        var removeBtns = document.querySelectorAll(".history-remove");
        for (var j = 0; j < removeBtns.length; j++) {
            removeBtns[j].addEventListener("click", function(e) {
                var idx = Number(e.target.getAttribute("data-index"));
                linkedPairs.splice(idx, 1);
                renderHistory();
            });
        }
    }

    if (linkPairBtn) {
        linkPairBtn.addEventListener("click", function() {
            var viewEl = document.querySelector('input[name="selectedView"]:checked');
            var colorEl = document.querySelector('input[name="selectedColor"]:checked');
            var typeEl = document.querySelector('input[name="selectedType"]:checked');

            var name = viewEl ? viewEl.value : null;
            var color = colorEl ? colorEl.value : null;
            var type = typeEl ? typeEl.value : "SCHEDULE";

            if (!name || !color) return;

            var existingIndex = -1;
            for (var i = 0; i < linkedPairs.length; i++) {
                if (linkedPairs[i].name === name && linkedPairs[i].type === type) {
                    existingIndex = i;
                    break;
                }
            }

            if (existingIndex >= 0) {
                linkedPairs[existingIndex].color = color;
            } else {
                linkedPairs.push({ name: name, color: color, type: type });
            }
            renderHistory();
        });
    }

    // ④ 確認モーダル表示とフォーム送信
    var settingsForm = document.getElementById("settingsForm");
    var openConfirmBtn = document.getElementById("openConfirmBtn");
    var confirmModal = document.getElementById("confirmModal");
    var closeModalBtn = document.getElementById("closeModalBtn");
    var finalSubmitBtn = document.getElementById("finalSubmitBtn");
    var modalConfirmList = document.getElementById("modalConfirmList");

    if (openConfirmBtn && settingsForm) {
        openConfirmBtn.addEventListener("click", function() {
            if (!settingsForm.reportValidity()) return;

            if (linkedPairs.length === 0) {
                var viewEl = document.querySelector('input[name="selectedView"]:checked');
                var colorEl = document.querySelector('input[name="selectedColor"]:checked');
                var typeEl = document.querySelector('input[name="selectedType"]:checked');

                var name = viewEl ? viewEl.value : "学校";
                var color = colorEl ? colorEl.value : "#3B82F6";
                var type = typeEl ? typeEl.value : "SCHEDULE";

                linkedPairs.push({ name: name, color: color, type: type });
                renderHistory();
            }

            if (modalConfirmList) {
                var html = "";
                for (var i = 0; i < linkedPairs.length; i++) {
                    var item = linkedPairs[i];
                    html +=
                        '<div class="confirm-item">' +
                            '<span class="confirm-key">' + (typeLabels[item.type] || item.type) + '：' + item.name + '</span>' +
                            '<span class="confirm-val">' +
                                '<span class="preview-dot" style="background-color: ' + item.color + ';"></span>' +
                            '</span>' +
                        '</div>';
                }
                modalConfirmList.innerHTML = html;
            }

            if (confirmModal) {
                confirmModal.style.display = "flex";
            }
        });
    }

    if (closeModalBtn && confirmModal) {
        closeModalBtn.addEventListener("click", function() {
            confirmModal.style.display = "none";
        });
    }

    if (finalSubmitBtn && settingsForm) {
        finalSubmitBtn.addEventListener("click", function() {
            settingsForm.submit();
        });
    }
});