package com.project.service;


import com.project.dto.LoginRequest;
import com.project.dto.LoginResponse;
import com.project.model.User;
import com.project.repository.UserRepository;
import com.project.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public LoginResponse login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                loginRequest.getEnrollmentNumber(),
                loginRequest.getPassword()
            )
        );
        
        String token = jwtUtil.generateToken(loginRequest.getEnrollmentNumber());
        
        User user = userRepository.findByEnrollmentNumber(loginRequest.getEnrollmentNumber())
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        return new LoginResponse(
            token,
            user.getEnrollmentNumber(),
            user.getFirstName(),
            user.getLastName(),
            user.getEmail(),
            user.getCourse(),
            user.getBranch(),
            user.getSemester()
        );
    }
}