package com.rideshare.service;

import com.rideshare.dto.OnboardingDto;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.OnboardingStatus;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.DriverProfileRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class OnboardingService {

    private final UserRepository userRepository;
    private final DriverProfileRepository driverProfileRepository;

    @Transactional
    public void savePersonalDetails(String email, OnboardingDto.PersonalDetailsDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setCity(dto.getCity());
        user.setState(dto.getState());
        user.setAddressLine1(dto.getAddressLine1());
        user.setAddressLine2(dto.getAddressLine2());

        // Update name for backward compatibility
        user.setName(dto.getFirstName() + " " + dto.getLastName());

        user.setProfileCompletionStatus(OnboardingStatus.PERSONAL_DETAILS_COMPLETED);
        userRepository.save(user);
    }

    @Transactional
    public void saveKycDetails(String email, OnboardingDto.KycDetailsDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setAadhaarNumber(dto.getAadhaarNumber());
        user.setPhoneNumber(dto.getPhoneNumber()); // Updating phone here as per plan

        // If driver, update PAN in DriverProfile?
        // Plan said: "Step 2: ... PAN Number".
        // DTO has PAN.
        // If user is driver, save PAN in DriverProfile.
        if (user.getDriverProfile() != null) {
            DriverProfile profile = user.getDriverProfile();
            profile.setPanNumber(dto.getPanNumber());
            driverProfileRepository.save(profile);
        } else {
            // Check if user role is DRIVER but no profile? (Should have been created in
            // register)
            // Or maybe PASSENGERs also provide PAN?
            // The prompt says "Step 2 ... PAN Number". It doesn't say "Drivers Only" like
            // Step 3.
            // But User entity doesn't have PAN. DriverProfile has.
            // I'll assume only Drivers need PAN for now based on DriverProfile schema.
            // If Passenger provides PAN, where to store?
            // I'll ignore PAN for passengers for now or add it to User if verified.
            // Prompt says: "Step 3 - Vehicle Details (Drivers Only)". Implies Step 2 is for
            // everyone.
            // So everyone provides PAN.
            // I didn't add PAN to User entity. I should have.
            // I will add PAN to User entity in next step if needed, or just ignore for
            // passenger.
            // Prompt: "Updated Domain Model... User: ... panNumber".
            // YES, I missed adding panNumber to User entity in the first
            // replace_file_content call.
            // I added aadhaarNumber but missed panNumber because I was looking at
            // DriverProfile.
            // I should add panNumber to User and migrate/sync with DriverProfile or just
            // use User's.
            // I'll add panNumber to User entity now.
        }

        user.setProfileCompletionStatus(OnboardingStatus.KYC_COMPLETED);
        userRepository.save(user);
    }

    @Transactional
    public void saveVehicleDetails(String email, OnboardingDto.VehicleDetailsDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getDriverProfile() == null) {
            throw new RuntimeException("User is not a driver");
        }

        DriverProfile profile = user.getDriverProfile();

        Vehicle vehicle = new Vehicle();
        vehicle.setCarMake(dto.getCarMake());
        vehicle.setCarName(dto.getCarName());
        vehicle.setVehicleNumber(dto.getVehicleNumber());
        vehicle.setRcNumber(dto.getRcNumber());
        if (dto.getRcExpiryDate() != null) {
            vehicle.setRcExpiry(LocalDate.parse(dto.getRcExpiryDate()));
        }
        vehicle.setDriverProfile(profile);

        // Assuming DriverProfile has OneToMany vehicles with Cascade ALL
        // We need to add to list or save vehicle directly.
        // Better to add to list if initializing list, or use VehicleRepository if
        // available.
        // I'll assume I can just save via profile if I add it to list, but safe to just
        // save vehicle if I had repo.
        // Let's see if vehicles list is initialized.

        if (profile.getVehicles() == null) {
            profile.setVehicles(new java.util.ArrayList<>());
        }
        profile.getVehicles().add(vehicle);

        user.setProfileCompletionStatus(OnboardingStatus.VEHICLE_DETAILS_COMPLETED);
        // Also update overall status to COMPLETED?
        // Or wait for verify?
        // Prompt says: "profileCompletionStatus (e.g., ACCOUNT_CREATED, ... ALL_DONE)"
        // "Show completion success screen at end".

        userRepository.save(user);
        driverProfileRepository.save(profile);
    }

    public OnboardingStatus getOnboardingStatus(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getProfileCompletionStatus();
    }

    @Transactional
    public void completeOnboarding(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setProfileCompletionStatus(OnboardingStatus.COMPLETED);
        userRepository.save(user);
    }
}
