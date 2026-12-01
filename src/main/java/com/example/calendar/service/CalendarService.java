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

    // ユーザーの予定一覧を日付順で取得
    public List<Calendar> findById(String userId) {
        return calendarRepository.findByUserIdOrderByDateAsc(userId);
    }

    // IDとユーザーIDから1件取得
    public Calendar findByIdAndUserId(Integer id, String userId) {
        return calendarRepository.findByIdAndUserId(id, userId).orElse(null);
    }

    // 予定を登録・更新
    @Transactional
    public Calendar save(Calendar calendar) {
        return calendarRepository.save(calendar);
    }

    // 自分の予定だけを削除
    @Transactional
    public void delete(Integer id, String userId) {
        Calendar target = calendarRepository.findByIdAndUserId(id, userId).orElse(null);
        if (target != null) {
            calendarRepository.delete(target);
        }
    }
}