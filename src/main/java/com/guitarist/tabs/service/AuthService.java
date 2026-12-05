package com.guitarist.tabs.service;

import java.util.Locale;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.guitarist.tabs.dto.AuthResponse;
import com.guitarist.tabs.dto.LoginRequest;
import com.guitarist.tabs.dto.RegisterRequest;
import com.guitarist.tabs.dto.UserResponse;
import com.guitarist.tabs.entity.AppUser;
import com.guitarist.tabs.exception.EmailTakenException;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.repository.AppUserRepository;
import com.guitarist.tabs.security.TokenService;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final AppUserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokens;
    /** Compared against when the email is unknown, so a wrong email takes as long as a wrong password. */
    private final String dummyHash;

    public AuthService(AppUserRepository users, PasswordEncoder passwordEncoder, TokenService tokens) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.tokens = tokens;
        this.dummyHash = passwordEncoder.encode("not-a-real-password");
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = normalise(request.email());
        if (users.existsByEmail(email)) {
            throw new EmailTakenException();
        }
        AppUser user = new AppUser();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setDisplayName(request.displayName().trim());
        AppUser saved = users.save(user);
        log.info("Registered user id={}", saved.getId());
        return tokens.issue(saved);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        AppUser user = users.findByEmail(normalise(request.email())).orElse(null);
        String hash = user != null ? user.getPasswordHash() : dummyHash;
        if (!passwordEncoder.matches(request.password(), hash) || user == null) {
            throw new BadCredentialsException("Wrong email or password");
        }
        return tokens.issue(user);
    }

    @Transactional(readOnly = true)
    public UserResponse me(String email) {
        AppUser user = users.findByEmail(email).orElseThrow(() -> new NotFoundException("User", email));
        return new UserResponse(user.getId(), user.getEmail(), user.getDisplayName());
    }

    private static String normalise(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
