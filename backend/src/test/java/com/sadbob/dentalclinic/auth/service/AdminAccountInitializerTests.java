package com.sadbob.dentalclinic.auth.service;

import com.sadbob.dentalclinic.auth.entity.User;
import com.sadbob.dentalclinic.auth.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.boot.ApplicationArguments;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AdminAccountInitializerTests {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final PasswordEncoder passwordEncoder = mock(PasswordEncoder.class);
    private final RefreshTokenService refreshTokenService = mock(RefreshTokenService.class);
    private final ApplicationArguments arguments = mock(ApplicationArguments.class);

    @Test
    void leavesAdminLockedWhenInitialPasswordIsMissing() {
        User admin = lockedAdmin();
        when(userRepository.findByEmail("admin@dentalclinic.com"))
                .thenReturn(Optional.of(admin));

        new AdminAccountInitializer(userRepository, passwordEncoder, refreshTokenService, "")
                .run(arguments);

        assertThat(admin.isActive()).isFalse();
        verify(passwordEncoder, never()).encode(org.mockito.ArgumentMatchers.anyString());
        verify(userRepository).save(admin);
    }

    @Test
    void leavesAdminLockedWhenInitialPasswordIsWeak() {
        User admin = lockedAdmin();
        when(userRepository.findByEmail("admin@dentalclinic.com"))
                .thenReturn(Optional.of(admin));

        new AdminAccountInitializer(userRepository, passwordEncoder, refreshTokenService, "weak")
                .run(arguments);

        assertThat(admin.isActive()).isFalse();
        verify(passwordEncoder, never()).encode(org.mockito.ArgumentMatchers.anyString());
        verify(userRepository).save(admin);
    }

    @Test
    void configuresAndUnlocksAdminWithStrongInitialPassword() {
        User admin = lockedAdmin();
        when(userRepository.findByEmail("admin@dentalclinic.com"))
                .thenReturn(Optional.of(admin));
        when(passwordEncoder.encode("StrongAdmin@123")).thenReturn("encoded-password");

        new AdminAccountInitializer(
                userRepository,
                passwordEncoder,
                refreshTokenService,
                "StrongAdmin@123"
        ).run(arguments);

        assertThat(admin.getPassword()).isEqualTo("encoded-password");
        assertThat(admin.isActive()).isTrue();
        verify(userRepository).save(admin);
        verify(refreshTokenService).revokeAllUserTokens(admin.getId());
    }

    private User lockedAdmin() {
        return User.builder()
                .id(1L)
                .email("admin@dentalclinic.com")
                .password(AdminAccountInitializer.LOCKED_PASSWORD_MARKER)
                .fullName("System Admin")
                .isActive(false)
                .build();
    }
}
