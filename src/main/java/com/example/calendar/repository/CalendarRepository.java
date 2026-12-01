package com.example.calendar.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.calendar.entity.Calendar;

public interface CalendarRepository extends JpaRepository<Calendar, Integer> {

    List<Calendar> findByUserIdOrderByDateAsc(String userId);

    Optional<Calendar> findByIdAndUserId(Integer id, String userId);
}