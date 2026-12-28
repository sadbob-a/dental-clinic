package com.sadbob.dentalclinic.auth.service;

import com.sadbob.dentalclinic.auth.dto.RefreshTokenRequest;
import com.sadbob.dentalclinic.auth.entity.RefreshToken;
import com.sadbob.dentalclinic.auth.entity.User;
import com.sadbob.dentalclinic.auth.enums.Role;
import com.sadbob.dentalclinic.auth.jwt.JwtUtil;
import com.sadbob.dentalclinic.auth.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.AuthenticationManager;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AuthServiceImplRefreshTests {

    private final AuthenticationManager authenticationManager =
            mock(AuthenticationManager.class);
    private final UserRepository userRepository = mock(UserRepository.class);
    private final JwtUtil jwtUtil = mock(JwtUtil.class);
    private final RefreshTokenService refreshTokenService =
            mock(RefreshTokenService.class);

    @Test
    void refreshRejectsInactiveUserAndRevokesTheirTokens() {
        User inactiveUser = User.builder()
                .id(42L)
                .email("inactive@clinic.local")
                .fullName("Inactive User")
                .role(Role.ADMIN)
                .isActive(false)
                .build();
        RefreshToken refreshToken = RefreshToken.builder()
                .user(inactiveUser)
                .token("inactive-refresh-token")
                .build();
        when(refreshTokenService.validateRefreshToken("inactive-refresh-token"))
                .thenReturn(refreshToken);

        AuthServiceImpl authService = new AuthServiceImpl(
                authenticationManager,
                userRepository,
                jwtUtil,
                refreshTokenService
        );

        assertThatThrownBy(() -> authService.refresh(
                new RefreshTokenRequest("inactive-refresh-token")
        ))
                .isInstanceOf(IllegalStateException.class)
                .hasMessage("User account is inactive");

        verify(refreshTokenService).revokeAllUserTokens(42L);
        verify(refreshTokenService, never())
                .revokeRefreshToken(org.mockito.ArgumentMatchers.anyString());
        verify(refreshTokenService, never())
                .createRefreshToken(org.mockito.ArgumentMatchers.any());
    }
}
