package com.kiwisoft.jobportal.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.repository.ClientRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ClientService {

   
    private final ClientRepository clientRepository;

    // Create Client
    public Client createClient(Client client) {

        if (clientRepository.existsByName(client.getName())) {
            throw new RuntimeException("Client already exists");
        }

        return clientRepository.save(client);
    }

    // Get All Clients
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    // Get Client By ID
    public Client getClientById(UUID id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found"));
    }

    // Update Client
    public Client updateClient(UUID id, Client updatedClient) {

        Client client = getClientById(id);

        client.setName(updatedClient.getName());
        client.setContactEmail(updatedClient.getContactEmail());
        client.setContactPhone(updatedClient.getContactPhone());
        client.setStatus(updatedClient.getStatus());

        return clientRepository.save(client);
    }

 // SOFT DELETE CLIENT
    public void deleteClient(UUID id) {

        Client client = getClientById(id);

        client.setStatus(Client.Status.inactive);

        clientRepository.save(client);
    }
    
    public Client unblockClient(UUID id) {

        Client client = getClientById(id);

        client.setStatus(Client.Status.active);

        return clientRepository.save(client);
    }
}
