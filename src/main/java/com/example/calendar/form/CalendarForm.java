
package com.example.calendar.form;

import java.time.LocalDate;
import java.time.LocalTime;

import org.springframework.format.annotation.DateTimeFormat;

import lombok.Data;

// スケジュール
@Data
public class CalendarForm {

	private Integer id; // 編集時に使用
	private String type;//
	private String title; // タイトル
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate date; // 日付
	@DateTimeFormat(pattern = "HH:mm")
	private LocalTime startTime; // 開始時間
	@DateTimeFormat(pattern = "HH:mm")
	private LocalTime endTime; // 終了時間
	private Integer amount;
	private String genre; // ジャンル

	private String memo; // メモ
}
