package com.rideshare.service;

import com.rideshare.dto.DtoClasses.DriverApplyRequest;
import com.rideshare.entity.Role;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.RoleRepository;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Transactional
    public void submitDriverDetails(String email, DriverApplyRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        com.rideshare.entity.DriverProfile profile = user.getDriverProfile();

        // Handle role upgrade or missing profile
        if (profile == null) {
            // Check if user has driver role
            boolean isDriver = user.getRoles().stream().anyMatch(r -> r.getRoleName().equals("DRIVER"));

            if (!isDriver) {
                // Upgrade to driver
                Role driverRole = roleRepository.findByRoleName("DRIVER")
                        .orElseThrow(() -> new RuntimeException("Role DRIVER not found"));
                user.addRole(driverRole);
            }

            profile = com.rideshare.entity.DriverProfile.builder()
                    .user(user)
                    .status(com.rideshare.entity.ApplicationStatus.INCOMPLETE)
                    .build();
            user.setDriverProfile(profile);
        }

        // Update PAN number
        if (request.getPanNumber() != null) {
            profile.setPanNumber(request.getPanNumber());
        }

        // Create or Update Vehicle
        java.util.List<Vehicle> vehicles = profile.getVehicles();
        Vehicle vehicle = null;

        if (vehicles == null) {
            vehicles = new java.util.ArrayList<>();
            profile.setVehicles(vehicles);
        }

        // Check if vehicle with same number exists in profile
        java.util.Optional<Vehicle> existingVehicle = vehicles.stream()
                .filter(v -> v.getVehicleNumber().equals(request.getVehicleNumber()))
                .findFirst();

        if (existingVehicle.isPresent()) {
            vehicle = existingVehicle.get();
        } else if (!vehicles.isEmpty()) {
            vehicle = vehicles.get(0);
        }

        if (vehicle == null) {
            vehicle = Vehicle.builder()
                    .carName(request.getCarName())
                    .carMake(request.getCarMake())
                    .vehicleNumber(request.getVehicleNumber())
                    .rcNumber(request.getRcNumber())
                    .rcExpiry(LocalDate.parse(request.getRcExpiry()))
                    .driverProfile(profile)
                    .build();
            vehicles.add(vehicle); // Add to list (cascade persist)
        } else {
            vehicle.setCarName(request.getCarName());
            vehicle.setCarMake(request.getCarMake());
            vehicle.setVehicleNumber(request.getVehicleNumber());
            vehicle.setRcNumber(request.getRcNumber());
            vehicle.setRcExpiry(LocalDate.parse(request.getRcExpiry()));
        }

        profile.setStatus(com.rideshare.entity.ApplicationStatus.PENDING);
        userRepository.save(user);
    }
}
