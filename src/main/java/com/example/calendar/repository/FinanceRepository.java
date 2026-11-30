
package com.example.calendar.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.calendar.entity.Finance;

public interface FinanceRepository extends JpaRepository<Finance, Integer> {

	// ユーザーIDから収支一覧を日付順に取得する
	List<Finance> findByUserIdOrderByDateAsc(String userId);

	// ユーザーIDと収支IDから収支を取得する
	Optional<Finance> findByIdAndUserId(Integer id, String userId);

	// ユーザーIDと収支IDを指定して収支を削除する
	void deleteByIdAndUserId(Integer id, String userId);
}
