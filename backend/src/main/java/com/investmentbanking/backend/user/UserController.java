package com.investmentbanking.backend.user;

import com.investmentbanking.backend.common.response.ApiResponse;
import com.investmentbanking.backend.user.dto.UserResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> getCurrentUser(
            @AuthenticationPrincipal(expression = "username") String username
    ) {
        UserResponse user = userService.getUserByUsername(username);
        return ResponseEntity.ok(
                ApiResponse.success("User fetched successfully", user)
        );
    }
}

