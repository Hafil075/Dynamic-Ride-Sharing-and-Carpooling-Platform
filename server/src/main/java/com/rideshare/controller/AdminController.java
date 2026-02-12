package com.rideshare.controller;

import com.rideshare.dto.DtoClasses.DriverApplicationResponse;
import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @GetMapping("/pending-users")
    public ResponseEntity<List<UserDto>> getPendingUsers() {
        return ResponseEntity.ok(adminService.getPendingUsers());
    }

    @PostMapping("/users/{userId}/approve")
    public ResponseEntity<String> approveUser(@PathVariable Long userId) {
        String generatedPassword = adminService.approveUser(userId);
        return ResponseEntity.ok("User approved successfully! Temporary password: " + generatedPassword);
    }

    @GetMapping("/driver-applications")
    public ResponseEntity<List<DriverApplicationResponse>> getPendingApplications() {
        return ResponseEntity.ok(adminService.getPendingApplications());
    }

    @PostMapping("/driver-applications/{id}/approve")
    public ResponseEntity<String> approveDriver(@PathVariable Long id) {
        adminService.approveDriver(id);
        return ResponseEntity.ok("Driver application approved");
    }

    @PostMapping("/driver-applications/{id}/reject")
    public ResponseEntity<String> rejectDriver(@PathVariable Long id) {
        adminService.rejectDriver(id);
        return ResponseEntity.ok("Driver application rejected");
    }

    @PostMapping("/users/{userId}/block")
    public ResponseEntity<String> blockUser(@PathVariable Long userId) {
        adminService.blockUser(userId);
        return ResponseEntity.ok("User blocked successfully");
    }

    @PostMapping("/users/{userId}/unblock")
    public ResponseEntity<String> unblockUser(@PathVariable Long userId) {
        adminService.unblockUser(userId);
        return ResponseEntity.ok("User unblocked successfully");
    }

    @PostMapping("/users/{userId}/reject")
    public ResponseEntity<String> rejectUser(@PathVariable Long userId) {
        adminService.rejectUser(userId);
        return ResponseEntity.ok("User application rejected");
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/users/{userId}")
    public ResponseEntity<String> deleteUser(@PathVariable Long userId) {
        adminService.deleteUser(userId);
        return ResponseEntity.ok("User deleted successfully");
    }
}
