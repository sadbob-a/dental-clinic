package com.sadbob.dentalclinic;

import com.sadbob.dentalclinic.auth.jwt.JwtUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
class BackendApplicationTests {

    @Autowired
    private JwtUtil jwtUtil;

    @Test
    void contextLoads() {
    }

    @Test
    void testProfileProvidesJwtSecret() {
        String token = jwtUtil.generateToken("test@clinic.local", "ADMIN");
        assertThat(jwtUtil.extractEmail(token)).isEqualTo("test@clinic.local");
    }
}
