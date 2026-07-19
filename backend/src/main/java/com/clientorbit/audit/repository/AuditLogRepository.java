
/**
 * @author ivek5
 **/
package com.clientorbit.audit.repository;

import com.clientorbit.audit.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
}
