package com.sadbob.dentalclinic.auth.jwt;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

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

    @Configuration(proxyBeanMethods = false)
    @Import(JwtUtil.class)
    static class JwtTestConfiguration {
    }
}
