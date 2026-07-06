package com.excelr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.excelr.entity.Book;
import com.excelr.service.BookService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/books")
public class BookController {

    @Autowired
    private BookService bookService;

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }
    
    @PostMapping
    public Book addBook(@RequestBody Book book) {

    	System.out.println(book);

    	return bookService.saveBook(book);
    }
    
    
 // Get Book By ID
    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Integer id) {
    	return bookService.getBookById(id);
    }
    
 // Update Book
    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Integer id, @RequestBody Book book) {

    	return bookService.updateBook(id, book);
    }
    
 // Delete Book
    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Integer id) {

    	return bookService.deleteBook(id);
    }
    
    
 // Search Book
    @GetMapping("/search/{title}")
    public List<Book> searchBook(@PathVariable String title) {

    	return bookService.searchBook(title);

    }
    
    
}