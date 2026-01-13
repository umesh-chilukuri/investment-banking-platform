package com.investmentbanking.backend.user.model;


import com.investmentbanking.backend.common.enums.Role;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "users")
public class User {
    @Id
    private String id;
    @Indexed(unique = true)
    private String username;
    @Indexed(unique = true)
    private String email;

    private String password;

    private Role role;

    private boolean active;

    private Instant createdAt;


    // ✅ REQUIRED by MongoDB
    public User() {
    }

    // ✅ MAIN CONSTRUCTOR (USED BY SERVICE)
    public User(
            String username,
            String email,
            String password,
            Role role,
            boolean active
    ) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = role;
        this.active = active;
        this.createdAt = Instant.now();
    }

    // (Optional) Full constructor
    public User(
            String id,
            String username,
            String email,
            String password,
            Role role,
            boolean active,
            Instant createdAt
    ) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = role;
        this.active = active;
        this.createdAt = createdAt;
    }


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
