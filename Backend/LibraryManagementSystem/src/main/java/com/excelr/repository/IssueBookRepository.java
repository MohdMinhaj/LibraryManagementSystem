package com.excelr.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.excelr.entity.IssueBook;

public interface IssueBookRepository extends JpaRepository<IssueBook, Integer> {

	List<IssueBook> findByStatus(String status);

}
