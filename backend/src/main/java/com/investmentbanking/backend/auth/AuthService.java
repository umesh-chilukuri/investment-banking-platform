package com.investmentbanking.backend.auth;


import com.investmentbanking.backend.auth.dto.LoginRequest;
import com.investmentbanking.backend.auth.dto.LoginResponse;
import com.investmentbanking.backend.common.exception.ResourceNotFoundException;
import com.investmentbanking.backend.common.exception.UnauthorizedActionException;
import com.investmentbanking.backend.security.JwtTokenProvider;
import com.investmentbanking.backend.user.UserRepository;
import com.investmentbanking.backend.user.model.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

private static final Logger log= LoggerFactory.getLogger(AuthService.class);


private final UserRepository userRepository;
private final PasswordEncoder passwordEncoder;
private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider=jwtTokenProvider;
    }

    public LoginResponse login(LoginRequest request){
        log.info("login attempt for username={}",request.getUsername());
        User user=userRepository.findByUsername(request.getUsername()).orElseThrow(()-> new ResourceNotFoundException("Invalid username or password"));

        if(!user.isActive()){
            log.warn("Inactive user login attempt:{}",request.getUsername());
            throw new UnauthorizedActionException("User account is inactive");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            log.warn("Invalid password for user={}", request.getUsername());
            throw new UnauthorizedActionException("Invalid username or password");
        }
        // JWT token will be generated in next phase
       // String dummyToken = "TOKEN_WILL_BE_GENERATED";
        String token = jwtTokenProvider.generateToken(
                user.getUsername(),
                user.getRole().name()
        );

        log.info("Login successful for user={}", request.getUsername());

        return new LoginResponse(
                token,
                user.getUsername(),
                user.getRole().name()
        );


    }




}
