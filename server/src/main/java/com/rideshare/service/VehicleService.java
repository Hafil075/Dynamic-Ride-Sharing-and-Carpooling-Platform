package com.rideshare.service;

import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.UserRepository;
import com.rideshare.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public java.util.List<Vehicle> getVehicles(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DriverProfile profile = user.getDriverProfile();
        if (profile == null) {
            return java.util.Collections.emptyList();
        }
        return profile.getVehicles();
    }

    @Transactional
    public Vehicle addVehicle(String userEmail, VehicleDto vehicleDto) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DriverProfile profile = user.getDriverProfile();
        if (profile == null) {
            throw new RuntimeException("User does not have a driver profile. Please register as a driver first.");
        }

        // Validations
        if (vehicleRepository.existsByVehicleNumber(vehicleDto.getVehicleNumber())) {
            throw new RuntimeException("Vehicle number already registered");
        }
        if (vehicleRepository.existsByRcNumber(vehicleDto.getRcNumber())) {
            throw new RuntimeException("RC Number already registered");
        }

        Vehicle vehicle = Vehicle.builder()
                .carName(vehicleDto.getCarName())
                .carMake(vehicleDto.getCarMake())
                .vehicleNumber(vehicleDto.getVehicleNumber())
                .rcNumber(vehicleDto.getRcNumber())
                .rcExpiry(LocalDate.parse(vehicleDto.getRcExpiry()))
                .driverProfile(profile)
                .build();

        return vehicleRepository.save(vehicle);
    }

    @Transactional
    public Vehicle updateVehicle(Long vehicleId, String userEmail, VehicleDto vehicleDto) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        if (!vehicle.getDriverProfile().getUser().getEmail().equals(userEmail)) {
            throw new RuntimeException("Unauthorized to update this vehicle");
        }

        // Check for duplicates only if values are changing
        if (!vehicle.getVehicleNumber().equals(vehicleDto.getVehicleNumber()) &&
                vehicleRepository.existsByVehicleNumber(vehicleDto.getVehicleNumber())) {
            throw new RuntimeException("Vehicle number already registered");
        }
        if (!vehicle.getRcNumber().equals(vehicleDto.getRcNumber()) &&
                vehicleRepository.existsByRcNumber(vehicleDto.getRcNumber())) {
            throw new RuntimeException("RC Number already registered");
        }

        vehicle.setCarName(vehicleDto.getCarName());
        vehicle.setCarMake(vehicleDto.getCarMake());
        vehicle.setVehicleNumber(vehicleDto.getVehicleNumber());
        vehicle.setRcNumber(vehicleDto.getRcNumber());
        vehicle.setRcExpiry(LocalDate.parse(vehicleDto.getRcExpiry()));

        return vehicleRepository.save(vehicle);
    }

    @Transactional
    public void deleteVehicle(Long vehicleId, String userEmail) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        if (!vehicle.getDriverProfile().getUser().getEmail().equals(userEmail)) {
            throw new RuntimeException("Unauthorized to delete this vehicle");
        }

        vehicleRepository.delete(vehicle);
    }
}
