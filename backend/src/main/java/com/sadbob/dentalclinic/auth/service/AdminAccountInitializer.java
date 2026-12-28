package com.sadbob.dentalclinic.auth.service;

import com.sadbob.dentalclinic.auth.entity.User;
import com.sadbob.dentalclinic.auth.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Slf4j
@Component
public class AdminAccountInitializer implements ApplicationRunner {

    public static final String LOCKED_PASSWORD_MARKER = "!LOCKED_ADMIN_PASSWORD!";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenService refreshTokenService;
    private final String initialPassword;

    public AdminAccountInitializer(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            RefreshTokenService refreshTokenService,
            @Value("${ADMIN_INITIAL_PASSWORD:}") String initialPassword
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.refreshTokenService = refreshTokenService;
        this.initialPassword = initialPassword;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        Optional<User> admin = userRepository.findByEmail("admin@dentalclinic.com");
        if (admin.isEmpty()) {
            return;
        }

        User account = admin.get();
        if (!LOCKED_PASSWORD_MARKER.equals(account.getPassword())) {
            return;
        }

        if (initialPassword == null || initialPassword.isBlank()) {
            account.setActive(false);
            userRepository.save(account);
            log.warn("Admin account is locked because ADMIN_INITIAL_PASSWORD is missing.");
            return;
        }

        if (!isStrongPassword(initialPassword)) {
            account.setActive(false);
            userRepository.save(account);
            log.warn("Admin account is locked because ADMIN_INITIAL_PASSWORD does not meet password strength requirements.");
            return;
        }

        account.setPassword(passwordEncoder.encode(initialPassword));
        account.setActive(true);
        userRepository.save(account);
        refreshTokenService.revokeAllUserTokens(account.getId());
        log.info("Initial admin password configured securely.");
    }

    private boolean isStrongPassword(String password) {
        boolean hasUpper = password.chars().anyMatch(Character::isUpperCase);
        boolean hasLower = password.chars().anyMatch(Character::isLowerCase);
        boolean hasDigit = password.chars().anyMatch(Character::isDigit);
        boolean hasSpecial = password.chars()
                .anyMatch(c -> "!@#$%^&*()_+-=[]{}|;':\",./<>?".indexOf(c) >= 0);
        return password.length() >= 8
                && hasUpper
                && hasLower
                && hasDigit
                && hasSpecial;
    }
}
