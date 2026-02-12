package com.rideshare.service;

import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.DriverProfileRepository;
import com.rideshare.repository.UserRepository;
import com.rideshare.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final UserRepository userRepository;
    private final DriverProfileRepository driverProfileRepository;

    public List<Vehicle> getVehicles(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getDriverProfile() == null) {
            return List.of();
        }
        return user.getDriverProfile().getVehicles();
    }

    @Transactional
    public void addVehicle(String email, VehicleDto vehicleDto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DriverProfile profile = user.getDriverProfile();
        if (profile == null) {
            throw new RuntimeException("User is not a driver");
        }

        Vehicle vehicle = Vehicle.builder()
                .carName(vehicleDto.getCarName())
                .carMake(vehicleDto.getCarMake())
                .vehicleNumber(vehicleDto.getVehicleNumber())
                .rcNumber(vehicleDto.getRcNumber())
                .rcExpiry(vehicleDto.getRcExpiry() != null ? LocalDate.parse(vehicleDto.getRcExpiry()) : null)
                .driverProfile(profile)
                .build();

        // If explicitly saving via repository
        // vehicleRepository.save(vehicle);

        // Or if relying on list cascade (but we need to ensure list is initialized)
        if (profile.getVehicles() == null) {
            profile.setVehicles(new java.util.ArrayList<>());
        }
        profile.getVehicles().add(vehicle);

        driverProfileRepository.save(profile); // Cascade update
    }

    @Transactional
    public void updateVehicle(Long id, String email, VehicleDto vehicleDto) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        // Verify ownership
        if (!vehicle.getDriverProfile().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        vehicle.setCarName(vehicleDto.getCarName());
        vehicle.setCarMake(vehicleDto.getCarMake());
        vehicle.setVehicleNumber(vehicleDto.getVehicleNumber());
        vehicle.setRcNumber(vehicleDto.getRcNumber());
        if (vehicleDto.getRcExpiry() != null) {
            vehicle.setRcExpiry(LocalDate.parse(vehicleDto.getRcExpiry()));
        }

        vehicleRepository.save(vehicle);
    }

    @Transactional
    public void deleteVehicle(Long id, String email) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        if (!vehicle.getDriverProfile().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        vehicleRepository.delete(vehicle);
    }
}
