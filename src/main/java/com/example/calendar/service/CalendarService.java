package com.example.calendar.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.calendar.entity.Calendar;
import com.example.calendar.form.CalendarForm;
import com.example.calendar.repository.CalendarRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CalendarService {

    private final CalendarRepository calendarRepository;

    // 日付順で一覧を取得
    public List<Calendar> findAll() {
        return calendarRepository.findAllByOrderByDateAsc();
    }

    // IDから1件取得
    public Calendar findById(Integer id) {
        return calendarRepository.findById(id).orElse(null);
    }

    // Entityから登録
    public Calendar save(Calendar calendar) {
        return calendarRepository.save(calendar);
    }

    // Formから新規登録・更新
    public void save(CalendarForm form) {

        Calendar item = new Calendar();

        if (form.getId() != null) {
            item.setId(form.getId());
        }

        item.setType(form.getType());
        item.setTitle(form.getTitle());
        item.setDate(form.getDate());
        item.setAmount(form.getAmount());
        item.setGenre(form.getGenre());
        item.setMemo(form.getMemo());

        // 仮のデフォルト色
        item.setColor("#3B82F6");

        calendarRepository.save(item);
    }

    // IDから削除
    public void delete(Integer id) {
        calendarRepository.deleteById(id);
    }
}