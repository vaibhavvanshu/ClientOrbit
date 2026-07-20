
/**
 * @author ivek5
 **/
package com.clientorbit.lead.dto;

import com.clientorbit.lead.entity.LeadPriority;
import com.clientorbit.lead.entity.LeadSource;
import com.clientorbit.lead.entity.LeadStage;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class LeadRequest {

    @NotBlank
    private String companyName;

    @NotBlank
    private String contactName;

    @Email
    private String email;

    private String phone;

    private String industry;

    private LeadSource leadSource;

    private LeadPriority priority;

    private LeadStage stage;

    private BigDecimal estimatedValue;

    private Long assignedTo;

    private String notes;

}