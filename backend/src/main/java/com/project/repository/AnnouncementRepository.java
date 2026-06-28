package com.project.repository;

import com.project.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findAllByOrderByPostedDateDesc();
    List<Announcement> findByIsImportantOrderByPostedDateDesc(Boolean isImportant);
}