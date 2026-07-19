/**
 * @author ivek5
 **/
package com.clientorbit.audit.service;

import com.clientorbit.audit.entity.AuditLog;
import com.clientorbit.audit.repository.AuditLogRepository;
import com.clientorbit.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository repository;

    public void log(
            User user,
            String action,
            String entityName,
            Long entityId
    ) {

        AuditLog audit = AuditLog.builder()
                .user(user)
                .action(action)
                .entityName(entityName)
                .entityId(entityId)
                .timestamp(LocalDateTime.now())
                .build();

        repository.save(audit);
    }
}