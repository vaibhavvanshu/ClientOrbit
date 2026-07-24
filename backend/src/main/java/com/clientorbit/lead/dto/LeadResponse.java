package com.clientorbit.lead.dto;

import com.clientorbit.lead.entity.LeadPriority;
import com.clientorbit.lead.entity.LeadSource;
import com.clientorbit.lead.entity.LeadStage;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class LeadResponse {

    private Long id;

    private String companyName;

    private String contactName;

    private String email;

    private String phone;

    private String industry;

    private LeadSource leadSource;

    private LeadPriority priority;

    private LeadStage stage;

    private BigDecimal estimatedValue;

    private Long assignedTo;

    // NEW
    private String assignedToName;

    private Long customerId;

    private String notes;

    private String createdBy;

    private String updatedBy;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}