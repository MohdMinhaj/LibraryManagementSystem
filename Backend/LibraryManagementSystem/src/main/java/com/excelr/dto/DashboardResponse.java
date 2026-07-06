package com.excelr.dto;

public class DashboardResponse {

	private long totalBooks;
	private long totalStudents;
	private long booksIssued;
	private long availableBooks;

	public DashboardResponse() {
	}

	public DashboardResponse(long totalBooks, long totalStudents, long booksIssued, long availableBooks) {
		this.totalBooks = totalBooks;
		this.totalStudents = totalStudents;
		this.booksIssued = booksIssued;
		this.availableBooks = availableBooks;
	}

	public long getTotalBooks() {
		return totalBooks;
	}

	public void setTotalBooks(long totalBooks) {
		this.totalBooks = totalBooks;
	}

	public long getTotalStudents() {
		return totalStudents;
	}

	public void setTotalStudents(long totalStudents) {
		this.totalStudents = totalStudents;
	}

	public long getBooksIssued() {
		return booksIssued;
	}

	public void setBooksIssued(long booksIssued) {
		this.booksIssued = booksIssued;
	}

	public long getAvailableBooks() {
		return availableBooks;
	}

	public void setAvailableBooks(long availableBooks) {
		this.availableBooks = availableBooks;
	}
}