
/**
 * @author ivek5
 **/

package com.clientorbit.user.controller;

import com.clientorbit.user.dto.UserResponse;
import com.clientorbit.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {

        return ResponseEntity.ok(
                userService.getAllUsers()
        );
    }

    @GetMapping("/assignable")
    public ResponseEntity<List<UserResponse>> getAssignableUsers() {

        return ResponseEntity.ok(
                userService.getAssignableUsers()
        );

    }

}
