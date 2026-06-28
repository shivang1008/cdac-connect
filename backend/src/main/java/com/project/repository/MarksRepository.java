package com.project.repository;


import com.project.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByUserId(Long userId);
    List<Marks> findByUserIdAndSemester(Long userId, Integer semester);
}