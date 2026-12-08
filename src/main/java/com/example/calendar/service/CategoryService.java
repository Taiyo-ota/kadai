package com.example.calendar.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.calendar.entity.Category;
import com.example.calendar.entity.User;
import com.example.calendar.form.InitialSettingsForm;
import com.example.calendar.repository.CategoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

	// カテゴリー情報を操作するRepository
	private final CategoryRepository categoryRepository;

	// 複数のカテゴリーを登録・更新する（重複防止対応）
	@Transactional
	public void registerCategories(User user, InitialSettingsForm form) {

		// すでにDBに登録されているユーザーのカテゴリー一覧を取得
		List<Category> existingList = categoryRepository.findByUser_Id(user.getId());

		// フォームから送られてきたリストの中で、すでにDBにあるものを特定するための残存リスト
		List<Category> toDelete = new ArrayList<>(existingList);
		List<Category> toSave = new ArrayList<>();

		for (InitialSettingsForm.CategoryForm categoryForm : form.getCategories()) {
			Category matched = null;

			// 同じ「種類(type)」かつ「ジャンル名(name)」がすでにDBにあるか探す
			for (Category existing : existingList) {
				if (existing.getType().equals(categoryForm.getType())
						&& existing.getName().equals(categoryForm.getName())) {
					matched = existing;
					break;
				}
			}

			if (matched != null) {
				// すでに存在する場合は、色だけ最新のものに上書きして削除対象から外す
				matched.setColor(categoryForm.getColor());
				toDelete.remove(matched);
				toSave.add(matched);
			} else {
				// 新規追加されたジャンルの場合のみ新しく作成する
				Category newCategory = new Category();
				newCategory.setUser(user);
				newCategory.setName(categoryForm.getName());
				newCategory.setColor(categoryForm.getColor());
				newCategory.setType(categoryForm.getType());
				toSave.add(newCategory);
			}
		}

		// 画面の登録リストから「×」で削除されたものだけDBから削除する
		if (!toDelete.isEmpty()) {
			categoryRepository.deleteAll(toDelete);
		}

		// 新規分と色更新分をまとめて保存する
		categoryRepository.saveAll(toSave);
	}

	// ユーザーIDからカテゴリー一覧を取得する
	public List<Category> findByUserId(String userId) {
		return categoryRepository.findByUser_Id(userId);
	}
}