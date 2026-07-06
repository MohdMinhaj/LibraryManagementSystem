package com.excelr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.excelr.entity.Student;
import com.excelr.service.StudentService;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

	@Autowired
	private StudentService studentService;

	// Add Student
	@PostMapping
	public Student addStudent(@RequestBody Student student) {
		return studentService.saveStudent(student);
	}

	// Get All Students
	@GetMapping
	public List<Student> getAllStudents() {
		return studentService.getAllStudents();
	}

	// Get Student By ID
	@GetMapping("/{studentId}")
	public Student getStudentById(@PathVariable Integer studentId) {
		return studentService.getStudentById(studentId);
	}
	
	// Delete Student
	@DeleteMapping("/{studentId}")
	public String deleteStudent(@PathVariable Integer studentId) {

		return studentService.deleteStudent(studentId);
	}
	
	// Update Student
	@PutMapping("/{studentId}")
	public Student updateStudent(@PathVariable Integer studentId,
	        @RequestBody Student student) {

	    return studentService.updateStudent(studentId, student);
	}
	
	// Search Student
	@GetMapping("/search/{studentName}")
	public List<Student> searchStudent(@PathVariable String studentName) {

		return studentService.searchStudent(studentName);
	}
}