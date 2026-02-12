package com.rideshare.service;

import com.rideshare.dto.DtoClasses.DriverApplicationResponse;
import com.rideshare.dto.DtoClasses.EducationDetailsDto;
import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.ApplicationStatus;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.DriverProfileRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminService {

    private final UserRepository userRepository;
    private final DriverProfileRepository driverProfileRepository;
    private final PasswordEncoder passwordEncoder;

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToUserDto)
                .collect(Collectors.toList());
    }

    public List<UserDto> getPendingUsers() {
        // Find users where isApproved is false
        return userRepository.findByIsApprovedFalse().stream()
                .map(this::mapToUserDto)
                .collect(Collectors.toList());
    }

    public java.util.List<DriverApplicationResponse> getPendingApplications() {
        return driverProfileRepository.findByStatus(ApplicationStatus.PENDING).stream()
                .map(this::mapToApplicationResponse)
                .collect(Collectors.toList());
    }

    public String approveUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Generate random password
        String randomPassword = java.util.UUID.randomUUID().toString().substring(0, 8);

        System.out.println("\n\n");
        System.out.println("**************************************************");
        System.out.println("*                 USER APPROVED                  *");
        System.out.println("**************************************************");
        System.out.println("*  EMAIL: " + user.getEmail());
        System.out.println("*  PASSWORD: " + randomPassword);
        System.out.println("**************************************************");
        System.out.println("\n\n");

        user.setPassword(passwordEncoder.encode(randomPassword));
        user.setApproved(true);
        user.setActive(true);
        userRepository.save(user);

        return randomPassword;
    }

    public void approveDriver(Long profileId) {
        DriverProfile profile = driverProfileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        profile.setStatus(ApplicationStatus.APPROVED);
        driverProfileRepository.save(profile);
    }

    public void rejectDriver(Long profileId) {
        DriverProfile profile = driverProfileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        profile.setStatus(ApplicationStatus.REJECTED);
        driverProfileRepository.save(profile);
    }

    public void blockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsBlocked(true);
        user.setActive(false);
        userRepository.save(user);
    }

    public void unblockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsBlocked(false);
        // If approved, set active back to true
        if (user.isApproved()) {
            user.setActive(true);
        }
        userRepository.save(user);
    }

    public void rejectUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsRejected(true);
        user.setApproved(false);
        user.setActive(false);
        userRepository.save(user);
    }

    public void deleteUser(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(userId);
    }

    private UserDto mapToUserDto(User user) {
        try {
            VehicleDto vehicleDto = null;
            String panNumber = null;

            // Handle Driver Profile logic if exists
            if (user.getDriverProfile() != null) {
                panNumber = user.getDriverProfile().getPanNumber();
                if (user.getDriverProfile().getVehicles() != null && !user.getDriverProfile().getVehicles().isEmpty()) {
                    Vehicle v = user.getDriverProfile().getVehicles().get(0);
                    vehicleDto = VehicleDto.builder()
                            .id(v.getId())
                            .carName(v.getCarName())
                            .carMake(v.getCarMake())
                            .vehicleNumber(v.getVehicleNumber())
                            .rcNumber(v.getRcNumber())
                            .rcExpiry(v.getRcExpiry() != null ? v.getRcExpiry().toString() : null)
                            .build();
                }
            }

            // Construct address string from Address entity
            String fullAddress = "";
            if (user.getAddress() != null) {
                fullAddress = user.getAddress().getAddressLine1();
                if (user.getAddress().getCity() != null)
                    fullAddress += ", " + user.getAddress().getCity();
                if (user.getAddress().getState() != null)
                    fullAddress += ", " + user.getAddress().getState();
            }

            String roleName = user.getRoles().isEmpty() ? "UNKNOWN" : user.getRoles().iterator().next().getRoleName();

            EducationDetailsDto educationDto = null;
            if (user.getEducationDetails() != null) {
                educationDto = EducationDetailsDto.builder()
                        .tenthMarks(user.getEducationDetails().getTenthMarks())
                        .twelfthMarks(user.getEducationDetails().getTwelfthMarks())
                        .ugMarks(user.getEducationDetails().getUgMarks())
                        .build();
            }

            return UserDto.builder()
                    .id(user.getId())
                    .firstName(user.getFirstName())
                    .lastName(user.getLastName())
                    .email(user.getEmail())
                    .contactNumber(user.getContactNumber())
                    .address(fullAddress)
                    .role(roleName)
                    .panNumber(panNumber)
                    .vehicle(vehicleDto)
                    .education(educationDto)
                    .status(user.getDriverProfile() != null ? user.getDriverProfile().getStatus() : null)
                    .isApproved(user.isApproved())
                    .isFirstLogin(user.isFirstLogin())
                    .isBlocked(Boolean.TRUE.equals(user.getIsBlocked()))
                    .isRejected(Boolean.TRUE.equals(user.getIsRejected()))
                    .createdAt(user.getCreatedAt() != null ? user.getCreatedAt().toString() : null)
                    .lastModifiedAt(user.getLastModifiedAt() != null ? user.getLastModifiedAt().toString() : null)
                    .build();
        } catch (Exception e) {
            System.err.println("Error mapping user ID " + user.getId() + ": " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    private DriverApplicationResponse mapToApplicationResponse(DriverProfile profile) {
        User user = profile.getUser();
        VehicleDto vehicleDto = null;
        if (profile.getVehicles() != null && !profile.getVehicles().isEmpty()) {
            Vehicle v = profile.getVehicles().get(0);
            vehicleDto = VehicleDto.builder()
                    .id(v.getId())
                    .carName(v.getCarName())
                    .carMake(v.getCarMake())
                    .vehicleNumber(v.getVehicleNumber())
                    .rcNumber(v.getRcNumber())
                    .rcExpiry(v.getRcExpiry() != null ? v.getRcExpiry().toString() : null)
                    .build();
        }

        return DriverApplicationResponse.builder()
                .applicationId(profile.getId())
                .userId(user.getId())
                .name(user.getFirstName() + " " + user.getLastName())
                .email(user.getEmail())
                .phoneNumber(user.getContactNumber())
                .panNumber(profile.getPanNumber())
                .vehicle(vehicleDto)
                .status(profile.getStatus())
                .build();
    }
}
