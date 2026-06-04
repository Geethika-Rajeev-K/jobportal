package com.kiwisoft.jobportal.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Role;
import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {


    private final UserRepository repo;

    
    private final PasswordEncoder passwordEncoder;

    public String createPartner(User user) {

        if (repo.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists";
        }

        user.setRole(Role.PARTNER);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setIsActive(true);

        repo.save(user);

        return "Partner created successfully";
    }

    public String createClient(User user) {

        if (repo.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists";
        }

        user.setRole(Role.CLIENT);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setIsActive(true);

        repo.save(user);

        return "Client created successfully";
    }
}