package com.rideshare.controller;

import com.rideshare.dto.DtoClasses.UserDto;
import com.rideshare.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication) {
        return ResponseEntity.ok(userService.getUserProfile(authentication.getName()));
    }

    @org.springframework.web.bind.annotation.PutMapping("/me")
    public ResponseEntity<UserDto> updateCurrentUser(Authentication authentication,
            @org.springframework.web.bind.annotation.RequestBody com.rideshare.dto.DtoClasses.UpdateUserRequest request) {
        return ResponseEntity.ok(userService.updateUser(authentication.getName(), request));
    }
}
