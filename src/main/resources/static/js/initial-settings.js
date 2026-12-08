document.addEventListener("DOMContentLoaded", function() {
    var linkedPairs = [];

    var typeLabels = {
        SCHEDULE: "予定",
        INCOME: "収入",
        EXPENSE: "支出"
    };

    // 種類ごとのデフォルトジャンル候補
    var viewsByType = {
        SCHEDULE: ["学校", "アルバイト", "趣味"],
        INCOME: ["給料", "お小遣い", "副業"],
        EXPENSE: ["食費", "日用品", "交通費", "交際費"]
    };

    // ① DBに保存済みのカテゴリをHTMLの隠し要素から読み込む
    var savedCatElements = document.querySelectorAll("#savedCategoriesData .saved-cat-item");
    for (var k = 0; k < savedCatElements.length; k++) {
        var el = savedCatElements[k];
        var savedName = el.getAttribute("data-name");
        var savedColor = el.getAttribute("data-color");
        var savedType = el.getAttribute("data-type");

        if (savedName && savedColor && savedType) {
            linkedPairs.push({
                name: savedName,
                color: savedColor,
                type: savedType
            });
            if (!viewsByType[savedType]) {
                viewsByType[savedType] = [];
            }
            if (viewsByType[savedType].indexOf(savedName) === -1) {
                viewsByType[savedType].push(savedName);
            }
        }
    }

    // 要素取得
    var openAddViewBtn = document.getElementById("openAddViewBtn");
    var addViewBox = document.getElementById("addViewBox");
    var newViewInput = document.getElementById("newViewInput");
    var confirmAddViewBtn = document.getElementById("confirmAddViewBtn");
    var viewChipGroup = document.getElementById("viewChipGroup");
    var typeRadios = document.querySelectorAll('input[name="selectedType"]');
    var colorPickerGroup = document.getElementById("colorPickerGroup");
    var customColorInput = document.getElementById("customColorInput");
    var colorAddBtn = document.querySelector(".color-add-btn");
    var viewCounter = 1;
    var colorCounter = 1;

    // プレビュー更新関数（今選んでいる種類・ジャンル・色をリアルタイム反映）
    function updateSelectionPreview() {
        var typeEl = document.querySelector('input[name="selectedType"]:checked');
        var viewEl = document.querySelector('input[name="selectedView"]:checked');
        var colorEl = document.querySelector('input[name="selectedColor"]:checked');

        var type = typeEl ? typeEl.value : "SCHEDULE";
        var view = viewEl ? viewEl.value : "";
        var color = colorEl ? colorEl.value : "#3B82F6";

        var dot = document.getElementById("previewColorDot");
        var typeSpan = document.getElementById("previewTypeLabel");
        var nameSpan = document.getElementById("previewViewName");

        if (dot) dot.style.backgroundColor = color;
        if (typeSpan) typeSpan.textContent = typeLabels[type] || type;
        if (nameSpan) nameSpan.textContent = view;
    }

    function getSelectedType() {
        var checked = document.querySelector('input[name="selectedType"]:checked');
        return checked ? checked.value : "SCHEDULE";
    }

    // すでに登録済みのジャンルなら、その紐づいている色を自動選択する
    function syncColorWithExistingPair(type, name) {
        for (var i = 0; i < linkedPairs.length; i++) {
            if (linkedPairs[i].type === type && linkedPairs[i].name === name) {
                var targetColor = linkedPairs[i].color.toUpperCase();
                var colorRadios = document.querySelectorAll('input[name="selectedColor"]');
                for (var j = 0; j < colorRadios.length; j++) {
                    if (colorRadios[j].value.toUpperCase() === targetColor) {
                        colorRadios[j].checked = true;
                        updateSelectionPreview();
                        return;
                    }
                }
            }
        }
        updateSelectionPreview();
    }

    // ② ジャンルチップ描画
    function renderViewChips(selectValue) {
        if (!viewChipGroup || !openAddViewBtn) return;

        var currentType = getSelectedType();
        var views = viewsByType[currentType] || [];

        while (viewChipGroup.firstChild && viewChipGroup.firstChild !== openAddViewBtn) {
            viewChipGroup.removeChild(viewChipGroup.firstChild);
        }

        var selectedName = "";
        for (var i = 0; i < views.length; i++) {
            var val = views[i];
            var id = "view-item-" + currentType + "-" + (viewCounter++);

            var radio = document.createElement("input");
            radio.type = "radio";
            radio.id = id;
            radio.name = "selectedView";
            radio.value = val;
            radio.className = "chip-radio";

            if (selectValue ? val === selectValue : i === 0) {
                radio.checked = true;
                selectedName = val;
            }

            radio.addEventListener("change", function() {
                syncColorWithExistingPair(getSelectedType(), this.value);
            });

            var label = document.createElement("label");
            label.htmlFor = id;
            label.className = "chip-label";
            label.textContent = val;

            viewChipGroup.insertBefore(radio, openAddViewBtn);
            viewChipGroup.insertBefore(label, openAddViewBtn);
        }

        if (selectedName) {
            syncColorWithExistingPair(currentType, selectedName);
        }
    }

    for (var t = 0; t < typeRadios.length; t++) {
        typeRadios[t].addEventListener("change", function() {
            renderViewChips();
            if (addViewBox) addViewBox.style.display = "none";
        });
    }

    renderViewChips();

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

            var currentType = getSelectedType();
            if (!viewsByType[currentType]) {
                viewsByType[currentType] = [];
            }

            if (viewsByType[currentType].indexOf(val) === -1) {
                viewsByType[currentType].push(val);
            }

            renderViewChips(val);
            newViewInput.value = "";
            addViewBox.style.display = "none";
        });
    }

    // ③ テーマカラー選択・追加処理
    if (colorPickerGroup) {
        colorPickerGroup.addEventListener("change", function(e) {
            if (e.target && e.target.name === "selectedColor") {
                updateSelectionPreview();
            }
        });
    }

    function selectNextAvailableColor() {
        var colorRadios = document.querySelectorAll('input[name="selectedColor"]');
        if (colorRadios.length === 0) return;

        var usedColors = linkedPairs.map(function(item) {
            return item.color.toUpperCase();
        });

        for (var i = 0; i < colorRadios.length; i++) {
            if (usedColors.indexOf(colorRadios[i].value.toUpperCase()) === -1) {
                colorRadios[i].checked = true;
                updateSelectionPreview();
                return;
            }
        }
        colorRadios[linkedPairs.length % colorRadios.length].checked = true;
        updateSelectionPreview();
    }

    if (customColorInput && colorPickerGroup) {
        customColorInput.addEventListener("change", function(e) {
            var hex = e.target.value.toUpperCase();
            var id = "color-custom-" + (colorCounter++);

            var allColors = document.querySelectorAll('input[name="selectedColor"]');
            for (var i = 0; i < allColors.length; i++) {
                allColors[i].checked = false;
            }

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
            updateSelectionPreview();
        });
    }

    // ④ 登録リスト描画処理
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

    renderHistory();
    updateSelectionPreview();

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
            selectNextAvailableColor();
        });
    }

    // ⑤ 確認モーダル表示とフォーム送信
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