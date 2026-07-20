
/**
 * @author ivek5
 **/
package com.clientorbit.lead.entity;

import com.clientorbit.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "leads")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Lead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String companyName;

    @Column(nullable = false)
    private String contactName;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;

    private String industry;

    @Enumerated(EnumType.STRING)
    private LeadSource leadSource;

    @Enumerated(EnumType.STRING)
    private LeadPriority priority;

    @Enumerated(EnumType.STRING)
    private LeadStage stage;

    private BigDecimal estimatedValue;

    @ManyToOne
    @JoinColumn(name = "assigned_to")
    private User assignedTo;

    /**
     * Nullable for now.
     * When we convert a Lead into a Customer (Day 5),
     * this field will be populated.
     */
    private Long customerId;

    @Column(columnDefinition = "TEXT")
    private String notes;

    private String createdBy;

    private String updatedBy;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @Version
    private Long version;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }

    @PreUpdate
    public void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}