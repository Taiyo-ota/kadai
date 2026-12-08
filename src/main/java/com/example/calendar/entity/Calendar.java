
package com.example.calendar.entity;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "Calendar")
public class Calendar {

	// 予定ID
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	// ユーザーID
	@Column(name = "user_id", nullable = false)
	private String userId;

	// 予定タイトル
	@Column(nullable = false, length = 100)
	private String title;

	// 開始日
	@Column(nullable = false)
	private LocalDate date;

	// 終了日
	@Column(name = "end_date")
	private LocalDate endDate;

	// 開始時間
	@Column(name = "start_time")
	private LocalTime startTime;

	// 終了時間
	@Column(name = "end_time")
	private LocalTime endTime;

	// ジャンル
	@Column(length = 50)
	private String genre;

	// メモ
	@Column(columnDefinition = "TEXT")
	private String memo;
}
