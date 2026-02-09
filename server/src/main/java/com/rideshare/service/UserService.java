package com.rideshare.service;

import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserDto updateUser(String email, com.rideshare.dto.DtoClasses.UpdateUserRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getName() != null)
            user.setName(request.getName());
        if (request.getPhoneNumber() != null)
            user.setPhoneNumber(request.getPhoneNumber());
        if (request.getAddress() != null)
            user.setAddressLine1(request.getAddress()); // Mapping legacy address to addressLine1

        User updatedUser = userRepository.save(user);
        return mapToDto(updatedUser);
    }

    public UserDto getUserProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToDto(user);
    }

    public UserDto mapToDto(User user) {
        VehicleDto vehicleDto = null;
        String panNumber = null;

        if (user.getDriverProfile() != null) {
            com.rideshare.entity.DriverProfile profile = user.getDriverProfile();
            panNumber = profile.getPanNumber();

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
                .panNumber(panNumber != null ? panNumber : user.getAadhaarNumber()) // showing aadhaar if pan null? no,
                                                                                    // dto says panNumber.
                // UserDto has panNumber. User entity now implies panNumber might be relevant or
                // not.
                // Let's stick to what was there.
                .vehicle(vehicleDto)
                .status(user.getDriverProfile() != null ? user.getDriverProfile().getStatus() : null)
                .build();
    }
}
