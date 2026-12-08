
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

	// 予定一覧を取得する
	@GetMapping
	public String showList(Model model, HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		// ログインしていない場合はログイン画面へ移動する
		if (userId == null) {
			return "redirect:/login";
		}

		// ログイン中のユーザーの予定一覧を取得する
		model.addAttribute("schedules", calendarService.findById(userId));

		return "schedule/list";
	}

	// 新規登録画面を表示する（日付パラメータがあれば初期セットする）
		@GetMapping("/new")
		public String newSchedule(
				@org.springframework.web.bind.annotation.RequestParam(required = false) java.time.LocalDate date,
				Model model,
				HttpSession session) {

			String userId = (String) session.getAttribute("userId");
			if (userId == null) {
				return "redirect:/login";
			}

			CalendarForm form = new CalendarForm();
			if (date != null) {
				form.setDate(date); // クリックした日付を自動セット！
			}

			model.addAttribute("scheduleForm", form);
			return "schedule-form";
		}

<<<<<<< HEAD
=======
		// 入力フォームを用意する
		CalendarForm form = new CalendarForm();

		// カレンダーから日付が指定された場合は開始日・終了日の初期値に設定する
		form.setDate(date);
		form.setEndDate(date);

		model.addAttribute("scheduleForm", form);

		return "schedule-form";
	}

>>>>>>> branch 'main' of https://github.com/Taiyo-ota/kadai.git
	// 予定を登録・更新する
	@PostMapping("/save")
	public String saveSchedule(
			@ModelAttribute("scheduleForm") CalendarForm form,
			HttpSession session) {

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		Calendar calendar;

		// 編集の場合は既存の予定を取得する
		if (form.getId() != null) {

			// 自分の予定だけを取得する
			calendar = calendarService.findByIdAndUserId(
					form.getId(), userId);

			// 予定が存在しない場合は一覧へ戻る
			if (calendar == null) {
				return "redirect:/schedule";
			}

		} else {

			// 新規登録の場合は予定情報を新しく作成する
			calendar = new Calendar();

			// ログイン中のユーザーIDを設定する
			calendar.setUserId(userId);
		}

		// 入力内容を予定情報に設定する
		calendar.setTitle(form.getTitle());
		calendar.setDate(form.getDate());
		calendar.setEndDate(form.getEndDate());
		calendar.setStartTime(form.getStartTime());
		calendar.setEndTime(form.getEndTime());
		calendar.setGenre(form.getGenre());
		calendar.setMemo(form.getMemo());

		// 予定を保存する
		calendarService.save(calendar);

		return "redirect:/main";
	}

	// 編集画面を表示する
	@GetMapping("/edit/{id}")
	public String editSchedule(
			@PathVariable Integer id,
			Model model,
			HttpSession session) {

		// ログイン中のユーザーIDを取得する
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
		form.setEndDate(calendar.getEndDate());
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

		// ログイン中のユーザーIDを取得する
		String userId = (String) session.getAttribute("userId");

		if (userId == null) {
			return "redirect:/login";
		}

		// 自分の予定だけを削除する
		calendarService.delete(id, userId);

		return "redirect:/main";
	}
}
