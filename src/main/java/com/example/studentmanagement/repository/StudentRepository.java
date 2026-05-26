package com.example.studentmanagement.repository;

import com.example.studentmanagement.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

// This interface gives us ready-made database methods like findAll, findById, save, and deleteById.
@Repository
public interface StudentRepository extends MongoRepository<Student, String> {
}
