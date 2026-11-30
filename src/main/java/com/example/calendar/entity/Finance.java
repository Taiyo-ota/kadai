
package com.example.calendar.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "Finance")
public class Finance {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@Column(name = "user_id", nullable = false)
	private String userId;

	//収支か支出なのかを区別する
	@Column(nullable = false, length = 10)
	private String type;

	@Column(nullable = false)
	private Integer amount;

	@Column(nullable = false)
	private LocalDate date;

	@Column(length = 50)
	private String category;

	@Column(columnDefinition = "TEXT")
	private String memo;

}
