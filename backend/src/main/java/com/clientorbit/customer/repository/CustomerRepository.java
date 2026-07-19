
/**
 * @author ivek5
 **/
/**
 * @author ivek5
 **/
package com.clientorbit.customer.repository;

import com.clientorbit.customer.entity.Customer;
import com.clientorbit.customer.entity.CustomerStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Page<Customer> findByStatus(CustomerStatus status, Pageable pageable);

    Page<Customer> findByCompanyNameContainingIgnoreCase(
            String companyName,
            Pageable pageable
    );

}
