package com.rideshare.config;

import com.rideshare.entity.Role;
import com.rideshare.entity.User;
import com.rideshare.repository.RoleRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.HashSet;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize Roles
        createRoleIfNotFound("ADMIN", "Administrator");
        createRoleIfNotFound("DRIVER", "Driver");
        createRoleIfNotFound("PASSENGER", "Passenger");

        // Initialize Admin User
        if (userRepository.findByEmail("admin@rideshare.com").isEmpty()) {
            Role adminRole = roleRepository.findByRoleName("ADMIN").orElseThrow();

            User admin = User.builder()
                    .firstName("Admin")
                    .lastName("User")
                    .email("admin@rideshare.com")
                    .password(passwordEncoder.encode("admin123")) // Default password
                    .contactNumber("0000000000")
                    .isActive(true)
                    .isApproved(true)
                    .roles(new HashSet<>(Collections.singletonList(adminRole)))
                    .createdAt(LocalDateTime.now())
                    .build();

            userRepository.save(admin);
            System.out.println("Admin user created: admin@rideshare.com / admin123");
        }
    }

    private void createRoleIfNotFound(String roleName, String description) {
        if (roleRepository.findByRoleName(roleName).isEmpty()) {
            Role role = Role.builder()
                    .roleName(roleName)
                    .roleDescription(description)
                    .build();
            roleRepository.save(role);
        }
    }
}
