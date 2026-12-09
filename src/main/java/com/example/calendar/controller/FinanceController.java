package com.example.calendar.controller;

import java.time.LocalDate;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.calendar.entity.Finance;
import com.example.calendar.form.FinanceForm;
import com.example.calendar.service.CategoryService;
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

	// カテゴリー情報を操作するService
	private final CategoryService categoryService;

	// 収支登録画面を表示する
	@GetMapping("/new")
	public String newFinance(
			@RequestParam(name = "date", required = false) String date,
			Model model,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");
		if (userId == null) {
			return "redirect:/login";
		}

		FinanceForm form = new FinanceForm();
		if (date != null && !date.isEmpty()) {
			form.setDate(LocalDate.parse(date));
		}

		model.addAttribute("incomeExpenseForm", form);
		model.addAttribute("categories", categoryService.findByUserId(userId));

		return "income-expense-form";
	}

	// 収支の新規登録・更新処理
	@PostMapping("/save")
	public String saveFinance(
			@Valid @ModelAttribute("incomeExpenseForm") FinanceForm form,
			BindingResult bindingResult,
			HttpSession session,
			Model model) {

		String userId = (String) session.getAttribute("userId");
		if (userId == null) {
			return "redirect:/login";
		}

		if (bindingResult.hasErrors()) {
			model.addAttribute("categories", categoryService.findByUserId(userId));
			return "income-expense-form";
		}

		Finance finance;

		if (form.getId() != null) {
			finance = financeService.findByIdAndUserId(form.getId(), userId);
			if (finance == null) {
				return "redirect:/main";
			}
		} else {
			finance = new Finance();
			finance.setUserId(userId);
		}

		finance.setType(form.getType());
		finance.setAmount(form.getAmount());
		finance.setDate(form.getDate());
		finance.setCategory(form.getCategory());
		finance.setMemo(form.getMemo());

		financeService.save(finance);

		return "redirect:/main";
	}

	// 収支の編集画面を表示する
	@GetMapping("/edit/{id}")
	public String editFinance(
			@PathVariable Integer id,
			Model model,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");
		if (userId == null) {
			return "redirect:/login";
		}

		Finance finance = financeService.findByIdAndUserId(id, userId);
		if (finance == null) {
			return "redirect:/main";
		}

		FinanceForm form = new FinanceForm();
		form.setId(finance.getId());
		form.setType(finance.getType());
		form.setAmount(finance.getAmount());
		form.setDate(finance.getDate());
		form.setCategory(finance.getCategory());
		form.setMemo(finance.getMemo());

		model.addAttribute("incomeExpenseForm", form);
		model.addAttribute("categories", categoryService.findByUserId(userId));

		return "income-expense-form";
	}

	// 収支情報を削除する
	@PostMapping("/delete/{id}")
	public String deleteFinance(
			@PathVariable Integer id,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");
		if (userId == null) {
			return "redirect:/login";
		}

		financeService.delete(id, userId);

		return "redirect:/main";
	}
}