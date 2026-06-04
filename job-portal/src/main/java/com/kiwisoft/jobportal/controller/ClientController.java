package com.kiwisoft.jobportal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.entity.Job;
import com.kiwisoft.jobportal.service.ClientService;
import com.kiwisoft.jobportal.service.JobService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/clients")
public class ClientController {

    private final ClientService clientService;

    private final JobService jobService;

    // Create Client
    @PostMapping
    public Client createClient(@RequestBody Client client) {

        return clientService.createClient(client);
    }

    // Get All Clients
    @GetMapping
    public List<Client> getAllClients() {

        return clientService.getAllClients();
    }

    // Get Client By ID
    @GetMapping("/{id}")
    public Client getClientById(@PathVariable UUID id) {

        return clientService.getClientById(id);
    }

    // Update Client
    @PutMapping("/{id}")
    public Client updateClient(
            @PathVariable UUID id,
            @RequestBody Client client) {

        return clientService.updateClient(id, client);
    }

    // Delete Client
    @DeleteMapping("/{id}")
    public String deleteClient(@PathVariable UUID id) {

        clientService.deleteClient(id);

        return "Client deleted successfully";
    }
    
    @PostMapping("/{id}/unblock")
    public Client unblockClient(
            @PathVariable UUID id) {

        return clientService.unblockClient(id);
    }

    // GET CLIENT POSTED JOBS
    @GetMapping("/{id}/jobs")
    public List<Job> getClientJobs(
            @PathVariable UUID id) {

        return jobService.getJobsByClient(id);
    }

    // Client Hiring Status
    @GetMapping("/{id}/stats")
    public String getClientStats(@PathVariable UUID id) {

        Client client = clientService.getClientById(id);

        return client.getName();
    }
}