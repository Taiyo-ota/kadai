
package com.example.calendar.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.calendar.entity.Calendar;
import com.example.calendar.repository.CalendarRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CalendarService {

	private final CalendarRepository calendarRepository;

	// ユーザーIDから予定一覧を日付順に取得する
	public List<Calendar> findByUserId(String userId) {
		return calendarRepository.findByUserIdOrderByDateAsc(userId);
	}

	// ユーザーIDと予定IDから予定を取得する
	public Calendar findByIdAndUserId(Integer id, String userId) {
		return calendarRepository.findByIdAndUserId(id, userId)
				.orElse(null);
	}

	// 予定を登録・更新する
	public Calendar save(Calendar calendar) {
		return calendarRepository.save(calendar);
	}

	// ユーザーIDと予定IDを指定して予定を削除する
	@Transactional
	public void delete(Integer id, String userId) {
		calendarRepository.deleteByIdAndUserId(id, userId);
	}
}
