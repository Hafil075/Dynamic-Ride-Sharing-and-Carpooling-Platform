package com.rideshare.service;

import com.rideshare.dto.DtoClasses.UpdateUserRequest;
import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.Address;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.AddressRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final AddressRepository addressRepository;

    public UserDto getUserProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return mapToUserDto(user);
    }

    @Transactional
    public UserDto updateUser(String email, UpdateUserRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getName() != null) {
            // Split name into first/last? Or update just first?
            // "Name" in DTO is single string. User has First/Last.
            // Requirement said "Tab 1... First Name, Last Name".
            // If UpdateRequest sends "Full Name", we should split it or just set FirstName.
            // Let's split by space.
            String[] parts = request.getName().split(" ", 2);
            user.setFirstName(parts[0]);
            if (parts.length > 1) {
                user.setLastName(parts[1]);
            }
        }
        if (request.getPhoneNumber() != null) {
            user.setContactNumber(request.getPhoneNumber());
        }
        if (request.getAddress() != null) {
            // Existing address or new?
            Address address = user.getAddress();
            if (address == null) {
                address = Address.builder()
                        .user(user)
                        .addressLine1(request.getAddress())
                        .build();
                addressRepository.save(address); // Cascade might imply user.setAddress(address)
                user.setAddress(address);
                // address.setUser(user); // Done in builder
            } else {
                address.setAddressLine1(request.getAddress());
                // Reset other fields if single string address is provided?
                // Or just update line 1.
            }
        }

        userRepository.save(user);
        return mapToUserDto(user);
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

        String fullAddress = "";
        if (user.getAddress() != null) {
            fullAddress = user.getAddress().getAddressLine1();
            if (user.getAddress().getCity() != null)
                fullAddress += ", " + user.getAddress().getCity();
            if (user.getAddress().getState() != null)
                fullAddress += ", " + user.getAddress().getState();
        }

        String roleName = user.getRoles().isEmpty() ? "UNKNOWN" : user.getRoles().iterator().next().getRoleName();

        return UserDto.builder()
                .id(user.getId())
                .firstName(user.getFirstName()) // DTO has separated names now?
                // Wait, DtoClasses UserDto I updated has firstName/lastName?
                // Step 72: I updated DtoClasses. Let's check `DtoClasses` content in Step 72.
                // Yes: firstName, lastName.
                .lastName(user.getLastName())
                .email(user.getEmail())
                .contactNumber(user.getContactNumber())
                .address(fullAddress)
                .role(roleName)
                .panNumber(panNumber)
                .vehicle(vehicleDto)
                .status(user.getDriverProfile() != null ? user.getDriverProfile().getStatus() : null)
                .isFirstLogin(user.isFirstLogin())
                .build();
    }
}
