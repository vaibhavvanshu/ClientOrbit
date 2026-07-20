
/**
 * @author ivek5
 **/

package com.clientorbit.user.service;

import com.clientorbit.user.dto.UserResponse;
import com.clientorbit.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public List<UserResponse> getAssignableUsers() {

        List<String> assignableRoles = List.of(
                "MANAGER",
                "SALES_REP"
        );

        return userRepository.findAssignableUsers(assignableRoles)
                .stream()
                .map(user -> UserResponse.builder()
                        .id(user.getId())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .email(user.getEmail())
                        .role(user.getRole().getName())
                        .build())
                .toList();
    }

    public List<UserResponse> getAllUsers() {

        return userRepository.findAllWithRole()
                .stream()
                .map(user -> UserResponse.builder()
                        .id(user.getId())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .email(user.getEmail())
                        .role(user.getRole().getName())
                        .build())
                .toList();
    }

}
