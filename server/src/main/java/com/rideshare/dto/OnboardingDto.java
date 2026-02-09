package com.rideshare.dto;

import lombok.Data;

public class OnboardingDto {

    @Data
    public static class PersonalDetailsDto {
        private String firstName;
        private String lastName;
        private String city;
        private String state;
        private String addressLine1;
        private String addressLine2;
    }

    @Data
    public static class KycDetailsDto {
        private String aadhaarNumber;
        private String panNumber;
        private String phoneNumber;
    }

    @Data
    public static class VehicleDetailsDto {
        private String carMake;
        private String carName; // model
        private String vehicleNumber;
        private String rcNumber;
        private String rcExpiryDate;
    }

    @Data
    public static class OnboardingStatusDto {
        private String status;
        private String role;
    }
}
