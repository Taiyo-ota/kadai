
package com.example.calendar.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.calendar.entity.Calendar;

public interface CalendarRepository extends JpaRepository<Calendar, Integer> {

	// ユーザーIDから予定一覧を日付順に取得する
	List<Calendar> findByUserIdOrderByDateAsc(String userId);

	// ユーザーIDと予定IDから予定を取得する
	Optional<Calendar> findByIdAndUserId(Integer id, String userId);

	// ユーザーIDと予定IDを指定して予定を削除する
	void deleteByIdAndUserId(Integer id, String userId);

}
