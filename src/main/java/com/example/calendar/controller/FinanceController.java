
package com.example.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.calendar.entity.Finance;
import com.example.calendar.form.FinanceForm;
import com.example.calendar.service.FinanceService;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/income-expense")
@RequiredArgsConstructor
public class FinanceController {

	// 収支情報を操作するService
	private final FinanceService financeService;

	// 収支登録画面を表示する
	@GetMapping("/new")
	public String newFinance(Model model, HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// 入力フォームを用意する
		model.addAttribute("incomeExpenseForm", new FinanceForm());

		// 収支登録画面を表示する
		return "income-expense-form";
	}

	// 収支の新規登録・更新処理
	@PostMapping("/save")
	public String saveFinance(
			@Valid @ModelAttribute("incomeExpenseForm") FinanceForm form,
			BindingResult bindingResult,
			HttpSession session,
			Model model) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// 入力チェックでエラーがある場合
		if (bindingResult.hasErrors()) {

			// 入力内容を保持したまま登録画面へ戻る
			return "income-expense-form";
		}

		// 収支情報を作成する
		Finance finance;

		// IDがある場合は自分の収支情報を取得する
		if (form.getId() != null) {

			finance = financeService.findByIdAndUserId(form.getId(), userId);

			// 対象の収支が存在しない場合は一覧へ戻る
			if (finance == null) {
				return "redirect:/main";
			}

		} else {

			finance = new Finance();

			finance.setUserId(userId);
		}

		// 収入・支出の区分を設定する
		finance.setType(form.getType());

		// 金額を設定する
		finance.setAmount(form.getAmount());

		// 日付を設定する
		finance.setDate(form.getDate());

		// カテゴリを設定する
		finance.setCategory(form.getCategory());

		// メモを設定する
		finance.setMemo(form.getMemo());

		// 収支情報をデータベースに保存する
		financeService.save(finance);

		// 登録完了後はメイン画面へ移動する
		return "redirect:/main";
	}

	// 収支の編集画面を表示する
	@GetMapping("/edit/{id}")
	public String editFinance(
			@PathVariable Integer id,
			Model model,
			HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// 自分の収支情報だけを取得する
		Finance finance = financeService.findByIdAndUserId(id, userId);

		if (finance == null) {
			return "redirect:/main";
		}

		// 収支情報をフォームに設定する
		FinanceForm form = new FinanceForm();

		form.setId(finance.getId());
		form.setType(finance.getType());
		form.setAmount(finance.getAmount());
		form.setDate(finance.getDate());
		form.setCategory(finance.getCategory());
		form.setMemo(finance.getMemo());

		model.addAttribute("incomeExpenseForm", form);

		// 収支登録画面を編集画面として使用する
		return "income-expense-form";
	}

	// 収支情報を削除する
	@PostMapping("/delete/{id}")
	public String deleteFinance(
			@PathVariable Integer id,
			HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// 自分の収支情報だけを削除する
		financeService.delete(id, userId);

		return "redirect:/main";
	}

}
