package com.sadbob.dentalclinic.auth.jwt;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.assertj.core.api.Assertions.assertThat;

class JwtConfigurationTests {

    private final ApplicationContextRunner contextRunner =
            new ApplicationContextRunner()
                    .withUserConfiguration(JwtTestConfiguration.class)
                    .withPropertyValues("application.jwt.expiration-ms=900000");

    @Test
    void applicationRefusesToStartWhenJwtSecretIsMissing() {
        contextRunner.run(context ->
                assertThat(context).hasFailed()
        );
    }

    @Test
    void applicationYmlDoesNotDefineAJwtSecretFallback() throws Exception {
        String applicationYml = Files.readString(
                Path.of("src/main/resources/application.yml")
        );

        assertThat(applicationYml)
                .contains("secret: ${JWT_SECRET}");
        assertThat(applicationYml)
                .doesNotContain("secret: ${JWT_SECRET:");
    }

    @Configuration(proxyBeanMethods = false)
    @Import(JwtUtil.class)
    static class JwtTestConfiguration {
    }
}
