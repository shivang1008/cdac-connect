package com.project.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Attendance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "subject_code", nullable = false)
    private String subjectCode;
    
    @Column(name = "subject_name", nullable = false)
    private String subjectName;
    
    @Column(name = "total_classes")
    private Integer totalClasses = 0;
    
    @Column(name = "attended_classes")
    private Integer attendedClasses = 0;
    
    @Column(precision = 5, scale = 2)
    private BigDecimal percentage = BigDecimal.ZERO;
    
    private Integer semester;
}