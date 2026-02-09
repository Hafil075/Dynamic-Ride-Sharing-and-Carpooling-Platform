package com.rideshare.controller;

import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    @org.springframework.web.bind.annotation.GetMapping
    public ResponseEntity<java.util.List<VehicleDto>> getVehicles(Authentication authentication) {
        System.out.println("Fetching vehicles for user: " + authentication.getName());
        java.util.List<com.rideshare.entity.Vehicle> vehicles = vehicleService.getVehicles(authentication.getName());
        System.out.println("Found " + vehicles.size() + " vehicles");
        java.util.List<VehicleDto> vehicleDtos = vehicles.stream()
                .map(v -> VehicleDto.builder()
                        .id(v.getId())
                        .carName(v.getCarName())
                        .carMake(v.getCarMake())
                        .vehicleNumber(v.getVehicleNumber())
                        .rcNumber(v.getRcNumber())
                        .rcExpiry(v.getRcExpiry().toString())
                        // We might need ID in DTO for editing
                        .build())
                .toList();
        return ResponseEntity.ok(vehicleDtos);
    }

    @PostMapping
    public ResponseEntity<String> addVehicle(@RequestBody VehicleDto vehicleDto, Authentication authentication) {
        System.out.println("Adding vehicle for user: " + authentication.getName());
        try {
            vehicleService.addVehicle(authentication.getName(), vehicleDto);
            return ResponseEntity.ok("Vehicle added successfully");
        } catch (Exception e) {
            e.printStackTrace();
            throw e;
        }
    }

    @org.springframework.web.bind.annotation.PutMapping("/{id}")
    public ResponseEntity<String> updateVehicle(@org.springframework.web.bind.annotation.PathVariable Long id,
            @RequestBody VehicleDto vehicleDto, Authentication authentication) {
        vehicleService.updateVehicle(id, authentication.getName(), vehicleDto);
        return ResponseEntity.ok("Vehicle updated successfully");
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVehicle(@org.springframework.web.bind.annotation.PathVariable Long id,
            Authentication authentication) {
        vehicleService.deleteVehicle(id, authentication.getName());
        return ResponseEntity.ok("Vehicle deleted successfully");
    }
}
