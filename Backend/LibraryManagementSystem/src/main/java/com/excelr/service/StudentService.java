package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Student;
import com.excelr.repository.StudentRepository;

@Service
public class StudentService {

	@Autowired
	private StudentRepository studentRepository;

	// Add Student
	public Student saveStudent(Student student) {
		return studentRepository.save(student);
	}

	// Get All Students
	public List<Student> getAllStudents() {
		return studentRepository.findAll();
	}

	// Get Student By ID
	public Student getStudentById(Integer studentId) {
		return studentRepository.findById(studentId).orElse(null);
	}
	
	// Update Student
	public Student updateStudent(Integer studentId, Student updatedStudent) {

		Student existingStudent = studentRepository.findById(studentId).orElse(null);

		if (existingStudent != null) {

			existingStudent.setStudentName(updatedStudent.getStudentName());
			existingStudent.setEmail(updatedStudent.getEmail());
			existingStudent.setMobile(updatedStudent.getMobile());
			existingStudent.setCourse(updatedStudent.getCourse());
			existingStudent.setYear(updatedStudent.getYear());

			return studentRepository.save(existingStudent);
		}

		return null;
	}
	
	// Delete Student
	public String deleteStudent(Integer studentId) {

		if (studentRepository.existsById(studentId)) {
			studentRepository.deleteById(studentId);
			return "Student Deleted Successfully";
		}

		return "Student Not Found";
	}
	
	// Search Student
	public List<Student> searchStudent(String studentName) {

		return studentRepository.findByStudentNameContainingIgnoreCase(studentName);
	}
	
	
	
	
}