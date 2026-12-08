package com.example.calendar.controller;

import java.util.Objects;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import com.example.calendar.entity.User;
import com.example.calendar.form.InitialSettingsForm;
import com.example.calendar.form.SignupForm;
import com.example.calendar.service.CategoryService;
import com.example.calendar.service.UserService;

import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class RegisterController {

	// ユーザー情報を操作するService
	private final UserService userService;

	// カテゴリー情報を操作するService
	private final CategoryService categoryService;

	// 新規登録画面を表示する
	@GetMapping("/signup")
	public String signup(Model model) {
		model.addAttribute("signupForm", new SignupForm());
		return "signup";
	}

	// 新規登録処理
	@PostMapping("/signup")
	public String register(
			@Validated @ModelAttribute("signupForm") SignupForm form,
			BindingResult result,
			Model model,
			HttpSession session) {

		// 入力チェック
		if (result.hasErrors()) {
			return "signup";
		}

		// パスワードと確認用パスワードが一致するか確認
		if (!Objects.equals(form.getPassword(), form.getPasswordConfirm())) {
			result.rejectValue(
					"passwordConfirm",
					"passwordMismatch",
					"パスワードが一致しません");
			return "signup";
		}

		// ユーザー登録
		User user = userService.register(form).orElse(null);

		// メールアドレスがすでに登録されている場合
		if (user == null) {
			model.addAttribute("emailError", "このメールアドレスはすでに登録されています");
			return "signup";
		}

		// 登録したユーザーIDをセッションに保存する
		session.setAttribute("initialSettingsUserId", user.getId());

		// 登録したユーザーのメールアドレスをセッションに保存する
		session.setAttribute("initialSettingsEmail", user.getEmail());

		// 登録後は初期設定画面へ移動
		return "redirect:/initial-settings";
	}

	// 初期設定（設定）画面を表示する
	@GetMapping("/initial-settings")
	public String initialSettings(Model model, HttpSession session) {

		// 新規登録直後のID または ログイン中のユーザーID のどちらかを取得する
		String userId = (String) session.getAttribute("initialSettingsUserId");
		if (userId == null) {
			userId = (String) session.getAttribute("userId");
		}

		// どちらもない場合は新規登録画面へ移動する
		if (userId == null) {
			return "redirect:/signup";
		}

		// 初期設定フォームを用意する
		model.addAttribute("initialSettingsForm", new InitialSettingsForm());
		model.addAttribute("existingCategories",categoryService.findByUserId(userId));
		return "initial-settings";
	}

	// 初期設定（設定）完了後の保存処理
	@PostMapping("/initial-settings")
	public String initialSettingsComplete(
			@Validated @ModelAttribute("initialSettingsForm") InitialSettingsForm form,
			BindingResult result,
			Model model,
			HttpSession session) {

		// 新規登録直後のID または ログイン中のユーザーID を取得する
		String initialUserId = (String) session.getAttribute("initialSettingsUserId");
		String loginUserId = (String) session.getAttribute("userId");
		String targetUserId = (initialUserId != null) ? initialUserId : loginUserId;

		if (targetUserId == null) {
			return "redirect:/signup";
		}

		// 入力チェック
		if (result.hasErrors()) {
			return "initial-settings";
		}

		// ユーザー情報を取得する
		User user = null;
		String initialEmail = (String) session.getAttribute("initialSettingsEmail");
		if (initialEmail != null) {
			user = userService.findByEmail(initialEmail).orElse(null);
		} else {
			// ※ログイン時のセッションにメールアドレスも入っている場合はそちらを使用
			String loginEmail = (String) session.getAttribute("email");
			if (loginEmail != null) {
				user = userService.findByEmail(loginEmail).orElse(null);
			}
		}

		// ユーザー情報が取得できない場合（IDが一致するか確認）
		if (user == null || !user.getId().equals(targetUserId)) {
			// Userを最低限のID付きで生成して渡す（findByIdがない場合のフォールバック）
			user = new User();
			user.setId(targetUserId);
		}

		// カテゴリーを登録する
		categoryService.registerCategories(user, form);

		// 初期設定用のセッション情報を削除する（ログイン中の userId は残す）
		session.removeAttribute("initialSettingsUserId");
		session.removeAttribute("initialSettingsEmail");

		// メイン画面へ移動する
		return "redirect:/main";
	}
}