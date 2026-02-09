package com.rideshare.service;

import com.rideshare.dto.DtoClasses.VehicleDto;
import com.rideshare.entity.DriverProfile;
import com.rideshare.entity.User;
import com.rideshare.entity.Vehicle;
import com.rideshare.repository.DriverProfileRepository;
import com.rideshare.repository.UserRepository;
import com.rideshare.repository.VehicleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class VehicleServiceTest {

    @Mock
    private VehicleRepository vehicleRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private DriverProfileRepository driverProfileRepository;

    @InjectMocks
    private VehicleService vehicleService;

    private User user;
    private DriverProfile driverProfile;
    private VehicleDto vehicleDto;

    @BeforeEach
    void setUp() {
        user = User.builder()
                .id(1L)
                .email("driver@example.com")
                .name("Driver")
                .build();

        driverProfile = DriverProfile.builder()
                .id(1L)
                .user(user)
                .build();

        user.setDriverProfile(driverProfile);

        vehicleDto = VehicleDto.builder()
                .carName("Toyota Prius")
                .carMake("Toyota")
                .vehicleNumber("KA-01-AB-1234")
                .rcNumber("RC123456789")
                .rcExpiry("2030-01-01")
                .build();
    }

    @Test
    void addVehicle_Success() {
        when(userRepository.findByEmail("driver@example.com")).thenReturn(Optional.of(user));
        when(vehicleRepository.existsByVehicleNumber(vehicleDto.getVehicleNumber())).thenReturn(false);
        when(vehicleRepository.existsByRcNumber(vehicleDto.getRcNumber())).thenReturn(false);
        when(vehicleRepository.save(any(Vehicle.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Vehicle savedVehicle = vehicleService.addVehicle("driver@example.com", vehicleDto);

        assertNotNull(savedVehicle);
        assertEquals(vehicleDto.getVehicleNumber(), savedVehicle.getVehicleNumber());
        verify(vehicleRepository, times(1)).save(any(Vehicle.class));
    }

    @Test
    void addVehicle_UserNotFound() {
        when(userRepository.findByEmail("driver@example.com")).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> vehicleService.addVehicle("driver@example.com", vehicleDto));
        verify(vehicleRepository, never()).save(any(Vehicle.class));
    }

    @Test
    void addVehicle_NoDriverProfile() {
        user.setDriverProfile(null);
        when(userRepository.findByEmail("driver@example.com")).thenReturn(Optional.of(user));

        assertThrows(RuntimeException.class, () -> vehicleService.addVehicle("driver@example.com", vehicleDto));
        verify(vehicleRepository, never()).save(any(Vehicle.class));
    }

    @Test
    void addVehicle_DuplicateVehicleNumber() {
        when(userRepository.findByEmail("driver@example.com")).thenReturn(Optional.of(user));
        when(vehicleRepository.existsByVehicleNumber(vehicleDto.getVehicleNumber())).thenReturn(true);

        assertThrows(RuntimeException.class, () -> vehicleService.addVehicle("driver@example.com", vehicleDto));
        verify(vehicleRepository, never()).save(any(Vehicle.class));
    }
}
