UPDATE users
SET password = '!LOCKED_ADMIN_PASSWORD!',
    is_active = FALSE
WHERE email = 'admin@dentalclinic.com'
  AND password = '$2b$12$UeYAZiApdx97NwAuOo2/lO4sBeeSTWGbQokn1/2/CAeyRaBJdYd36';
