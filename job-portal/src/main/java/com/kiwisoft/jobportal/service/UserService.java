package com.kiwisoft.jobportal.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.entity.Partner;
import com.kiwisoft.jobportal.entity.Role;
import com.kiwisoft.jobportal.entity.User;

import com.kiwisoft.jobportal.repository.ClientRepository;
import com.kiwisoft.jobportal.repository.PartnerRepository;
import com.kiwisoft.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository repo;

    private final PartnerRepository partnerRepository;

    private final ClientRepository clientRepository;

    // GET ALL USERS
    public List<User> getAllUsers() {

        return repo.findAll();
    }

    // GET USER BY ID
    public User getUserById(UUID id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    // UPDATE USER
    public User updateUser(UUID id, User updatedUser) {

        User user = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setFullName(updatedUser.getFullName());

        return repo.save(user);
    }

    // SOFT DELETE USER
    public String softDeleteUser(UUID id) {

        User user = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setIsActive(false);

        repo.save(user);

        return "User soft deleted successfully";
    }

    // SWITCH PARTNER TO CLIENT
    public String switchPartnerToClient(UUID userId) {

        // FIND USER
        User user = repo.findById(userId)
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

        partner.setIsClient(true);

        partnerRepository.save(partner);

        // CREATE CLIENT
        Client client = new Client();

        client.setName(partner.getName());

        client.setContactEmail(
                partner.getContactEmail());

        client.setContactPhone(
                partner.getContactPhone());

        client.setStatus(Client.Status.active);

        client.setIsPartner(false);

        clientRepository.save(client);

        // UPDATE USER
        user.setRole(Role.CLIENT);

        user.setClient(client);

        user.setPartner(null);

        repo.save(user);

        return "Partner switched to Client successfully";
    }

    // SWITCH CLIENT TO PARTNER
    public String switchClientToPartner(UUID userId) {

        // FIND USER
        User user = repo.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // CHECK ROLE
        if (user.getRole() != Role.CLIENT) {

            return "User is not a client";
        }

        // GET CLIENT
        Client client = user.getClient();

        if (client == null) {

            return "Client details not found";
        }

        // SOFT DELETE CLIENT
        client.setStatus(Client.Status.inactive);

        client.setIsPartner(true);

        clientRepository.save(client);

        // CREATE PARTNER
        Partner partner = new Partner();

        partner.setName(client.getName());

        partner.setContactEmail(
                client.getContactEmail());

        partner.setContactPhone(
                client.getContactPhone());

        partner.setStatus(Partner.Status.active);

        partner.setIsClient(false);

        partnerRepository.save(partner);

        // UPDATE USER
        user.setRole(Role.PARTNER);

        user.setPartner(partner);

        user.setClient(null);

        repo.save(user);

        return "Client switched to Partner successfully";
    }
}