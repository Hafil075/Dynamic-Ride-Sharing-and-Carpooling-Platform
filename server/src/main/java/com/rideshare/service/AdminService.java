package com.rideshare.service;

import com.rideshare.dto.DtoClasses.DriverApplicationResponse;
import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.ApplicationStatus;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.DriverProfileRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final DriverProfileRepository driverProfileRepository;

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToUserDto)
                .toList();
    }

    public List<DriverApplicationResponse> getPendingApplications() {
        return driverProfileRepository.findByStatus(ApplicationStatus.PENDING).stream()
                .map(this::mapToApplicationResponse)
                .toList();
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

    private UserDto mapToUserDto(User user) {
        VehicleDto vehicleDto = null;
        String panNumber = null;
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

        // Construct legacy address string
        String fullAddress = user.getAddressLine1();
        if (user.getCity() != null)
            fullAddress += ", " + user.getCity();
        if (user.getState() != null)
            fullAddress += ", " + user.getState();

        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phoneNumber(user.getPhoneNumber())
                .address(fullAddress)
                .role(user.getRole())
                .panNumber(panNumber)
                .vehicle(vehicleDto)
                .status(user.getDriverProfile() != null ? user.getDriverProfile().getStatus() : null)
                .build();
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
                .name(user.getName())
                .email(user.getEmail())
                .phoneNumber(user.getPhoneNumber())
                .panNumber(profile.getPanNumber())
                .vehicle(vehicleDto)
                .status(profile.getStatus())
                .build();
    }
}
