package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.excelr.entity.Book;
import com.excelr.repository.BookRepository;

@Service
public class BookService {

	@Autowired
	private BookRepository bookRepository;

	// Save Book
	public Book saveBook(Book book) {
		book.setAvailableQuantity(book.getQuantity());
		return bookRepository.save(book);
	}

	// Get All Books
	public List<Book> getAllBooks() {
		return bookRepository.findAll();
	}
	
	// Get Book By ID
	public Book getBookById(Integer id) {
		return bookRepository.findById(id).orElse(null);
	}
	
	// Update Book
	public Book updateBook(Integer id, Book updatedBook) {

		Book existingBook = bookRepository.findById(id).orElse(null);

		if (existingBook != null) {

			existingBook.setTitle(updatedBook.getTitle());
			existingBook.setAuthor(updatedBook.getAuthor());
			existingBook.setCategory(updatedBook.getCategory());
			existingBook.setPublisher(updatedBook.getPublisher());
			existingBook.setIsbn(updatedBook.getIsbn());
			existingBook.setQuantity(updatedBook.getQuantity());
			existingBook.setAvailableQuantity(updatedBook.getQuantity());

			return bookRepository.save(existingBook);
		}

		return null;
	}
	
	
	// Delete Book
	public String deleteBook(Integer id) {

		if (bookRepository.existsById(id)) {
			bookRepository.deleteById(id);
			return "Book Deleted Successfully";
		}

		return "Book Not Found";
	}
	
	
	// Search Book
	public List<Book> searchBook(String title) {

		return bookRepository.findByTitleContainingIgnoreCase(title);

	}
	
}