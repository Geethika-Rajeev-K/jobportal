package com.kiwisoft.jobportal.controller;

import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.entity.Partner;
import com.kiwisoft.jobportal.entity.Role;
import com.kiwisoft.jobportal.entity.User;

import com.kiwisoft.jobportal.repository.ClientRepository;
import com.kiwisoft.jobportal.repository.PartnerRepository;
import com.kiwisoft.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final UserRepository userRepository;

    private final PartnerRepository partnerRepository;

    private final ClientRepository clientRepository;

    private final PasswordEncoder passwordEncoder;

  
 // CREATE PARTNER
    @PostMapping("/create-partner")
    public String createPartner(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists";
        }

        // CREATE PARTNER ENTITY
        Partner partner = new Partner();

        partner.setName(user.getFullName());

        partner.setContactEmail(user.getEmail());
        partner.setContactPhone(user.getContactPhone());

        partner.setStatus(Partner.Status.active);

        partnerRepository.save(partner);

        // CREATE USER
        user.setRole(Role.PARTNER);

        user.setPassword(
                passwordEncoder.encode(user.getPassword()));

        user.setIsActive(true);

        user.setPartner(partner);

        userRepository.save(user);

        return "Partner created successfully";
    }

    
 // CREATE CLIENT
    @PostMapping("/create-client")
    public String createClient(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists";
        }

        // CREATE CLIENT ENTITY
        Client client = new Client();

        client.setName(user.getFullName());

        client.setContactEmail(user.getEmail());

        client.setStatus(Client.Status.active);

        clientRepository.save(client);

        // CREATE USER
        user.setRole(Role.CLIENT);

        user.setPassword(
                passwordEncoder.encode(user.getPassword()));

        user.setIsActive(true);

        user.setClient(client);

        userRepository.save(user);

        return "Client created successfully";
    }

    // SWITCH PARTNER TO CLIENT
    @PostMapping("/switch-partner-to-client/{userId}")
    public String switchPartnerToClient(
            @PathVariable UUID userId) {

        // FIND USER
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // CHECK ROLE
        if (user.getRole() != Role.PARTNER) {
            return "User is not a partner";
        }

        // GET PARTNER
        Partner partner = user.getPartner();

        if (partner == null) {
            return "Partner details not found";
        }

        // SOFT DELETE PARTNER
        partner.setStatus(Partner.Status.inactive);

        partnerRepository.save(partner);

        // CREATE CLIENT
        Client client = new Client();

        client.setName(partner.getName());

        client.setContactEmail(
                partner.getContactEmail());

        client.setContactPhone(
                partner.getContactPhone());

        client.setStatus(Client.Status.active);

        clientRepository.save(client);

        // UPDATE USER
        user.setRole(Role.CLIENT);

        user.setClient(client);

        user.setPartner(null);

        userRepository.save(user);

        return "Partner switched to Client successfully";
    }
}