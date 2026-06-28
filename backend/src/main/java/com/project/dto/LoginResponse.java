package com.project.dto;



public class LoginResponse {

    private String token;
    private String enrollmentNumber;
    private String firstName;
    private String lastName;
    private String email;
    private String course;
    private String branch;
    private Integer semester;

    public LoginResponse(String token,
                         String enrollmentNumber,
                         String firstName,
                         String lastName,
                         String email,
                         String course,
                         String branch,
                         Integer semester) {
        this.token = token;
        this.enrollmentNumber = enrollmentNumber;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.course = course;
        this.branch = branch;
        this.semester = semester;
    }

    // getters (important for JSON response)
    public String getToken() {
        return token;
    }

    public String getEnrollmentNumber() {
        return enrollmentNumber;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getEmail() {
        return email;
    }

    public String getCourse() {
        return course;
    }

    public String getBranch() {
        return branch;
    }

    public Integer getSemester() {
        return semester;
    }
}
