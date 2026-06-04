package com.kiwisoft.jobportal.service;

import java.util.List;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Partner;
import com.kiwisoft.jobportal.entity.Role;
import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.repository.PartnerRepository;
import com.kiwisoft.jobportal.repository.UserRepository;
import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.repository.ClientRepository;
@Service
public class PartnerService {

    @Autowired
    private PartnerRepository partnerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private ClientRepository clientRepository
    ;

    // CREATE PARTNER
    public Partner createPartner(Partner partner) {

        if (partnerRepository.existsByName(partner.getName())) {
            throw new RuntimeException("Partner already exists");
        }

        // SAVE PARTNER
        Partner savedPartner = partnerRepository.save(partner);

        // CREATE USER AUTOMATICALLY
        User user = new User();

        user.setEmail(partner.getContactEmail());

        user.setPassword(passwordEncoder.encode("123456"));

        user.setFullName(partner.getName());

        user.setRole(Role.PARTNER);

        user.setIsActive(true);

        user.setPartner(savedPartner);

        userRepository.save(user);

        return savedPartner;
    }

    // GET ALL PARTNERS
    public List<Partner> getAllPartners() {
        return partnerRepository.findAll();
    }

    // GET PARTNER BY ID
    public Partner getPartnerById(UUID id) {

        return partnerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partner not found"));
    }

    // UPDATE PARTNER
    public Partner updatePartner(UUID id, Partner updatedPartner) {

        Partner partner = getPartnerById(id);

        partner.setName(updatedPartner.getName());
        partner.setContactEmail(updatedPartner.getContactEmail());
        partner.setContactPhone(updatedPartner.getContactPhone());
        partner.setStatus(updatedPartner.getStatus());

        return partnerRepository.save(partner);
    }

    // DELETE PARTNER
    public void deletePartner(UUID id) {

        Partner partner = getPartnerById(id);

        partnerRepository.delete(partner);
    }

    // BLOCK PARTNER
    public Partner blockPartner(UUID id) {

        Partner partner = getPartnerById(id);

        partner.setStatus(Partner.Status.blocked);

        return partnerRepository.save(partner);
    }
    
    public Partner unblockPartner(UUID id) {

        Partner partner =
                getPartnerById(id);

        partner.setStatus(
                Partner.Status.active);

        return partnerRepository.save(
                partner);
    }
    
    public Client convertToClient(UUID partnerId) {

        Partner partner = getPartnerById(partnerId);

        if (Boolean.TRUE.equals(partner.getIsClient())) {

            throw new RuntimeException(
                    "Partner is already a Client");
        }

        Client client = new Client();

        client.setName(
                partner.getName());

        client.setContactEmail(
                partner.getContactEmail());

        client.setContactPhone(
                partner.getContactPhone());

        client.setStatus(
                Client.Status.active);

        client.setIsPartner(true);

        Client savedClient =
                clientRepository.save(client);

        partner.setIsClient(true);

        partnerRepository.save(partner);

        return savedClient;
    }
}