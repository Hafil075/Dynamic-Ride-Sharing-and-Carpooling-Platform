package com.rideshare.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "VEHICLES")
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Long id;

    @Column(name = "CAR_NAME")
    private String carName;

    @Column(name = "CAR_MAKE")
    private String carMake;

    @Column(name = "VEHICLE_NUMBER", unique = true)
    private String vehicleNumber;

    @Column(name = "RC_NUMBER", unique = true)
    private String rcNumber;

    @Column(name = "RC_EXPIRY")
    private LocalDate rcExpiry;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "DRIVER_PROFILE_ID", referencedColumnName = "ID")
    @lombok.ToString.Exclude
    @lombok.EqualsAndHashCode.Exclude
    private DriverProfile driverProfile;
}
