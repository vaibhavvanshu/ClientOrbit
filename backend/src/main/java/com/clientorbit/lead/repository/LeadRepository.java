
/**
 * @author ivek5
 **/
package com.clientorbit.lead.repository;

import com.clientorbit.lead.entity.Lead;
import com.clientorbit.lead.entity.LeadStage;
import com.clientorbit.lead.entity.LeadPriority;
import com.clientorbit.lead.entity.LeadSource;
import com.clientorbit.lead.entity.LeadStage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository extends JpaRepository<Lead, Long> {

    Page<Lead> findByCompanyNameContainingIgnoreCase(
            String companyName,
            Pageable pageable
    );

    Page<Lead> findByStage(
            LeadStage stage,
            Pageable pageable
    );

    Page<Lead> findByPriority(
            LeadPriority priority,
            Pageable pageable
    );

    Page<Lead> findByLeadSource(
            LeadSource leadSource,
            Pageable pageable
    );

    Page<Lead> findByAssignedToId(
            Long assignedTo,
            Pageable pageable
    );

    long countByStage(LeadStage stage);

}
