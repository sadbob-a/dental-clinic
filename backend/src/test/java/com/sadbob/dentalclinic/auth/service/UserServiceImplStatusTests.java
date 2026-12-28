package com.sadbob.dentalclinic.auth.service;

import com.sadbob.dentalclinic.auth.entity.User;
import com.sadbob.dentalclinic.auth.enums.Role;
import com.sadbob.dentalclinic.auth.mapper.UserMapper;
import com.sadbob.dentalclinic.auth.repository.UserRepository;
import com.sadbob.dentalclinic.notification.service.EmailService;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class UserServiceImplStatusTests {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final UserMapper userMapper = mock(UserMapper.class);
    private final PasswordEncoder passwordEncoder = mock(PasswordEncoder.class);
    private final EmailService emailService = mock(EmailService.class);
    private final RefreshTokenService refreshTokenService =
            mock(RefreshTokenService.class);

    @Test
    void deactivatingUserRevokesAllRefreshTokens() {
        User user = User.builder()
                .id(77L)
                .email("staff@clinic.local")
                .password("encoded")
                .fullName("Staff User")
                .role(Role.RECEPTIONIST)
                .isActive(true)
                .build();
        when(userRepository.findById(77L)).thenReturn(Optional.of(user));
        when(userRepository.save(user)).thenReturn(user);

        UserServiceImpl userService = new UserServiceImpl(
                userRepository,
                userMapper,
                passwordEncoder,
                emailService,
                refreshTokenService
        );

        userService.updateStatus(77L, false, "admin@clinic.local");

        verify(refreshTokenService).revokeAllUserTokens(77L);
    }
}
