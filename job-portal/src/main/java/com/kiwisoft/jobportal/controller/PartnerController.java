package com.kiwisoft.jobportal.controller;

import java.util.List;

import java.util.UUID;


import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Partner;

import com.kiwisoft.jobportal.service.PartnerService;

import lombok.RequiredArgsConstructor;
import com.kiwisoft.jobportal.entity.Client;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/partners")
public class PartnerController {

    
    private final PartnerService partnerService;

    // Create Partner
    @PostMapping
    public Partner createPartner(@RequestBody Partner partner) {
        return partnerService.createPartner(partner);
    }

    // Get All Partners
    @GetMapping
    public List<Partner> getAllPartners() {
        return partnerService.getAllPartners();
    }

    // Get Partner By ID
    @GetMapping("/{id}")
    public Partner getPartnerById(@PathVariable UUID id) {
        return partnerService.getPartnerById(id);
    }

    // Update Partner
    @PutMapping("/{id}")
    public Partner updatePartner(
            @PathVariable UUID id,
            @RequestBody Partner partner) {

    	return partnerService.updatePartner(id, partner);
    }

    // Delete Partner
    @DeleteMapping("/{id}")
    public String deletePartner(@PathVariable UUID id) {

        partnerService.deletePartner(id);

        return "Partner deleted successfully";
    }
    
    @PostMapping("/{id}/block")
    public Partner blockPartner(@PathVariable UUID id) {

        return partnerService.blockPartner(id);
    }
    
 // Partner Analytics
    @GetMapping("/{id}/analytics")
    public String getPartnerAnalytics(@PathVariable UUID id) {

        Partner partner = partnerService.getPartnerById(id);

        return "Analytics for Partner: " + partner.getName();
    }

    // Jobs Assigned To Partner
    @GetMapping("/{id}/jobs")
    public String getPartnerJobs(@PathVariable UUID id) {

        Partner partner = partnerService.getPartnerById(id);

        return "Jobs assigned to Partner: " + partner.getName();
    }
    
    @PostMapping("/{id}/convert-client")
    public Client convertToClient(
            @PathVariable UUID id) {

        return partnerService.convertToClient(id);
    }
    
    @PostMapping("/{id}/unblock")
    public Partner unblockPartner(
            @PathVariable UUID id) {

        return partnerService.unblockPartner(id);
    }
}
