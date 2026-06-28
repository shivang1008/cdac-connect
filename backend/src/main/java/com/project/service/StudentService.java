package com.project.service;


import com.project.model.*;
import com.project.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private MarksRepository marksRepository;
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private TimetableRepository timetableRepository;
    
    @Autowired
    private FeeDetailsRepository feeDetailsRepository;
    
    @Autowired
    private AnnouncementRepository announcementRepository;
    
    public User getUserByEnrollmentNumber(String enrollmentNumber) {
        return userRepository.findByEnrollmentNumber(enrollmentNumber)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    public User updateUser(String enrollmentNumber, User updatedUser) {
        User user = getUserByEnrollmentNumber(enrollmentNumber);
        user.setFirstName(updatedUser.getFirstName());
        user.setLastName(updatedUser.getLastName());
        user.setEmail(updatedUser.getEmail());
        user.setMobile(updatedUser.getMobile());
        user.setAddress(updatedUser.getAddress());
        user.setBloodGroup(updatedUser.getBloodGroup());
        return userRepository.save(user);
    }
    
    public List<Attendance> getAttendanceByUserId(Long userId) {
        return attendanceRepository.findByUserId(userId);
    }
    
    public List<Marks> getMarksByUserId(Long userId) {
        return marksRepository.findByUserId(userId);
    }
    
    public List<Course> getCoursesByUserId(Long userId) {
        return courseRepository.findByUserId(userId);
    }
    
    public List<Timetable> getTimetableByUserId(Long userId) {
        return timetableRepository.findByUserIdOrderByDayOfWeekAscTimeSlotAsc(userId);
    }
    
    public List<FeeDetails> getFeeDetailsByUserId(Long userId) {
        return feeDetailsRepository.findByUserIdOrderByAcademicYearDescSemesterDesc(userId);
    }
    
    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAllByOrderByPostedDateDesc();
    }
    
    public List<Announcement> getImportantAnnouncements() {
        return announcementRepository.findByIsImportantOrderByPostedDateDesc(true);
    }
}
