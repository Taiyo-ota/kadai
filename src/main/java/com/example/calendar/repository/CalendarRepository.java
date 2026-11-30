
package com.example.calendar.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.calendar.entity.Calendar;

public interface CalendarRepository extends JpaRepository<Calendar, Integer> {

	// ユーザーIDから予定一覧を日付順に取得する
	List<Calendar> findByUserIdOrderByDateAsc();

	// ユーザーIDと予定IDから予定を取得する
	List<Calendar> findByIdAndUserId();
}
