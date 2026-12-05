package com.guitarist.tabs.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import java.time.Duration;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtEncoder;

import com.guitarist.tabs.dto.AuthResponse;
import com.guitarist.tabs.dto.LoginRequest;
import com.guitarist.tabs.dto.RegisterRequest;
import com.guitarist.tabs.entity.AppUser;
import com.guitarist.tabs.exception.EmailTakenException;
import com.guitarist.tabs.repository.AppUserRepository;
import com.guitarist.tabs.security.TokenService;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock AppUserRepository users;
    @Mock JwtEncoder jwtEncoder;
    // cost 4 keeps the test fast; production uses the default (10)
    final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(4);
    AuthService service;

    @BeforeEach
    void setUp() {
        service = new AuthService(users, passwordEncoder, new TokenService(jwtEncoder, Duration.ofHours(12)));
    }

    private void tokensWork() {
        Jwt jwt = Jwt.withTokenValue("signed.jwt.value").header("alg", "HS256").subject("x").build();
        given(jwtEncoder.encode(any())).willReturn(jwt);
    }

    @Test
    void register_normalisesEmail_hashesPassword_andSignsIn() {
        tokensWork();
        given(users.save(any(AppUser.class))).willAnswer(inv -> {
            AppUser u = inv.getArgument(0);
            u.setId(7L);
            return u;
        });

        AuthResponse response = service.register(new RegisterRequest("  Neil@Example.COM ", "harvest-moon", " Neil "));

        assertThat(response.token()).isEqualTo("signed.jwt.value");
        assertThat(response.expiresInSeconds()).isEqualTo(43_200);
        assertThat(response.user().email()).isEqualTo("neil@example.com");
        assertThat(response.user().displayName()).isEqualTo("Neil");
    }

    @Test
    void register_storesAHash_neverThePassword() {
        tokensWork();
        given(users.save(any(AppUser.class))).willAnswer(inv -> inv.getArgument(0));

        service.register(new RegisterRequest("a@example.com", "harvest-moon", "A"));

        verify(users).save(org.mockito.ArgumentMatchers.argThat(u ->
                !u.getPasswordHash().equals("harvest-moon") && passwordEncoder.matches("harvest-moon", u.getPasswordHash())));
    }

    @Test
    void register_takenEmail_throws() {
        given(users.existsByEmail("neil@example.com")).willReturn(true);

        assertThatThrownBy(() -> service.register(new RegisterRequest("NEIL@example.com", "harvest-moon", "Neil")))
                .isInstanceOf(EmailTakenException.class);
        verify(users, never()).save(any());
    }

    @Test
    void login_rightPassword_anyCaseEmail_signsIn() {
        tokensWork();
        AppUser neil = new AppUser();
        neil.setId(7L);
        neil.setEmail("neil@example.com");
        neil.setDisplayName("Neil");
        neil.setPasswordHash(passwordEncoder.encode("harvest-moon"));
        given(users.findByEmail("neil@example.com")).willReturn(Optional.of(neil));

        assertThat(service.login(new LoginRequest("Neil@Example.com", "harvest-moon")).user().id()).isEqualTo(7L);
    }

    @Test
    void login_wrongPassword_orUnknownEmail_bothFailTheSameWay() {
        AppUser neil = new AppUser();
        neil.setEmail("neil@example.com");
        neil.setPasswordHash(passwordEncoder.encode("harvest-moon"));
        given(users.findByEmail("neil@example.com")).willReturn(Optional.of(neil));
        given(users.findByEmail("nobody@example.com")).willReturn(Optional.empty());

        assertThatThrownBy(() -> service.login(new LoginRequest("neil@example.com", "wrong")))
                .isInstanceOf(BadCredentialsException.class).hasMessage("Wrong email or password");
        assertThatThrownBy(() -> service.login(new LoginRequest("nobody@example.com", "harvest-moon")))
                .isInstanceOf(BadCredentialsException.class).hasMessage("Wrong email or password");
    }
}
