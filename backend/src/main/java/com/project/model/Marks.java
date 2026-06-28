package com.project.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "marks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Marks {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "subject_code", nullable = false)
    private String subjectCode;
    
    @Column(name = "subject_name", nullable = false)
    private String subjectName;
    
    @Column(name = "exam_type", nullable = false)
    private String examType;
    
    @Column(name = "marks_obtained", precision = 5, scale = 2)
    private BigDecimal marksObtained;
    
    @Column(name = "total_marks", precision = 5, scale = 2)
    private BigDecimal totalMarks;
    
    private String grade;
    private Integer semester;
    
    @Column(name = "exam_date")
    private LocalDate examDate;
}