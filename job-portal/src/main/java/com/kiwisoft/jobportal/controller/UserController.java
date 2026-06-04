package com.kiwisoft.jobportal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    // GET ALL USERS
    @GetMapping
    public List<User> getAllUsers() {

        return userService.getAllUsers();
    }

    // GET USER BY ID
    @GetMapping("/{id}")
    public User getUserById(@PathVariable UUID id) {

        return userService.getUserById(id);
    }

    // UPDATE USER
    @PutMapping("/{id}")
    public User updateUser(
            @PathVariable UUID id,
            @RequestBody User updatedUser) {

        return userService.updateUser(id, updatedUser);
    }

    // SOFT DELETE USER
    @DeleteMapping("/{id}")
    public String softDeleteUser(@PathVariable UUID id) {

        return userService.softDeleteUser(id);
    }

    // SWITCH PARTNER TO CLIENT
    @PostMapping("/switch-partner-to-client/{userId}")
    public String switchPartnerToClient(
            @PathVariable UUID userId) {

        return userService.switchPartnerToClient(userId);
    }

    // SWITCH CLIENT TO PARTNER
    @PostMapping("/switch-client-to-partner/{userId}")
    public String switchClientToPartner(
            @PathVariable UUID userId) {

        return userService.switchClientToPartner(userId);
    }
}