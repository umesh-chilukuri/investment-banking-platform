package com.investmentbanking.backend.security;

import com.investmentbanking.backend.user.model.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class UserPrincipal implements UserDetails {

    private final String username;
    private final String password;
    private final boolean active;
    private final GrantedAuthority authority;

    private UserPrincipal(
            String username,
            String password,
            boolean active,
            GrantedAuthority authority
    ) {
        this.username = username;
        this.password = password;
        this.active = active;
        this.authority = authority;
    }

    public static UserPrincipal fromUser(User user) {
        return new UserPrincipal(
                user.getUsername(),
                user.getPassword(),
                user.isActive(),
                new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
        );
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.singleton(authority);
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return active;
    }

    @Override
    public boolean isAccountNonLocked() {
        return active;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return active;
    }

    @Override
    public boolean isEnabled() {
        return active;
    }
}