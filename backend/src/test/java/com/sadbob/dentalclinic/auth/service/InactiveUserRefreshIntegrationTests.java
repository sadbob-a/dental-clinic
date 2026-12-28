package com.sadbob.dentalclinic.auth.service;

import com.sadbob.dentalclinic.auth.dto.RefreshTokenRequest;
import com.sadbob.dentalclinic.auth.entity.RefreshToken;
import com.sadbob.dentalclinic.auth.entity.User;
import com.sadbob.dentalclinic.auth.enums.Role;
import com.sadbob.dentalclinic.auth.repository.RefreshTokenRepository;
import com.sadbob.dentalclinic.auth.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
class InactiveUserRefreshIntegrationTests {

    @Autowired
    private AuthService authService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Test
    void inactiveUserRefreshRevokesAndPersistsRefreshToken() {
        String unique = UUID.randomUUID().toString();
        User testUser = userRepository.save(User.builder()
                .email("inactive-refresh-" + unique + "@test.local")
                .password("test-password")
                .fullName("Inactive Refresh Test")
                .role(Role.ADMIN)
                .isActive(true)
                .build());
        RefreshToken refreshToken = refreshTokenRepository.save(
                RefreshToken.builder()
                        .user(testUser)
                        .token("refresh-" + unique)
                        .expiresAt(LocalDateTime.now().plusHours(1))
                        .revoked(false)
                        .build()
        );

        try {
            testUser.setActive(false);
            userRepository.save(testUser);

            assertThatThrownBy(() -> authService.refresh(
                    new RefreshTokenRequest(refreshToken.getToken())
            ))
                    .isInstanceOf(IllegalStateException.class)
                    .hasMessage("User account is inactive");

            RefreshToken reloaded = refreshTokenRepository
                    .findByToken(refreshToken.getToken())
                    .orElseThrow();
            assertThat(reloaded.isRevoked()).isTrue();
        } finally {
            refreshTokenRepository.deleteById(refreshToken.getId());
            userRepository.deleteById(testUser.getId());
        }
    }
}
