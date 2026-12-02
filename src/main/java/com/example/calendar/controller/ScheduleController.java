package com.example.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.calendar.entity.Calendar;
import com.example.calendar.form.CalendarForm;
import com.example.calendar.service.CalendarService;

import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/schedule")
@RequiredArgsConstructor
public class ScheduleController {

	// 予定情報を操作するService
	private final CalendarService calendarService;

	// メイン画面へ移動する
	@GetMapping
	public String showList(HttpSession session) {

		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		return "redirect:/main";
	}

	// 新規登録画面を表示する
	@GetMapping("/new")
	public String newSchedule(Model model, HttpSession session) {

		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		// 入力フォームを用意する
		model.addAttribute("scheduleForm", new CalendarForm());

		return "schedule-form";
	}

	// 予定を登録・更新する
	@PostMapping("/save")
	public String saveSchedule(
			@ModelAttribute("scheduleForm") CalendarForm form,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		Calendar calendar;

		// 編集の場合
		if (form.getId() != null) {

			calendar = calendarService.findByIdAndUserId(
					form.getId(), userId);

			if (calendar == null) {
				return "redirect:/main";
			}

		} else {

			// 新規登録の場合
			calendar = new Calendar();

			// ログイン中のユーザーIDを設定する
			calendar.setUserId(userId);
		}

		// 入力内容を予定情報に設定する
		calendar.setTitle(form.getTitle());
		calendar.setDate(form.getDate());
		calendar.setStartTime(form.getStartTime());
		calendar.setEndTime(form.getEndTime());
		calendar.setGenre(form.getGenre());
		calendar.setMemo(form.getMemo());

		// 予定をDBに保存する
		calendarService.save(calendar);

		// メイン画面に戻る
		return "redirect:/main";
	}

	// 編集画面を表示する
	@GetMapping("/edit/{id}")
	public String editSchedule(
			@PathVariable Integer id,
			Model model,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		// 自分の予定だけを取得する
		Calendar calendar = calendarService.findByIdAndUserId(id, userId);

		if (calendar == null) {
			return "redirect:/main";
		}

		// 予定情報をフォームに設定する
		CalendarForm form = new CalendarForm();

		form.setId(calendar.getId());
		form.setTitle(calendar.getTitle());
		form.setDate(calendar.getDate());
		form.setStartTime(calendar.getStartTime());
		form.setEndTime(calendar.getEndTime());
		form.setGenre(calendar.getGenre());
		form.setMemo(calendar.getMemo());

		model.addAttribute("scheduleForm", form);

		return "schedule-form";
	}

	// 予定を削除する
	@PostMapping("/delete/{id}")
	public String deleteSchedule(
			@PathVariable Integer id,
			HttpSession session) {

		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		// 自分の予定だけを削除する
		calendarService.delete(id, userId);

		// メイン画面に戻る
		return "redirect:/main";
	}
}