package com.project.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "courses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "subject_code", nullable = false)
    private String subjectCode;
    
    @Column(name = "subject_name", nullable = false)
    private String subjectName;
    
    @Column(name = "faculty_name")
    private String facultyName;
    
    private Integer credits;
    private Integer semester;
}