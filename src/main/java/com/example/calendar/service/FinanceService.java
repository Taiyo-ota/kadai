
package com.example.calendar.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.calendar.entity.Finance;
import com.example.calendar.repository.FinanceRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FinanceService {

	// 収支情報を操作するRepository
	private final FinanceRepository repository;

	// ユーザーIDから収支一覧を日付順に取得する
	public List<Finance> findByUserId(String userId) {
		return repository.findByUserIdOrderByDateAsc(userId);
	}

	// 収支IDとユーザーIDから収支を取得する
	public Finance findByIdAndUserId(Integer id, String userId) {
		return repository.findByIdAndUserId(id, userId)
				.orElse(null);
	}

	// 収支情報を保存する（新規登録・編集）
	public void save(Finance finance) {
		repository.save(finance);
	}

	// 自分の収支情報だけを削除する
	@Transactional
	public void delete(Integer id, String userId) {
		repository.deleteByIdAndUserId(id, userId);
	}
}
