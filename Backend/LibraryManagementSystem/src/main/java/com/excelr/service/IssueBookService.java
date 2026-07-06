package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Book;
import com.excelr.entity.IssueBook;
import com.excelr.entity.Student;
import com.excelr.repository.BookRepository;
import com.excelr.repository.IssueBookRepository;
import com.excelr.repository.StudentRepository;

@Service
public class IssueBookService {

	@Autowired
	private IssueBookRepository issueBookRepository;

	@Autowired
	private BookRepository bookRepository;

	@Autowired
	private StudentRepository studentRepository;

	// Issue Book
	public String issueBook(IssueBook issueBook) {

		Student student = studentRepository.findById(issueBook.getStudentId()).orElse(null);

		if (student == null) {
			return "Student Not Found";
		}

		Book book = bookRepository.findById(issueBook.getBookId()).orElse(null);

		if (book == null) {
			return "Book Not Found";
		}

		if (book.getAvailableQuantity() <= 0) {
			return "Book Not Available";
		}

		book.setAvailableQuantity(book.getAvailableQuantity() - 1);
		bookRepository.save(book);

		issueBook.setStatus("Issued");
		issueBook.setFine(0.0);

		issueBookRepository.save(issueBook);

		return "Book Issued Successfully";
	}

	// Return Book
	public String returnBook(Integer issueId) {

		IssueBook issueBook = issueBookRepository.findById(issueId).orElse(null);

		if (issueBook == null) {
			return "Issue Record Not Found";
		}

		if (issueBook.getStatus().equals("Returned")) {
			return "Book Already Returned";
		}

		Book book = bookRepository.findById(issueBook.getBookId()).orElse(null);

		if (book != null) {

			book.setAvailableQuantity(book.getAvailableQuantity() + 1);

			bookRepository.save(book);
		}

		issueBook.setStatus("Returned");

		issueBookRepository.save(issueBook);

		return "Book Returned Successfully";
	}

	// View All Issued Books
	public List<IssueBook> getAllIssuedBooks() {

		return issueBookRepository.findAll();
	}

}