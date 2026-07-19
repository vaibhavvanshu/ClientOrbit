/**
 * @author ivek5
 **/
package com.clientorbit.customer.dto;

import com.clientorbit.customer.entity.CustomerStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class CustomerResponse {

    private Long id;

    private String companyName;

    private String industry;

    private String website;

    private String email;

    private String phone;

    private String address;

    private String city;

    private String state;

    private String country;

    private CustomerStatus status;

    private String createdBy;

    private String updatedBy;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}