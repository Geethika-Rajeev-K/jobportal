package com.kiwisoft.jobportal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Candidate;
import com.kiwisoft.jobportal.service.CandidateService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/candidates")
public class CandidateController {

    private final CandidateService candidateService;

    // ADMIN CREATES CANDIDATE FOR PARTNER
    @PostMapping("/admin/create")
    public Candidate createCandidateByAdmin(
            @RequestParam UUID adminUserId,
            @RequestParam UUID partnerId,
            @RequestBody Candidate candidate) {

        return candidateService.createCandidate(
                adminUserId,
                partnerId,
                candidate);
    }

    // PARTNER CREATES OWN CANDIDATE
    @PostMapping("/partner/create")
    public Candidate createCandidateByPartner(
            @RequestParam UUID partnerUserId,
            @RequestBody Candidate candidate) {

        return candidateService.createCandidateForPartner(
                partnerUserId,
                candidate);
    }

    // LIST CANDIDATES
    @GetMapping
    public List<Candidate> getAllCandidates() {

        return candidateService.getAllCandidates();
    }

    // CANDIDATE PROFILE
    @GetMapping("/{id}")
    public Candidate getCandidate(
            @PathVariable UUID id) {

        return candidateService.getCandidateById(id);
    }

    // UPDATE CANDIDATE
    @PutMapping("/{id}")
    public Candidate updateCandidate(
            @PathVariable UUID id,
            @RequestBody Candidate candidate) {

        return candidateService.updateCandidate(
                id,
                candidate);
    }

    // SOFT DELETE
    @DeleteMapping("/{id}")
    public String deleteCandidate(
            @PathVariable UUID id) {

        candidateService.softDelete(id);

        return "Candidate deleted successfully";
    }

    // ASSIGN / TRANSFER CANDIDATE
    @PostMapping("/{id}/assign")
    public Candidate assignCandidate(
            @PathVariable UUID id,
            @RequestParam UUID partnerId) {

        return candidateService.assignCandidate(
                id,
                partnerId);
    }

    // DUPLICATE CHECK
    @GetMapping("/duplicates/check")
    public boolean checkDuplicate(
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String passportNumber) {

        return candidateService.checkDuplicate(
                email,
                phone,
                passportNumber);
    }
    
    @GetMapping("/partner/{partnerId}")
    public List<Candidate> getCandidatesByPartner(
            @PathVariable UUID partnerId) {

        return candidateService
                .getCandidatesByPartner(
                        partnerId);
    }
}