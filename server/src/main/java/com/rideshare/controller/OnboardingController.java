package com.rideshare.controller;

import com.rideshare.dto.OnboardingDto;
import com.rideshare.entity.OnboardingStatus;
import com.rideshare.service.OnboardingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
// Providing a base path might be safer, but plan said /users/me/...
// If I use /users/me, it might conflict with existing UserController if any.
// I'll use separate paths or check if UserController exists.
// Plan: POST /users/me/personal-details
// I'll stick to plan.
public class OnboardingController {

    private final OnboardingService onboardingService;

    // Helper to get current user email
    private String getCurrentUserEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {
            return ((UserDetails) authentication.getPrincipal()).getUsername();
        }
        if (authentication != null) {
            return authentication.getName();
        }
        throw new RuntimeException("User not authenticated");
    }

    @PostMapping("/users/me/personal-details")
    public ResponseEntity<String> savePersonalDetails(@RequestBody OnboardingDto.PersonalDetailsDto dto) {
        try {
            System.out.println("Received personal details request for: " + getCurrentUserEmail());
            onboardingService.savePersonalDetails(getCurrentUserEmail(), dto);
            return ResponseEntity.ok("Personal details saved successfully");
        } catch (Exception e) {
            e.printStackTrace(); // Log to console
            throw e; // Re-throw to let Spring handle it (returns 500)
        }
    }

    @PostMapping("/users/me/kyc-details")
    public ResponseEntity<String> saveKycDetails(@RequestBody OnboardingDto.KycDetailsDto dto) {
        onboardingService.saveKycDetails(getCurrentUserEmail(), dto);
        return ResponseEntity.ok("KYC details saved successfully");
    }

    @PostMapping("/drivers/me/vehicle-details")
    public ResponseEntity<String> saveVehicleDetails(@RequestBody OnboardingDto.VehicleDetailsDto dto) {
        onboardingService.saveVehicleDetails(getCurrentUserEmail(), dto);
        return ResponseEntity.ok("Vehicle details saved successfully");
    }

    @GetMapping("/users/me/onboarding-status")
    public ResponseEntity<OnboardingStatus> getOnboardingStatus() {
        return ResponseEntity.ok(onboardingService.getOnboardingStatus(getCurrentUserEmail()));
    }

    @PostMapping("/users/me/complete-onboarding")
    public ResponseEntity<String> completeOnboarding() {
        onboardingService.completeOnboarding(getCurrentUserEmail());
        return ResponseEntity.ok("Onboarding completed");
    }
}
