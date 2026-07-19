/**
 * @author ivek5
 **/
package com.clientorbit.customer.service;

import com.clientorbit.audit.service.AuditLogService;
import com.clientorbit.customer.dto.CustomerRequest;
import com.clientorbit.customer.dto.CustomerResponse;
import com.clientorbit.customer.entity.Customer;
import com.clientorbit.customer.entity.CustomerStatus;
import com.clientorbit.customer.repository.CustomerRepository;
import com.clientorbit.user.entity.User;
import com.clientorbit.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;
    private final AuditLogService auditLogService;

    public CustomerResponse createCustomer(CustomerRequest request) {

        Customer customer = Customer.builder()
                .companyName(request.getCompanyName())
                .industry(request.getIndustry())
                .website(request.getWebsite())
                .email(request.getEmail())
                .phone(request.getPhone())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .country(request.getCountry())
                .status(request.getStatus())
                .createdBy("Admin")
                .build();

        Customer saved = customerRepository.save(customer);

        logCustomerAction("CREATE", saved.getId());

        return mapToResponse(saved);
    }

    public CustomerResponse getCustomer(Long id) {

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));

        return mapToResponse(customer);
    }

    public Page<CustomerResponse> getAllCustomers(Pageable pageable) {

        return customerRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    public CustomerResponse updateCustomer(Long id,
                                           CustomerRequest request) {

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));

        customer.setCompanyName(request.getCompanyName());
        customer.setIndustry(request.getIndustry());
        customer.setWebsite(request.getWebsite());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());
        customer.setCity(request.getCity());
        customer.setState(request.getState());
        customer.setCountry(request.getCountry());
        customer.setStatus(request.getStatus());
        customer.setUpdatedBy("Admin");

        Customer updated = customerRepository.save(customer);

        logCustomerAction("UPDATE", updated.getId());

        return mapToResponse(updated);
    }

    public void deleteCustomer(Long id) {

        if (!customerRepository.existsById(id)) {
            throw new RuntimeException("Customer not found");
        }

        logCustomerAction("DELETE", id);

        customerRepository.deleteById(id);
    }

    public Page<CustomerResponse> searchCustomers(
            String companyName,
            Pageable pageable) {

        return customerRepository
                .findByCompanyNameContainingIgnoreCase(companyName, pageable)
                .map(this::mapToResponse);
    }

    public Page<CustomerResponse> getCustomersByStatus(
            CustomerStatus status,
            Pageable pageable) {

        return customerRepository
                .findByStatus(status, pageable)
                .map(this::mapToResponse);
    }

    /**
     * Audit Log Helper
     */
    private void logCustomerAction(String action, Long customerId) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        auditLogService.log(
                user,
                action,
                "Customer",
                customerId
        );
    }

    private CustomerResponse mapToResponse(Customer customer) {

        return CustomerResponse.builder()
                .id(customer.getId())
                .companyName(customer.getCompanyName())
                .industry(customer.getIndustry())
                .website(customer.getWebsite())
                .email(customer.getEmail())
                .phone(customer.getPhone())
                .address(customer.getAddress())
                .city(customer.getCity())
                .state(customer.getState())
                .country(customer.getCountry())
                .status(customer.getStatus())
                .createdBy(customer.getCreatedBy())
                .updatedBy(customer.getUpdatedBy())
                .createdAt(customer.getCreatedAt())
                .updatedAt(customer.getUpdatedAt())
                .build();
    }
}