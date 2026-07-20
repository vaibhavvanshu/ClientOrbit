/**
 * @author ivek5
 **/
package com.clientorbit.user.repository;

import com.clientorbit.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    @Query("""
            SELECT u
            FROM User u
            JOIN FETCH u.role
            WHERE u.email = :email
            """)
    Optional<User> findByEmail(@Param("email") String email);

    @Query("""
            SELECT u
            FROM User u
            JOIN FETCH u.role
            """)
    List<User> findAllWithRole();

    @Query("""
            SELECT u
            FROM User u
            JOIN FETCH u.role
            WHERE u.role.name IN :roles
            """)
    List<User> findAssignableUsers(@Param("roles") List<String> roles);

    boolean existsByEmail(String email);

}