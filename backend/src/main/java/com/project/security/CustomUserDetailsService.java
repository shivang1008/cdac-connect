package com.project.security;


import com.project.model.User;
import com.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import java.util.ArrayList;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    @Autowired
    private UserRepository userRepository;
    
    @Override
    public UserDetails loadUserByUsername(String enrollmentNumber) throws UsernameNotFoundException {
        User user = userRepository.findByEnrollmentNumber(enrollmentNumber)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + enrollmentNumber));
        
        return new org.springframework.security.core.userdetails.User(
                user.getEnrollmentNumber(),
                user.getPassword(),
                new ArrayList<>()
        );
    }
}