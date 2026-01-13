package com.investmentbanking.backend.user;

import com.investmentbanking.backend.common.response.ApiResponse;
import com.investmentbanking.backend.user.dto.CreateAdminUserRequest;
import com.investmentbanking.backend.user.dto.UserResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public/admin")
public class PublicAdminUserController {
    private final UserService userService;

    public PublicAdminUserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<UserResponse>> createAdmin(@Valid @RequestBody CreateAdminUserRequest request) {
        // force role internally
        request.setRole("ADMIN");

        UserResponse response = userService.createAdmin(request);

        return ResponseEntity.ok(ApiResponse.success("Admin created successfully", response));
    }
}
