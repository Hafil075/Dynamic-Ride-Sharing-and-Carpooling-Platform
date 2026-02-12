package com.rideshare.dto;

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
        // Tab 1: Personal
        private String firstName;
        private String lastName;
        private String email;
        private String contactNumber;
        private String role; // "DRIVER" or "PASSENGER"

        // Tab 2: Address
        private String addressLine1;
        private String addressLine2;
        private String city;
        private String state;
        private String pincode;

        // Tab 3: Education
        private String tenthMarks;
        private String twelfthMarks;
        private String ugMarks;

        // Tab 4: Documents
        private String documentType; // "AADHAAR" or "PAN"
        private String documentNumber;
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
    public static class UpdatePasswordRequest {
        private String oldPassword;
        private String newPassword;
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
        private String role; // Return role to frontend
        private boolean isFirstLogin;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class ChangePasswordRequest {
        private String newPassword;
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
    public static class EducationDetailsDto {
        private String tenthMarks;
        private String twelfthMarks;
        private String ugMarks;
    }

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class UserDto {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;
        private String contactNumber;
        private String role;
        private String address;
        private String panNumber;
        private VehicleDto vehicle;
        private EducationDetailsDto education;
        private com.rideshare.entity.ApplicationStatus status;
        private boolean isApproved;
        private boolean isFirstLogin;
        private boolean isBlocked;
        private boolean isRejected;
        private String createdAt;
        private String lastModifiedAt;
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
