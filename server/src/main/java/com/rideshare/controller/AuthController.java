package com.rideshare.controller;

import com.rideshare.dto.DtoClasses.AuthResponse;
import com.rideshare.dto.DtoClasses.LoginRequest;
import com.rideshare.dto.DtoClasses.RegisterRequest;
import com.rideshare.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody com.rideshare.dto.DtoClasses.ChangePasswordRequest request,
            java.security.Principal principal) {
        authService.changePassword(principal.getName(), request.getNewPassword());
        return ResponseEntity.ok("Password changed successfully");
    }

    @PostMapping("/update-password")
    public ResponseEntity<String> updatePassword(
            @RequestBody com.rideshare.dto.DtoClasses.UpdatePasswordRequest request,
            java.security.Principal principal) {
        authService.updatePassword(principal.getName(), request.getOldPassword(), request.getNewPassword());
        return ResponseEntity.ok("Password updated successfully");
    }
}
