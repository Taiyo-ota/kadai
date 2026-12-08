package com.example.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

// ※ InitialSettingsForm の実際のパッケージ名に合わせて調整してください
import com.example.calendar.form.InitialSettingsForm;
import com.example.calendar.service.CalendarService;
import com.example.calendar.service.FinanceService;

import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class CalendarController {

	// 予定情報を操作するService
	private final CalendarService calendarService;

	// 収支情報を操作するService
	private final FinanceService financeService;

	// メイン画面を表示する
	@GetMapping("/main")
	public String showMain(Model model, HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// ログイン中のユーザーの予定一覧を取得する
		model.addAttribute("schedules",
				calendarService.findById(userId));

		// ログイン中のユーザーの収支一覧を取得する
		model.addAttribute("finances",
				financeService.findByUserId(userId));

		// メイン画面を表示する
		return "main";
	}

	// 設定画面（ジャンル・色の設定）を表示する
	@GetMapping("/settings")
	public String showSettings(Model model, HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// initial-settings.html で ${initialSettingsForm} を使っているため、空のフォームを渡す
		model.addAttribute("initialSettingsForm", new InitialSettingsForm());
		return "initial-settings";
	}
}