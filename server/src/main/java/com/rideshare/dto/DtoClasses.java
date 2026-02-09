package com.rideshare.dto;

import com.rideshare.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

public class DtoClasses {

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private String phoneNumber;
        private String address;
        private Role role; // PASSENGER or DRIVER
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class UpdateUserRequest {
        private String name;
        private String phoneNumber;
        private String address;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class AuthResponse {
        private String token;
        private String message;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class DriverApplyRequest {
        private String panNumber;
        private String carName;
        private String carMake;
        private String vehicleNumber;
        private String rcNumber;
        private String rcExpiry; // Format: YYYY-MM-DD
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class VehicleDto {
        private Long id;
        private String carName;
        private String carMake;
        private String vehicleNumber;
        private String rcNumber;
        private String rcExpiry;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private String phoneNumber;
        private String address;
        private Role role;
        private String panNumber;
        private VehicleDto vehicle;
        private com.rideshare.entity.ApplicationStatus status;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class DriverApplicationResponse {
        private Long applicationId;
        private Long userId;
        private String name;
        private String email;
        private String phoneNumber;
        private String panNumber;
        private VehicleDto vehicle;
        private com.rideshare.entity.ApplicationStatus status;
    }
}
