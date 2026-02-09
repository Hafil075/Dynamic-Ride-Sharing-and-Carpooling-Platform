package com.rideshare.repository;

import com.rideshare.entity.ApplicationStatus;
import com.rideshare.entity.DriverProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DriverProfileRepository extends JpaRepository<DriverProfile, Long> {
    List<DriverProfile> findByStatus(ApplicationStatus status);

    boolean existsByPanNumber(String panNumber);
}
