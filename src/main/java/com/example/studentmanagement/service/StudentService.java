package com.example.studentmanagement.service;

import com.example.studentmanagement.model.Student;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// This class contains the business logic for managing students.
@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Return all students from MongoDB.
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Save a new student in MongoDB.
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // Search for one student by id.
    public Optional<Student> getStudentById(String id) {
        return studentRepository.findById(id);
    }

    // Update an existing student if the id exists.
    public Optional<Student> updateStudent(String id, Student updatedStudent) {
        return studentRepository.findById(id).map(existingStudent -> {
            existingStudent.setName(updatedStudent.getName());
            existingStudent.setAge(updatedStudent.getAge());
            existingStudent.setMajor(updatedStudent.getMajor());
            existingStudent.setCourse(updatedStudent.getCourse());

            return studentRepository.save(existingStudent);
        });
    }

    // Delete a student if the id exists.
    public boolean deleteStudent(String id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }

        return false;
    }
}
