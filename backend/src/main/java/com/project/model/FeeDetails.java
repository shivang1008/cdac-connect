package com.project.model;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "fee_details")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FeeDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "academic_year", nullable = false)
    private String academicYear;
    
    private Integer semester;
    
    @Column(name = "total_fee", precision = 10, scale = 2)
    private BigDecimal totalFee;
    
    @Column(name = "paid_amount", precision = 10, scale = 2)
    private BigDecimal paidAmount;
    
    @Column(name = "due_amount", precision = 10, scale = 2)
    private BigDecimal dueAmount;
    
    @Column(name = "due_date")
    private LocalDate dueDate;
    
    @Column(name = "payment_status")
    private String paymentStatus;
    
    @Column(name = "last_payment_date")
    private LocalDate lastPaymentDate;
}