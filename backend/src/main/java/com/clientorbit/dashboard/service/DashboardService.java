
/**
 * @author ivek5
 **/
package com.clientorbit.dashboard.service;

import com.clientorbit.lead.entity.LeadStage;
import com.clientorbit.lead.repository.LeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final LeadRepository leadRepository;

    public Map<String, Long> getPipeline() {

        Map<String, Long> pipeline = new LinkedHashMap<>();

        for (LeadStage stage : LeadStage.values()) {

            pipeline.put(
                    stage.name(),
                    leadRepository.countByStage(stage)
            );
        }

        return pipeline;
    }
}