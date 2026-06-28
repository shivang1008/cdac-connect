package com.project.repository;

import com.project.model.FeeDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FeeDetailsRepository extends JpaRepository<FeeDetails, Long> {
    List<FeeDetails> findByUserId(Long userId);
    List<FeeDetails> findByUserIdOrderByAcademicYearDescSemesterDesc(Long userId);
}
