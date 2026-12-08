
package com.example.calendar.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.calendar.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Integer> {

	// ユーザーIDからカテゴリー一覧を取得する
	List<Category> findByUser_Id(String userId);
	List<Category> findByUserId(String userId);
}
