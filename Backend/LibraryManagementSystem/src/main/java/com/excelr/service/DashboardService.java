package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.dto.DashboardResponse;
import com.excelr.entity.Book;
import com.excelr.entity.IssueBook;
import com.excelr.repository.BookRepository;
import com.excelr.repository.IssueBookRepository;
import com.excelr.repository.StudentRepository;

@Service
public class DashboardService {

	@Autowired
	private BookRepository bookRepository;

	@Autowired
	private StudentRepository studentRepository;

	@Autowired
	private IssueBookRepository issueBookRepository;

	public DashboardResponse getDashboardData() {

		long totalBooks = bookRepository.count();

		long totalStudents = studentRepository.count();

		List<IssueBook> issueBooks = issueBookRepository.findAll();

		long booksIssued = issueBooks.stream()
				.filter(book -> book.getStatus().equals("Issued"))
				.count();

		List<Book> books = bookRepository.findAll();

		long availableBooks = books.stream()
				.mapToLong(Book::getAvailableQuantity)
				.sum();

		DashboardResponse response = new DashboardResponse();

		response.setTotalBooks(totalBooks);
		response.setTotalStudents(totalStudents);
		response.setBooksIssued(booksIssued);
		response.setAvailableBooks(availableBooks);

		return response;
	}
}