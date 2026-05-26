package com.example.studentmanagement.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

// This class represents one student document inside the MongoDB "students" collection.
@Document(collection = "students")
public class Student {

    // MongoDB will automatically create this id when a new student is saved.
    @Id
    private String id;

    private String name;
    private int age;
    private String major;
    private String course;

    // Empty constructor required by Spring and MongoDB.
    public Student() {
    }

    // Constructor used when we want to create a student object with values.
    public Student(String name, int age, String major, String course) {
        this.name = name;
        this.age = age;
        this.major = major;
        this.course = course;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getMajor() {
        return major;
    }

    public void setMajor(String major) {
        this.major = major;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }
}
