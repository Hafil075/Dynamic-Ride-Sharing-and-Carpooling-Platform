package com.rideshare.service;

import com.rideshare.dto.DtoClasses.AuthResponse;
import com.rideshare.dto.DtoClasses.LoginRequest;
import com.rideshare.dto.DtoClasses.RegisterRequest;
import com.rideshare.entity.Role;
import com.rideshare.entity.User;
import com.rideshare.repository.UserRepository;
import com.rideshare.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .profileCompletionStatus(com.rideshare.entity.OnboardingStatus.ACCOUNT_CREATED)
                .role(request.getRole() != null ? request.getRole() : Role.PASSENGER)
                .build();

        if (user.getRole() == Role.DRIVER) {
            com.rideshare.entity.DriverProfile profile = com.rideshare.entity.DriverProfile.builder()
                    .user(user)
                    .status(com.rideshare.entity.ApplicationStatus.INCOMPLETE)
                    .build();
            user.setDriverProfile(profile);
        }

        userRepository.save(user);

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        return new AuthResponse(token, "User registered successfully");
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        return new AuthResponse(token, "Login successful");
    }
}
