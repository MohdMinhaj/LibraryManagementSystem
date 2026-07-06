package com.excelr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.excelr.entity.IssueBook;
import com.excelr.service.IssueBookService;

@RestController
@RequestMapping("/issuebook")
@CrossOrigin(origins = "http://localhost:5173")
public class IssueBookController {

	@Autowired
	private IssueBookService issueBookService;

	// Issue Book
	@PostMapping
	public String issueBook(@RequestBody IssueBook issueBook) {

		return issueBookService.issueBook(issueBook);
	}

	// Return Book
	@PutMapping("/return/{issueId}")
	public String returnBook(@PathVariable Integer issueId) {

		return issueBookService.returnBook(issueId);
	}

	// View All Issued Books
	@GetMapping
	public List<IssueBook> getAllIssuedBooks() {

		return issueBookService.getAllIssuedBooks();
	}

}