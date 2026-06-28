package com.project;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CdacConnectApplication {
    public static void main(String[] args) {
        SpringApplication.run(CdacConnectApplication.class, args);
        System.out.println("CDAC-Connect Backend Started on http://localhost:8080");
    }
}