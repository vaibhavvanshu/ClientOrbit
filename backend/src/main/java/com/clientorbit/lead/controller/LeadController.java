
/**
 * @author ivek5
 **/
package com.clientorbit.lead.controller;

import com.clientorbit.lead.dto.LeadRequest;
import com.clientorbit.lead.dto.LeadResponse;
import com.clientorbit.lead.entity.LeadPriority;
import com.clientorbit.lead.entity.LeadStage;
import com.clientorbit.lead.service.LeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.clientorbit.lead.dto.AssignLeadRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import com.clientorbit.lead.dto.UpdateLeadStageRequest;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<LeadResponse> createLead(
            @Valid @RequestBody LeadRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(leadService.createLead(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeadResponse> getLead(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                leadService.getLead(id)
        );
    }

    @GetMapping
    public ResponseEntity<Page<LeadResponse>> getAllLeads(
            Pageable pageable) {

        return ResponseEntity.ok(
                leadService.getAllLeads(pageable)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeadResponse> updateLead(
            @PathVariable Long id,
            @Valid @RequestBody LeadRequest request) {

        return ResponseEntity.ok(
                leadService.updateLead(id, request)
        );
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<LeadResponse> assignLead(
            @PathVariable Long id,
            @Valid @RequestBody AssignLeadRequest request) {

        return ResponseEntity.ok(
                leadService.assignLead(
                        id,
                        request.getAssignedTo()
                )
        );
    }

    @PatchMapping("/{id}/stage")
    public ResponseEntity<LeadResponse> updateStage(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLeadStageRequest request) {

        return ResponseEntity.ok(
                leadService.updateStage(
                        id,
                        request.getStage()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(
            @PathVariable Long id) {

        leadService.deleteLead(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public ResponseEntity<Page<LeadResponse>> searchLeads(
            @RequestParam String companyName,
            Pageable pageable) {

        return ResponseEntity.ok(
                leadService.searchLeads(companyName, pageable)
        );
    }

    @GetMapping("/stage")
    public ResponseEntity<Page<LeadResponse>> getByStage(
            @RequestParam LeadStage stage,
            Pageable pageable) {

        return ResponseEntity.ok(
                leadService.getLeadsByStage(stage, pageable)
        );
    }

    @GetMapping("/priority")
    public ResponseEntity<Page<LeadResponse>> getByPriority(
            @RequestParam LeadPriority priority,
            Pageable pageable) {

        return ResponseEntity.ok(
                leadService.getLeadsByPriority(priority, pageable)
        );
    }
}