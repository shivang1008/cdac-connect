package com.project.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Utility class to generate BCrypt encoded passwords for testing
 */
public class PasswordEncoderUtil {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        // Example: Encode some common test passwords
        String[] passwords = {"password123", "test123", "admin123", "student123"};
        
        System.out.println("BCrypt Encoded Passwords:");
        System.out.println("=========================");
        for (String password : passwords) {
            String encoded = encoder.encode(password);
            System.out.println("Plain: " + password);
            System.out.println("Encoded: " + encoded);
            System.out.println();
        }
        
        // You can also test if a password matches
        if (args.length > 0) {
            String testPassword = args[0];
            String encoded = encoder.encode(testPassword);
            System.out.println("Your password: " + testPassword);
            System.out.println("BCrypt hash: " + encoded);
            System.out.println("\nUse this hash in your database INSERT statement.");
        }
    }
}
