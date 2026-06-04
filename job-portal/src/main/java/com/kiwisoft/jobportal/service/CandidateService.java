package com.kiwisoft.jobportal.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Candidate;
import com.kiwisoft.jobportal.entity.Partner;
import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.repository.CandidateRepository;
import com.kiwisoft.jobportal.repository.PartnerRepository;
import com.kiwisoft.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CandidateService {

    private final CandidateRepository candidateRepository;
    private final UserRepository userRepository;
    private final PartnerRepository partnerRepository;

    // ADMIN CREATES CANDIDATE FOR A PARTNER
    public Candidate createCandidate(
            UUID userId,
            UUID partnerId,
            Candidate candidate) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Partner partner = partnerRepository.findById(partnerId)
                .orElseThrow(() ->
                        new RuntimeException("Partner not found"));

        candidate.setCreatedByUser(user);
        candidate.setCreatedByPartner(partner);

        return candidateRepository.save(candidate);
    }

    // PARTNER CREATES OWN CANDIDATE
    public Candidate createCandidateForPartner(
            UUID partnerUserId,
            Candidate candidate) {

        User user = userRepository.findById(partnerUserId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with ID: "
                                        + partnerUserId));

        if (user.getPartner() == null) {
            throw new RuntimeException(
                    "User is not linked to any partner");
        }

        candidate.setCreatedByUser(user);
        candidate.setCreatedByPartner(
                user.getPartner());

        return candidateRepository.save(candidate);
    }

    // GET ALL ACTIVE CANDIDATES
    public List<Candidate> getAllCandidates() {

        return candidateRepository.findByCanonicalStatus(
                Candidate.CandidateStatus.active);
    }
    public List<Candidate> getCandidatesByPartner(
            UUID partnerId) {

        return candidateRepository
                .findByCreatedByPartnerId(
                        partnerId);
    }

    // GET CANDIDATE BY ID
    public Candidate getCandidateById(UUID id) {

        return candidateRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Candidate not found"));
    }

    // UPDATE CANDIDATE
    public Candidate updateCandidate(
            UUID id,
            Candidate request) {

        Candidate candidate =
                getCandidateById(id);

        if (request.getFullName() != null) {
            candidate.setFullName(
                    request.getFullName());
        }

        if (request.getEmail() != null) {
            candidate.setEmail(
                    request.getEmail());
        }

        if (request.getPhoneNormalized() != null) {
            candidate.setPhoneNormalized(
                    request.getPhoneNormalized());
        }

        if (request.getNationality() != null) {
            candidate.setNationality(
                    request.getNationality());
        }

        if (request.getPassportNumber() != null) {
            candidate.setPassportNumber(
                    request.getPassportNumber());
        }

        if (request.getDob() != null) {
            candidate.setDob(
                    request.getDob());
        }

        return candidateRepository.save(candidate);
    }

    // SOFT DELETE
    public void softDelete(UUID id) {

        Candidate candidate =
                getCandidateById(id);

        candidate.setCanonicalStatus(
                Candidate.CandidateStatus.deleted);

        candidateRepository.save(candidate);
    }

    // ASSIGN / TRANSFER CANDIDATE
    public Candidate assignCandidate(
            UUID candidateId,
            UUID partnerId) {

        Candidate candidate =
                getCandidateById(candidateId);

        Partner partner =
                partnerRepository.findById(partnerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Partner not found"));

        candidate.setCreatedByPartner(
                partner);

        return candidateRepository.save(candidate);
    }

    // DUPLICATE CHECK
    public boolean checkDuplicate(
            String email,
            String phone,
            String passportNumber) {

        boolean emailExists =
                email != null
                        && candidateRepository
                        .existsByEmail(email);

        boolean phoneExists =
                phone != null
                        && candidateRepository
                        .existsByPhoneNormalized(
                                phone);

        boolean passportExists =
                passportNumber != null
                        && candidateRepository
                        .existsByPassportNumber(
                                passportNumber);

        return emailExists
                || phoneExists
                || passportExists;
    }
}