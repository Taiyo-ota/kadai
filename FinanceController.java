
package com.example.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.calendar.entity.Finance;
import com.example.calendar.form.FinanceForm;
import com.example.calendar.service.FinanceService;

import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/income-expense")
@RequiredArgsConstructor
public class FinanceController {

	// 収支情報を操作するService
	private final FinanceService financeService;

	// 収支一覧を取得する
	@GetMapping
	public String showList(Model model, HttpSession session) {

		// ログイン中のユーザーIDを取得する
		Long userId = (Long) session.getAttribute("userId");

		// 収支一覧を取得する
		model.addAttribute("finances", financeService.findByUserId(userId));

		return "income-expense/list";
	}

	// 新規登録画面を表示する
	@GetMapping("/new")
	public String newFinance(Model model) {
		model.addAttribute("financeForm", new FinanceForm());
		return "income-expense/new";
	}

	// 編集画面を表示する
	@GetMapping("/edit/{id}")
	public String editFinance(@PathVariable Long id, Model model) {

		Finance finance = financeService.findById(id);

		model.addAttribute("finance", finance);

		return "income-expense/edit";
	}

	// 新規登録・更新処理
	@PostMapping("/save")
	public String saveFinance(
			@ModelAttribute FinanceForm form,
			HttpSession session) {

		// ログイン中のユーザーIDを取得する
		Long userId = (Long) session.getAttribute("userId");

		// 収支情報を作成する
		Finance finance = new Finance();

		if (form.getId() != null) {
			finance.setId(form.getId());
		}

		finance.setType(form.getType());
		finance.setAmount(form.getAmount());
		finance.setFinanceDate(form.getDate());
		finance.setMemo(form.getMemo());

		// ユーザー情報・カテゴリー設定は後で追加

		financeService.save(finance);

		return "redirect:/income-expense";
	}

	// 削除処理
	@PostMapping("/delete/{id}")
	public String deleteFinance(@PathVariable Long id) {
		financeService.delete(id);
		return "redirect:/income-expense";
	}
}
