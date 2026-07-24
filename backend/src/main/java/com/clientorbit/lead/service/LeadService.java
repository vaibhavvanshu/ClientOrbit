
/**
 * @author ivek5
 **/

package com.clientorbit.lead.service;

import com.clientorbit.audit.service.AuditLogService;
import com.clientorbit.lead.dto.LeadRequest;
import com.clientorbit.lead.dto.LeadResponse;
import com.clientorbit.lead.entity.Lead;
import com.clientorbit.lead.entity.LeadPriority;
import com.clientorbit.lead.entity.LeadStage;
import com.clientorbit.lead.repository.LeadRepository;
import com.clientorbit.user.entity.User;
import com.clientorbit.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final UserRepository userRepository;
    private final AuditLogService auditLogService;

    public LeadResponse createLead(LeadRequest request) {

        User currentUser = getCurrentUser();

        User assignedUser = null;

        if (request.getAssignedTo() != null) {
            assignedUser = userRepository
                    .findById(request.getAssignedTo())
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
        }

        Lead lead = Lead.builder()
                .companyName(request.getCompanyName())
                .contactName(request.getContactName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .industry(request.getIndustry())
                .leadSource(request.getLeadSource())
                .priority(request.getPriority())
                .stage(request.getStage())
                .estimatedValue(request.getEstimatedValue())
                .assignedTo(assignedUser)
                .notes(request.getNotes())
                .createdBy(currentUser.getEmail())
                .build();

        Lead saved = leadRepository.save(lead);

        auditLogService.log(
                currentUser,
                "CREATE",
                "Lead",
                saved.getId()
        );

        return mapToResponse(saved);
    }

    public LeadResponse getLead(Long id) {

        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead not found"));

        return mapToResponse(lead);
    }

    public Page<LeadResponse> getAllLeads(Pageable pageable) {

        return leadRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    public LeadResponse updateLead(Long id,
                                   LeadRequest request) {

        User currentUser = getCurrentUser();

        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead not found"));

        User assignedUser = null;

        if (request.getAssignedTo() != null) {
            assignedUser = userRepository
                    .findById(request.getAssignedTo())
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
        }

        lead.setCompanyName(request.getCompanyName());
        lead.setContactName(request.getContactName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());
        lead.setIndustry(request.getIndustry());
        lead.setLeadSource(request.getLeadSource());
        lead.setPriority(request.getPriority());
        lead.setStage(request.getStage());
        lead.setEstimatedValue(request.getEstimatedValue());
        lead.setAssignedTo(assignedUser);
        lead.setNotes(request.getNotes());
        lead.setUpdatedBy(currentUser.getEmail());

        Lead updated = leadRepository.save(lead);

        auditLogService.log(
                currentUser,
                "UPDATE",
                "Lead",
                updated.getId()
        );

        return mapToResponse(updated);
    }

    public LeadResponse assignLead(Long leadId, Long assignedUserId) {

        User currentUser = getCurrentUser();

        Lead lead = leadRepository.findById(leadId)
                .orElseThrow(() ->
                        new RuntimeException("Lead not found"));

        User assignedUser = userRepository.findById(assignedUserId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        lead.setAssignedTo(assignedUser);
        lead.setUpdatedBy(currentUser.getEmail());

        Lead saved = leadRepository.save(lead);

        auditLogService.log(
                currentUser,
                "ASSIGN",
                "Lead",
                saved.getId()
        );

        return mapToResponse(saved);
    }

    public LeadResponse updateStage(
            Long leadId,
            LeadStage newStage) {

        User currentUser = getCurrentUser();

        Lead lead = leadRepository.findById(leadId)
                .orElseThrow(() ->
                        new RuntimeException("Lead not found"));

        if (!isValidTransition(
                lead.getStage(),
                newStage)) {

            throw new RuntimeException(
                    "Invalid stage transition");
        }

        lead.setStage(newStage);
        lead.setUpdatedBy(currentUser.getEmail());

        Lead saved = leadRepository.save(lead);

        auditLogService.log(
                currentUser,
                "UPDATE_STAGE",
                "Lead",
                saved.getId()
        );

        return mapToResponse(saved);
    }

    public void deleteLead(Long id) {

        User currentUser = getCurrentUser();

        if (!leadRepository.existsById(id)) {
            throw new RuntimeException("Lead not found");
        }

        leadRepository.deleteById(id);

        auditLogService.log(
                currentUser,
                "DELETE",
                "Lead",
                id
        );
    }

    public Page<LeadResponse> searchLeads(
            String companyName,
            Pageable pageable) {

        return leadRepository
                .findByCompanyNameContainingIgnoreCase(companyName, pageable)
                .map(this::mapToResponse);
    }

    public Page<LeadResponse> getLeadsByStage(
            LeadStage stage,
            Pageable pageable) {

        return leadRepository
                .findByStage(stage, pageable)
                .map(this::mapToResponse);
    }

    public Page<LeadResponse> getLeadsByPriority(
            LeadPriority priority,
            Pageable pageable) {

        return leadRepository
                .findByPriority(priority, pageable)
                .map(this::mapToResponse);
    }

    private User getCurrentUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private boolean isValidTransition(
            LeadStage current,
            LeadStage next) {

        return switch (current) {

            case NEW ->
                    next == LeadStage.CONTACTED;

            case CONTACTED ->
                    next == LeadStage.QUALIFIED;

            case QUALIFIED ->
                    next == LeadStage.PROPOSAL;

            case PROPOSAL ->
                    next == LeadStage.NEGOTIATION;

            case NEGOTIATION ->
                    next == LeadStage.CONVERTED
                            || next == LeadStage.LOST;

            default -> false;
        };
    }

    private LeadResponse mapToResponse(Lead lead) {

        return LeadResponse.builder()
                .id(lead.getId())
                .companyName(lead.getCompanyName())
                .contactName(lead.getContactName())
                .email(lead.getEmail())
                .phone(lead.getPhone())
                .industry(lead.getIndustry())
                .leadSource(lead.getLeadSource())
                .priority(lead.getPriority())
                .stage(lead.getStage())
                .estimatedValue(lead.getEstimatedValue())
                .assignedTo(
                        lead.getAssignedTo() != null
                                ? lead.getAssignedTo().getId()
                                : null
                )

                .assignedToName(
                        lead.getAssignedTo() != null
                                ? lead.getAssignedTo().getFirstName()
                                  + " "
                                  + lead.getAssignedTo().getLastName()
                                : null
                )
                .customerId(lead.getCustomerId())
                .notes(lead.getNotes())
                .createdBy(lead.getCreatedBy())
                .updatedBy(lead.getUpdatedBy())
                .createdAt(lead.getCreatedAt())
                .updatedAt(lead.getUpdatedAt())
                .build();
    }

}