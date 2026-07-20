
/**
 * @author ivek5
 **/
package com.clientorbit.lead.dto;

import com.clientorbit.lead.entity.LeadStage;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateLeadStageRequest {

    @NotNull
    private LeadStage stage;

}
