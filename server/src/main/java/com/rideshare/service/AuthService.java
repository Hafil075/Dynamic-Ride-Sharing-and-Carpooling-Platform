package com.rideshare.service;

import com.rideshare.dto.DtoClasses.AuthResponse;
import com.rideshare.dto.DtoClasses.LoginRequest;
import com.rideshare.dto.DtoClasses.RegisterRequest;
import com.rideshare.entity.*;
import com.rideshare.repository.*;
import com.rideshare.security.JwtUtil;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.HashSet;

@Service
@RequiredArgsConstructor
public class AuthService {

        private final UserRepository userRepository;
        private final RoleRepository roleRepository;
        private final AddressRepository addressRepository;
        private final EducationDetailsRepository educationDetailsRepository;
        private final DocumentRepository documentRepository;

        private final PasswordEncoder passwordEncoder;
        private final JwtUtil jwtUtil;
        private final AuthenticationManager authenticationManager;
        private final UserDetailsService userDetailsService;

        @Transactional
        public AuthResponse register(RegisterRequest request) {
                if (userRepository.existsByEmail(request.getEmail())) {
                        throw new RuntimeException("Email already in use");
                }

                // 1. Create User (Standard fields)
                // Note: Password should ideally be set only after approval for Admin flow,
                // but for now we set a temp password or handle it as per requirement "Admin
                // generates password".
                // The requirement says: "Register logic... Set is_active=false,
                // is_approved=false".
                // "Admin Approval... Generate random password".
                // So here we might set a dummy password or leave it null (if nullable, but it's
                // not).
                // Let's set a placeholder that can't be used to login (e.g. UUID).
                // Or if the user sets a password in the UI (Wizard Step 1 has password field?),
                // the requirements say "Tab 1... Email, Contact...".
                // Wait, the "Admin Approval" section says "Generate random 8-digit password...
                // Send approval email".
                // This implies the user does NOT set a password during registration?
                // But the Wizard UI usually has password.
                // Let's check the request again:
                // "Frontend - 4-Tab Registration... Tab 1 - Personal Details... First Name,
                // Last Name, Email, Contact Number, Role selection".
                // NO PASSWORD FIELD IN TAB 1 DESCRIPTION.
                // So the user registers WITHOUT password.

                User user = User.builder()
                                .firstName(request.getFirstName())
                                .lastName(request.getLastName())
                                .email(request.getEmail())
                                .contactNumber(request.getContactNumber())
                                .password(passwordEncoder.encode(java.util.UUID.randomUUID().toString())) // Placeholder
                                .isActive(false)
                                .isApproved(false)
                                .build();

                // 2. Assign Role
                String roleName = request.getRole() != null ? request.getRole().toUpperCase() : "PASSENGER";
                Role role = roleRepository.findByRoleName(roleName)
                                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));
                user.setRoles(new HashSet<>(Collections.singletonList(role)));

                // 3. Save User first to get ID
                User savedUser = userRepository.save(user);

                // 4. Save Address
                Address address = Address.builder()
                                .user(savedUser)
                                .addressLine1(request.getAddressLine1())
                                .addressLine2(request.getAddressLine2())
                                .city(request.getCity())
                                .state(request.getState())
                                .pincode(request.getPincode())
                                .build();
                addressRepository.save(address);

                // 5. Save Education
                EducationDetails education = EducationDetails.builder()
                                .user(savedUser)
                                .tenthMarks(request.getTenthMarks())
                                .twelfthMarks(request.getTwelfthMarks())
                                .ugMarks(request.getUgMarks())
                                .build();
                educationDetailsRepository.save(education);

                // 6. Save Document
                // We only support one document in the wizard for now, but schema allows
                // multiple if OneToMany.
                // For simplicity, we save one.
                Document document = Document.builder()
                                .user(savedUser)
                                .documentType(request.getDocumentType())
                                .documentNumber(request.getDocumentNumber())
                                .build();
                documentRepository.save(document);

                // 7. Initialize DriverProfile if needed (for legacy compatibility or if
                // DriverService uses it)
                if ("DRIVER".equals(roleName)) {
                        DriverProfile profile = DriverProfile.builder()
                                        .user(savedUser)
                                        .status(ApplicationStatus.PENDING) // Or INCOMPLETE
                                        .build();
                        // driverProfileRepository.save(profile); // We don't have this repo injected
                        // yet, but user has cascade?
                        // User entity has `driverProfile` mapped with cascade ALL.
                        user.setDriverProfile(profile);
                        userRepository.save(user); // Update user with profile
                }

                return AuthResponse.builder()
                                .token(null) // No token on registration, need approval
                                .message("Registration successful. Please wait for admin approval.")
                                .role(roleName)
                                .build();
        }

        public AuthResponse login(LoginRequest request) {
                // Authenticate
                try {
                        authenticationManager.authenticate(
                                        new UsernamePasswordAuthenticationToken(request.getEmail(),
                                                        request.getPassword()));
                } catch (Exception e) {
                        throw new RuntimeException("Invalid credentials");
                }

                // Check Active/Approved status
                User user = userRepository.findByEmail(request.getEmail())
                                .orElseThrow(() -> new RuntimeException("User not found"));

                if (Boolean.TRUE.equals(user.getIsBlocked())) {
                        throw new RuntimeException("Account is blocked. Please contact admin.");
                }

                if (Boolean.TRUE.equals(user.getIsRejected())) {
                        throw new RuntimeException("Account registration has been rejected.");
                }

                if (!user.isActive() || !user.isApproved()) {
                        throw new RuntimeException("Account is not active or approved.");
                }

                UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
                String token = jwtUtil.generateToken(userDetails);

                // Get primary role for frontend
                String role = user.getRoles().isEmpty() ? "" : user.getRoles().iterator().next().getRoleName();

                return AuthResponse.builder()
                                .token(token)
                                .message("Login successful")
                                .role(role)
                                .isFirstLogin(user.isFirstLogin())
                                .build();
        }

        public void changePassword(String email, String newPassword) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                user.setPassword(passwordEncoder.encode(newPassword));
                user.setFirstLogin(false);
                userRepository.save(user);
        }

        public void updatePassword(String email, String oldPassword, String newPassword) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
                        throw new RuntimeException("Incorrect old password");
                }

                user.setPassword(passwordEncoder.encode(newPassword));
                userRepository.save(user);
        }
}
