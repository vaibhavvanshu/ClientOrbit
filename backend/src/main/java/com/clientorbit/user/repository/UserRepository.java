
/**
 * @author ivek5
 **/
package com.clientorbit.user.repository;

import com.clientorbit.user.entity.User;
import io.lettuce.core.dynamic.annotation.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    @Query(" SELECT u FROM User u JOIN FETCH u.role WHERE u.email = :email ")
    Optional<User> findByEmail(@Param("email") String email);

    boolean existsByEmail(String email);
}
