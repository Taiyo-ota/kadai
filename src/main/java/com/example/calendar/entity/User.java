
package com.example.calendar.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "Signup")
public class User {

	// ユーザーID
	@Id
	@Column(length = 255)
	private String id;

	// ユーザー名
	@Column(nullable = false, length = 50)
	private String name;

	// メールアドレス
	@Column(nullable = false, unique = true, length = 255)
	private String email;

	// パスワード
	@Column(nullable = false, length = 255)
	private String password;
}
