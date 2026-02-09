package com.rideshare.controller;

import com.rideshare.dto.DtoClasses.DriverApplyRequest;
import com.rideshare.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/driver")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @PostMapping("/submit-details")
    public ResponseEntity<String> submitDriverDetails(@RequestBody DriverApplyRequest request,
            Authentication authentication) {
        driverService.submitDriverDetails(authentication.getName(), request);
        return ResponseEntity.ok("Driver details submitted successfully. Status: PENDING");
    }
}
