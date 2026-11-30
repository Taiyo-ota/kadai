
package com.example.calendar.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "InitialSettings")
public class Category {

	// カテゴリーID
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	// カテゴリーを登録したユーザー
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	// カテゴリー名
	@Column(nullable = false, length = 50)
	private String name;

	// カテゴリーカラー
	@Column(nullable = false, length = 7)
	private String color;

	// カテゴリーの種類
	@Column(nullable = false, length = 10)
	private String type;
}
