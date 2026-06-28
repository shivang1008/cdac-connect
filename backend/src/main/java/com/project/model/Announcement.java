package com.project.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "announcements")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Announcement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "posted_by")
    private String postedBy;
    
    @Column(name = "posted_date")
    private LocalDateTime postedDate;
    
    private String category;
    
    @Column(name = "is_important")
    private Boolean isImportant = false;
    
    @PrePersist
    protected void onCreate() {
        postedDate = LocalDateTime.now();
    }
}