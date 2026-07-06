package com.excelr.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.excelr.entity.Book;

public interface BookRepository extends JpaRepository<Book, Integer> {
	
	List<Book> findByTitleContainingIgnoreCase(String title);

}