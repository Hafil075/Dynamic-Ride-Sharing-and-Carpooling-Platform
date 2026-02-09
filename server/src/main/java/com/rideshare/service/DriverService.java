package com.rideshare.service;

import com.rideshare.dto.DtoClasses.DriverApplyRequest;
import com.rideshare.entity.Role;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final UserRepository userRepository;

    @Transactional
    public void submitDriverDetails(String email, DriverApplyRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        com.rideshare.entity.DriverProfile profile = user.getDriverProfile();

        // Handle role upgrade or missing profile
        if (profile == null) {
            if (user.getRole() == Role.PASSENGER) {
                user.setRole(Role.DRIVER);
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

        // Try to find existing vehicle by vehicle number (if modifying) or if list is
        // empty but we want to treat first one as primary
        // For simplicity, if vehicles list is empty, we add. If not, we check if the
        // vehicle number matches any.
        // Or if we are just updating "the" vehicle for a new driver, we might just look
        // at the first one.
        // Let's assume this endpoint is for initial registration mostly.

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
            // If we want to allow updating the 'primary' vehicle even if number changes, we
            // might need ID.
            // But here we don't have vehicle ID in request.
            // Logic: If list is not empty, and we didn't match vehicle number, we probably
            // want to add a new one?
            // OR this endpoint is legacy "submit details" implying single vehicle context.
            // Let's assume we update the first vehicle if it exists, otherwise add.
            // This maintains backward compatibility behavior where there was only 1
            // vehicle.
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
