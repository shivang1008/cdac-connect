package com.project.controller;


import com.project.model.*;
import com.project.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {
    @Autowired
    private StudentService studentService;
    
    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(@RequestBody User user, Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User updatedUser = studentService.updateUser(enrollmentNumber, user);
        return ResponseEntity.ok(updatedUser);
    }
    
    @GetMapping("/attendance")
    public ResponseEntity<List<Attendance>> getAttendance(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        List<Attendance> attendance = studentService.getAttendanceByUserId(user.getId());
        return ResponseEntity.ok(attendance);
    }
    
    @GetMapping("/marks")
    public ResponseEntity<List<Marks>> getMarks(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        List<Marks> marks = studentService.getMarksByUserId(user.getId());
        return ResponseEntity.ok(marks);
    }
    
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getCourses(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        List<Course> courses = studentService.getCoursesByUserId(user.getId());
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/timetable")
    public ResponseEntity<List<Timetable>> getTimetable(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        List<Timetable> timetable = studentService.getTimetableByUserId(user.getId());
        return ResponseEntity.ok(timetable);
    }
    
    @GetMapping("/fee-details")
    public ResponseEntity<List<FeeDetails>> getFeeDetails(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        List<FeeDetails> feeDetails = studentService.getFeeDetailsByUserId(user.getId());
        return ResponseEntity.ok(feeDetails);
    }
    
    @GetMapping("/announcements")
    public ResponseEntity<List<Announcement>> getAnnouncements() {
        List<Announcement> announcements = studentService.getAllAnnouncements();
        return ResponseEntity.ok(announcements);
    }
    
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard(Authentication authentication) {
        String enrollmentNumber = authentication.getName();
        User user = studentService.getUserByEnrollmentNumber(enrollmentNumber);
        
        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("user", user);
        dashboard.put("attendance", studentService.getAttendanceByUserId(user.getId()));
        dashboard.put("courses", studentService.getCoursesByUserId(user.getId()));
        dashboard.put("announcements", studentService.getImportantAnnouncements());
        
        return ResponseEntity.ok(dashboard);
    }
}